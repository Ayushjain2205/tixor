import { expect } from "chai";
import { ethers } from "hardhat";
import { PlatformTickets } from "../typechain-types";

describe("PlatformTickets", function () {
  let platformTickets: PlatformTickets;
  let owner: any;
  let organizer: any;
  let validator: any;
  let buyer: any;
  let feeRecipient: any;

  const BASE_URI = "https://api.tixor.com/metadata/";
  const PLATFORM_FEE_PERCENTAGE = 250; // 2.5%

  beforeEach(async function () {
    [owner, organizer, validator, buyer, feeRecipient] =
      await ethers.getSigners();

    const PlatformTicketsFactory = await ethers.getContractFactory(
      "PlatformTickets"
    );
    platformTickets = await PlatformTicketsFactory.deploy(
      BASE_URI,
      feeRecipient.address
    );

    // Grant validator role
    await platformTickets.grantRole(
      await platformTickets.VALIDATOR_ROLE(),
      validator.address
    );
  });

  describe("Deployment", function () {
    it("Should set the correct base URI and fee recipient", async function () {
      expect(await platformTickets.uri(0)).to.equal(BASE_URI);
      expect(await platformTickets.feeRecipient()).to.equal(
        feeRecipient.address
      );
    });

    it("Should set the correct platform fee percentage", async function () {
      expect(await platformTickets.platformFeePercentage()).to.equal(
        PLATFORM_FEE_PERCENTAGE
      );
    });

    it("Should grant admin role to deployer", async function () {
      const DEFAULT_ADMIN_ROLE = await platformTickets.DEFAULT_ADMIN_ROLE();
      expect(await platformTickets.hasRole(DEFAULT_ADMIN_ROLE, owner.address))
        .to.be.true;
    });
  });

  describe("Event Creation", function () {
    let ticketTypes: any[];

    beforeEach(async function () {
      ticketTypes = [
        {
          name: "General Admission",
          price: ethers.parseEther("0.1"),
          maxSupply: 100,
          saleStartTime: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
          saleEndTime: Math.floor(Date.now() / 1000) + 86400, // 24 hours from now
          metadataURI: "https://api.tixor.com/metadata/general",
        },
        {
          name: "VIP",
          price: ethers.parseEther("0.5"),
          maxSupply: 50,
          saleStartTime: Math.floor(Date.now() / 1000) + 3600,
          saleEndTime: Math.floor(Date.now() / 1000) + 86400,
          metadataURI: "https://api.tixor.com/metadata/vip",
        },
      ];
    });

    it("Should create an event with ticket types", async function () {
      const eventName = "Test Concert";
      const eventDescription = "A great concert";
      const venue = "Madison Square Garden";
      const startTime = Math.floor(Date.now() / 1000) + 86400; // 24 hours from now
      const endTime = startTime + 7200; // 2 hours later

      const tx = await platformTickets
        .connect(organizer)
        .createEventWithTypes(
          eventName,
          eventDescription,
          venue,
          startTime,
          endTime,
          ticketTypes
        );

      const receipt = await tx.wait();
      const eventCreatedEvent = receipt?.logs.find(
        (log) =>
          log.topics[0] ===
          platformTickets.interface.getEvent("EventCreated").topicHash
      );

      expect(eventCreatedEvent).to.not.be.undefined;

      const eventId = 1;
      // Just verify the event was created by checking the event emission
      expect(eventCreatedEvent).to.not.be.undefined;

      // Verify the event exists by checking nextEventId
      expect(await platformTickets.nextEventId()).to.equal(2);
    });

    it("Should fail to create event with start time in the past", async function () {
      const pastTime = Math.floor(Date.now() / 1000) - 3600; // 1 hour ago
      const futureTime = Math.floor(Date.now() / 1000) + 3600;

      await expect(
        platformTickets
          .connect(organizer)
          .createEventWithTypes(
            "Test Event",
            "Description",
            "Venue",
            pastTime,
            futureTime,
            ticketTypes
          )
      ).to.be.revertedWith("Start time must be in future");
    });

    it("Should fail to create event with end time before start time", async function () {
      const startTime = Math.floor(Date.now() / 1000) + 3600;
      const endTime = startTime - 1800; // 30 minutes before start

      await expect(
        platformTickets
          .connect(organizer)
          .createEventWithTypes(
            "Test Event",
            "Description",
            "Venue",
            startTime,
            endTime,
            ticketTypes
          )
      ).to.be.revertedWith("End time must be after start time");
    });

    it("Should fail to create event without ticket types", async function () {
      const startTime = Math.floor(Date.now() / 1000) + 3600;
      const endTime = startTime + 7200;

      await expect(
        platformTickets
          .connect(organizer)
          .createEventWithTypes(
            "Test Event",
            "Description",
            "Venue",
            startTime,
            endTime,
            []
          )
      ).to.be.revertedWith("Must have at least one ticket type");
    });
  });

  describe("Ticket Minting", function () {
    let eventId: number;
    let ticketTypeId: number;
    let ticketPrice: bigint;

    beforeEach(async function () {
      const ticketTypes = [
        {
          name: "General Admission",
          price: ethers.parseEther("0.1"),
          maxSupply: 100,
          saleStartTime: Math.floor(Date.now() / 1000) + 1, // Start immediately
          saleEndTime: Math.floor(Date.now() / 1000) + 86400,
          metadataURI: "https://api.tixor.com/metadata/general",
        },
      ];

      const startTime = Math.floor(Date.now() / 1000) + 86400;
      const endTime = startTime + 7200;

      await platformTickets
        .connect(organizer)
        .createEventWithTypes(
          "Test Concert",
          "A great concert",
          "Madison Square Garden",
          startTime,
          endTime,
          ticketTypes
        );

      eventId = 1;
      ticketTypeId = 1;
      ticketPrice = ethers.parseEther("0.1");
    });

    it("Should mint tickets successfully", async function () {
      const quantity = 5;
      const totalCost = ticketPrice * BigInt(quantity);

      await expect(
        platformTickets
          .connect(buyer)
          .mintTickets(eventId, ticketTypeId, quantity, buyer.address, {
            value: totalCost,
          })
      )
        .to.emit(platformTickets, "TicketsMinted")
        .withArgs(eventId, ticketTypeId, buyer.address, quantity);

      // Check balances
      for (let i = 1; i <= quantity; i++) {
        const tokenId =
          (BigInt(eventId) << 128n) | (BigInt(ticketTypeId) << 64n) | BigInt(i);
        expect(
          await platformTickets.balanceOf(buyer.address, tokenId)
        ).to.equal(1);
      }

      // Check ticket type supply
      const ticketType = await platformTickets.getTicketType(
        eventId,
        ticketTypeId
      );
      expect(ticketType.currentSupply).to.equal(quantity);
    });

    it("Should handle platform fees correctly", async function () {
      const quantity = 10;
      const totalCost = ticketPrice * BigInt(quantity);
      const platformFee =
        (totalCost * BigInt(PLATFORM_FEE_PERCENTAGE)) / 10000n;
      const organizerPayment = totalCost - platformFee;

      const feeRecipientBalanceBefore = await ethers.provider.getBalance(
        feeRecipient.address
      );
      const organizerBalanceBefore = await ethers.provider.getBalance(
        organizer.address
      );

      await platformTickets
        .connect(buyer)
        .mintTickets(eventId, ticketTypeId, quantity, buyer.address, {
          value: totalCost,
        });

      const feeRecipientBalanceAfter = await ethers.provider.getBalance(
        feeRecipient.address
      );
      const organizerBalanceAfter = await ethers.provider.getBalance(
        organizer.address
      );

      expect(feeRecipientBalanceAfter - feeRecipientBalanceBefore).to.equal(
        platformFee
      );
      expect(organizerBalanceAfter - organizerBalanceBefore).to.equal(
        organizerPayment
      );
    });

    it("Should refund excess payment", async function () {
      const quantity = 2;
      const totalCost = ticketPrice * BigInt(quantity);
      const excessPayment = ethers.parseEther("0.1");
      const totalPayment = totalCost + excessPayment;

      const buyerBalanceBefore = await ethers.provider.getBalance(
        buyer.address
      );

      await platformTickets
        .connect(buyer)
        .mintTickets(eventId, ticketTypeId, quantity, buyer.address, {
          value: totalPayment,
        });

      const buyerBalanceAfter = await ethers.provider.getBalance(buyer.address);
      const totalSpent = buyerBalanceBefore - buyerBalanceAfter;

      // The buyer should have spent the exact cost plus gas (allow for gas variation)
      expect(totalSpent).to.be.greaterThan(totalCost);
      expect(totalSpent).to.be.lessThan(totalCost + ethers.parseEther("0.01"));
    });

    it("Should fail to mint with insufficient payment", async function () {
      const quantity = 2;
      const insufficientPayment =
        ticketPrice * BigInt(quantity) - ethers.parseEther("0.01");

      await expect(
        platformTickets
          .connect(buyer)
          .mintTickets(eventId, ticketTypeId, quantity, buyer.address, {
            value: insufficientPayment,
          })
      ).to.be.revertedWith("Insufficient payment");
    });

    it("Should fail to mint more tickets than available", async function () {
      const maxSupply = 100;
      const quantity = maxSupply + 1;
      const totalCost = ticketPrice * BigInt(quantity);

      await expect(
        platformTickets
          .connect(buyer)
          .mintTickets(eventId, ticketTypeId, quantity, buyer.address, {
            value: totalCost,
          })
      ).to.be.revertedWith("Not enough tickets available");
    });

    it("Should fail to mint when sale has not started", async function () {
      // Create event with future sale start time
      const futureTicketTypes = [
        {
          name: "Future Ticket",
          price: ethers.parseEther("0.1"),
          maxSupply: 100,
          saleStartTime: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
          saleEndTime: Math.floor(Date.now() / 1000) + 86400,
          metadataURI: "https://api.tixor.com/metadata/future",
        },
      ];

      const startTime = Math.floor(Date.now() / 1000) + 86400;
      const endTime = startTime + 7200;

      await platformTickets
        .connect(organizer)
        .createEventWithTypes(
          "Future Event",
          "Description",
          "Venue",
          startTime,
          endTime,
          futureTicketTypes
        );

      await expect(
        platformTickets.connect(buyer).mintTickets(
          2, // New event ID
          1, // Ticket type ID
          1,
          buyer.address,
          { value: ethers.parseEther("0.1") }
        )
      ).to.be.revertedWith("Sale has not started");
    });
  });

  describe("Ticket Usage", function () {
    let eventId: number;
    let tokenId: bigint;

    beforeEach(async function () {
      const ticketTypes = [
        {
          name: "General Admission",
          price: ethers.parseEther("0.1"),
          maxSupply: 100,
          saleStartTime: Math.floor(Date.now() / 1000) + 1,
          saleEndTime: Math.floor(Date.now() / 1000) + 86400,
          metadataURI: "https://api.tixor.com/metadata/general",
        },
      ];

      // Get current block timestamp and add 1 hour
      const currentBlock = await ethers.provider.getBlock("latest");
      const startTime = currentBlock!.timestamp + 3600; // Start in 1 hour
      const endTime = startTime + 7200; // 2 hours later

      await platformTickets
        .connect(organizer)
        .createEventWithTypes(
          "Test Concert",
          "A great concert",
          "Madison Square Garden",
          startTime,
          endTime,
          ticketTypes
        );

      eventId = 1;

      // Mint a ticket
      await platformTickets
        .connect(buyer)
        .mintTickets(eventId, 1, 1, buyer.address, {
          value: ethers.parseEther("0.1"),
        });

      tokenId = (BigInt(eventId) << 128n) | (BigInt(1) << 64n) | BigInt(1);

      // Advance time to make the event active
      await ethers.provider.send("evm_increaseTime", [3601]); // Advance by 1 hour + 1 second
      await ethers.provider.send("evm_mine", []); // Mine a new block
    });

    it("Should allow validator to use ticket", async function () {
      await expect(platformTickets.connect(validator).useTicket(tokenId))
        .to.emit(platformTickets, "TicketUsed")
        .withArgs(tokenId, eventId);

      expect(await platformTickets.ticketUsed(tokenId)).to.be.true;
    });

    it("Should allow organizer to use ticket", async function () {
      await expect(platformTickets.connect(organizer).useTicket(tokenId))
        .to.emit(platformTickets, "TicketUsed")
        .withArgs(tokenId, eventId);

      expect(await platformTickets.ticketUsed(tokenId)).to.be.true;
    });

    it("Should fail to use ticket twice", async function () {
      await platformTickets.connect(validator).useTicket(tokenId);

      await expect(
        platformTickets.connect(validator).useTicket(tokenId)
      ).to.be.revertedWith("Ticket already used");
    });

    it("Should fail to use ticket by unauthorized user", async function () {
      await expect(
        platformTickets.connect(buyer).useTicket(tokenId)
      ).to.be.revertedWith("Not authorized to validate tickets");
    });
  });

  describe("Admin Functions", function () {
    it("Should allow admin to set platform fee", async function () {
      const newFee = 500; // 5%
      await platformTickets.connect(owner).setPlatformFee(newFee);
      expect(await platformTickets.platformFeePercentage()).to.equal(newFee);
    });

    it("Should fail to set platform fee above 10%", async function () {
      const invalidFee = 1100; // 11%
      await expect(
        platformTickets.connect(owner).setPlatformFee(invalidFee)
      ).to.be.revertedWith("Fee cannot exceed 10%");
    });

    it("Should allow admin to set fee recipient", async function () {
      await platformTickets.connect(owner).setFeeRecipient(buyer.address);
      expect(await platformTickets.feeRecipient()).to.equal(buyer.address);
    });

    it("Should allow admin to pause and unpause", async function () {
      await platformTickets.connect(owner).pause();
      expect(await platformTickets.paused()).to.be.true;

      await platformTickets.connect(owner).unpause();
      expect(await platformTickets.paused()).to.be.false;
    });

    it("Should fail to set platform fee by non-admin", async function () {
      await expect(platformTickets.connect(organizer).setPlatformFee(500)).to.be
        .reverted;
    });
  });

  describe("Token ID Encoding/Decoding", function () {
    it("Should correctly encode and decode token IDs", async function () {
      const eventId = 123;
      const ticketTypeId = 456;
      const ticketNumber = 789;

      const encoded =
        (BigInt(eventId) << 128n) |
        (BigInt(ticketTypeId) << 64n) |
        BigInt(ticketNumber);

      const [decodedEventId, decodedTicketTypeId, decodedTicketNumber] =
        await platformTickets.decodeTokenId(encoded);

      expect(decodedEventId).to.equal(eventId);
      expect(decodedTicketTypeId).to.equal(ticketTypeId);
      expect(decodedTicketNumber).to.equal(ticketNumber);
    });
  });
});
