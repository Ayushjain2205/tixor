import { ConnectButton } from "thirdweb/react";
import { client } from "../config/thirdweb";
import { defineChain } from "thirdweb/chains";

// Define Somnia testnet chain
const somniaTestnet = defineChain({
  id: 50312,
  name: "Somnia Testnet",
  rpc: "https://dream-rpc.somnia.network/",
  nativeCurrency: {
    name: "Somnia Test Token",
    symbol: "STT",
    decimals: 18,
  },
  blockExplorers: [
    {
      name: "Shannon Explorer",
      url: "https://shannon-explorer.somnia.network/",
    },
  ],
  testnet: true,
});

export default function ThirdwebConnectButton() {
  return (
    <ConnectButton
      client={client}
      theme="light"
      chain={somniaTestnet}
      connectModal={{
        size: "compact",
        title: "Connect to Tixor",
        titleIcon: "",
        showThirdwebBranding: false,
      }}
    />
  );
}
