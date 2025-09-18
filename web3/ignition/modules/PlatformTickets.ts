import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const PlatformTicketsModule = buildModule("PlatformTicketsModule", (m) => {
  // Get the deployer account
  const deployer = m.getAccount(0);
  
  // Base URI for metadata
  const baseURI = "https://api.tixor.com/metadata/";
  
  // Fee recipient (can be changed later by admin)
  const feeRecipient = deployer;
  
  // Deploy the PlatformTickets contract
  const platformTickets = m.contract("PlatformTickets", [
    baseURI,
    feeRecipient
  ]);

  return { platformTickets };
});

export default PlatformTicketsModule;
