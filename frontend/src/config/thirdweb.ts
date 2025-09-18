import { createThirdwebClient } from "thirdweb";

// Create the Thirdweb client
// You'll need to get your client ID from https://portal.thirdweb.com/
export const client = createThirdwebClient({
  clientId: import.meta.env.VITE_THIRDWEB_CLIENT_ID || "your-client-id-here",
});
