// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract PlatformTickets is ERC1155, AccessControl, Pausable, ReentrancyGuard {
    bytes32 public constant ORGANIZER_ROLE = keccak256("ORGANIZER_ROLE");
    bytes32 public constant VALIDATOR_ROLE = keccak256("VALIDATOR_ROLE");

    struct TicketType {
        string name;
        uint256 price;
        uint256 maxSupply;
        uint256 currentSupply;
        uint256 saleStartTime;
        uint256 saleEndTime;
        string metadataURI;
        bool isActive;
    }

    struct Event {
        uint256 eventId;
        address organizer;
        string name;
        string description;
        string venue;
        uint256 startTime;
        uint256 endTime;
        bool isActive;
        uint256[] ticketTypeIds;
    }

    // State variables
    uint256 public nextEventId = 1;
    uint256 public platformFeePercentage = 250; // 2.5%
    address public feeRecipient;

    // Mappings
    mapping(uint256 => Event) public events;
    mapping(uint256 => mapping(uint256 => TicketType)) public eventTicketTypes; // eventId => typeId => TicketType
    mapping(uint256 => uint256) public eventTicketTypeCount; // eventId => number of ticket types
    mapping(uint256 => bool) public ticketUsed; // tokenId => used
    mapping(uint256 => uint256) public tokenToEvent; // tokenId => eventId
    mapping(uint256 => uint256) public tokenToTicketType; // tokenId => ticketTypeId
    mapping(uint256 => uint256) public tokenToTicketNumber; // tokenId => ticketNumber

    // Events
    event EventCreated(
        uint256 indexed eventId,
        address indexed organizer,
        string name
    );
    event TicketTypeAdded(
        uint256 indexed eventId,
        uint256 indexed typeId,
        string name,
        uint256 price
    );
    event TicketsMinted(
        uint256 indexed eventId,
        uint256 indexed typeId,
        address indexed buyer,
        uint256 quantity
    );
    event TicketUsed(uint256 indexed tokenId, uint256 indexed eventId);
    event EventStatusUpdated(uint256 indexed eventId, bool isActive);

    constructor(string memory _uri, address _feeRecipient) ERC1155(_uri) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        feeRecipient = _feeRecipient;
    }

    // Create a new event with ticket types
    function createEventWithTypes(
        string memory _name,
        string memory _description,
        string memory _venue,
        uint256 _startTime,
        uint256 _endTime,
        TicketTypeData[] memory _ticketTypes
    ) external returns (uint256 eventId) {
        require(_startTime > block.timestamp, "Start time must be in future");
        require(_endTime > _startTime, "End time must be after start time");
        require(_ticketTypes.length > 0, "Must have at least one ticket type");

        eventId = nextEventId++;

        // Grant organizer role to event creator
        _grantRole(ORGANIZER_ROLE, msg.sender);

        // Create event
        events[eventId] = Event({
            eventId: eventId,
            organizer: msg.sender,
            name: _name,
            description: _description,
            venue: _venue,
            startTime: _startTime,
            endTime: _endTime,
            isActive: true,
            ticketTypeIds: new uint256[](_ticketTypes.length)
        });

        // Add ticket types
        for (uint256 i = 0; i < _ticketTypes.length; i++) {
            uint256 typeId = i + 1;

            eventTicketTypes[eventId][typeId] = TicketType({
                name: _ticketTypes[i].name,
                price: _ticketTypes[i].price,
                maxSupply: _ticketTypes[i].maxSupply,
                currentSupply: 0,
                saleStartTime: _ticketTypes[i].saleStartTime,
                saleEndTime: _ticketTypes[i].saleEndTime,
                metadataURI: _ticketTypes[i].metadataURI,
                isActive: true
            });

            events[eventId].ticketTypeIds[i] = typeId;

            emit TicketTypeAdded(
                eventId,
                typeId,
                _ticketTypes[i].name,
                _ticketTypes[i].price
            );
        }

        emit EventCreated(eventId, msg.sender, _name);
    }

    // Mint tickets for a specific type
    function mintTickets(
        uint256 _eventId,
        uint256 _ticketTypeId,
        uint256 _quantity,
        address _to
    ) external payable nonReentrant {
        require(_quantity > 0, "Quantity must be greater than 0");
        require(_to != address(0), "Invalid recipient");

        Event storage eventData = events[_eventId];
        require(eventData.isActive, "Event is not active");
        require(block.timestamp < eventData.endTime, "Event has ended");

        TicketType storage ticketType = eventTicketTypes[_eventId][
            _ticketTypeId
        ];
        require(ticketType.isActive, "Ticket type is not active");
        require(
            block.timestamp >= ticketType.saleStartTime,
            "Sale has not started"
        );
        require(block.timestamp <= ticketType.saleEndTime, "Sale has ended");
        require(
            ticketType.currentSupply + _quantity <= ticketType.maxSupply,
            "Not enough tickets available"
        );

        uint256 totalCost = ticketType.price * _quantity;
        require(msg.value >= totalCost, "Insufficient payment");

        // Generate token IDs and mint
        uint256[] memory tokenIds = new uint256[](_quantity);
        uint256[] memory amounts = new uint256[](_quantity);

        for (uint256 i = 0; i < _quantity; i++) {
            uint256 ticketNumber = ticketType.currentSupply + i + 1;
            uint256 tokenId = _encodeTokenId(
                _eventId,
                _ticketTypeId,
                ticketNumber
            );

            tokenIds[i] = tokenId;
            amounts[i] = 1;

            // Store token mappings
            tokenToEvent[tokenId] = _eventId;
            tokenToTicketType[tokenId] = _ticketTypeId;
            tokenToTicketNumber[tokenId] = ticketNumber;
        }

        ticketType.currentSupply += _quantity;

        _mintBatch(_to, tokenIds, amounts, "");

        // Handle payments
        uint256 platformFee = (totalCost * platformFeePercentage) / 10000;
        uint256 organizerPayment = totalCost - platformFee;

        if (platformFee > 0) {
            payable(feeRecipient).transfer(platformFee);
        }

        if (organizerPayment > 0) {
            payable(eventData.organizer).transfer(organizerPayment);
        }

        // Refund excess payment
        if (msg.value > totalCost) {
            payable(msg.sender).transfer(msg.value - totalCost);
        }

        emit TicketsMinted(_eventId, _ticketTypeId, _to, _quantity);
    }

    // Use a ticket (mark as used)
    function useTicket(uint256 _tokenId) external {
        require(
            hasRole(VALIDATOR_ROLE, msg.sender) ||
                hasRole(ORGANIZER_ROLE, msg.sender),
            "Not authorized to validate tickets"
        );
        require(!ticketUsed[_tokenId], "Ticket already used");

        uint256 eventId = tokenToEvent[_tokenId];
        require(eventId > 0, "Invalid token ID");

        Event storage eventData = events[eventId];
        require(eventData.isActive, "Event is not active");
        require(
            block.timestamp >= eventData.startTime,
            "Event has not started"
        );
        require(block.timestamp <= eventData.endTime, "Event has ended");

        ticketUsed[_tokenId] = true;

        emit TicketUsed(_tokenId, eventId);
    }

    // Get event details
    function getEvent(uint256 _eventId) external view returns (Event memory) {
        return events[_eventId];
    }

    // Get ticket type details
    function getTicketType(
        uint256 _eventId,
        uint256 _ticketTypeId
    ) external view returns (TicketType memory) {
        return eventTicketTypes[_eventId][_ticketTypeId];
    }

    // Get token info
    function getTokenInfo(
        uint256 _tokenId
    )
        external
        view
        returns (
            uint256 eventId,
            uint256 ticketTypeId,
            uint256 ticketNumber,
            bool isUsed
        )
    {
        eventId = tokenToEvent[_tokenId];
        ticketTypeId = tokenToTicketType[_tokenId];
        ticketNumber = tokenToTicketNumber[_tokenId];
        isUsed = ticketUsed[_tokenId];
    }

    // Internal function to encode token ID
    function _encodeTokenId(
        uint256 _eventId,
        uint256 _ticketTypeId,
        uint256 _ticketNumber
    ) internal pure returns (uint256) {
        return (_eventId << 128) | (_ticketTypeId << 64) | _ticketNumber;
    }

    // Decode token ID
    function decodeTokenId(
        uint256 _tokenId
    )
        external
        pure
        returns (uint256 eventId, uint256 ticketTypeId, uint256 ticketNumber)
    {
        eventId = _tokenId >> 128;
        ticketTypeId = (_tokenId >> 64) & 0xFFFFFFFFFFFFFFFF;
        ticketNumber = _tokenId & 0xFFFFFFFFFFFFFFFF;
    }

    // Admin functions
    function setEventStatus(uint256 _eventId, bool _isActive) external {
        require(
            hasRole(ORGANIZER_ROLE, msg.sender) ||
                msg.sender == events[_eventId].organizer,
            "Not authorized"
        );
        events[_eventId].isActive = _isActive;
        emit EventStatusUpdated(_eventId, _isActive);
    }

    function setPlatformFee(
        uint256 _feePercentage
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_feePercentage <= 1000, "Fee cannot exceed 10%");
        platformFeePercentage = _feePercentage;
    }

    function setFeeRecipient(
        address _feeRecipient
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        feeRecipient = _feeRecipient;
    }

    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }

    // Override functions
    function supportsInterface(
        bytes4 interfaceId
    ) public view override(ERC1155, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    function _beforeTokenTransfer(
        address operator,
        address from,
        address to,
        uint256[] memory ids,
        uint256[] memory amounts,
        bytes memory data
    ) internal override whenNotPaused {
        super._beforeTokenTransfer(operator, from, to, ids, amounts, data);
    }
}

// Struct for ticket type data input
struct TicketTypeData {
    string name;
    uint256 price;
    uint256 maxSupply;
    uint256 saleStartTime;
    uint256 saleEndTime;
    string metadataURI;
}
