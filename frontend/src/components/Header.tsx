import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Ticket } from "lucide-react";
import ThirdwebConnectButton from "./ThirdwebConnectButton";

interface HeaderProps {
  // Remove wallet connection props as Thirdweb handles this
}

const Header: React.FC<HeaderProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-500 p-2 rounded-xl border-2 border-gray-800 shadow-lg">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800 font-playful">
              <span className="text-pink-500">Tix</span>
              <span className="text-blue-500">or</span>
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              to="/my-tickets"
              className={`${
                isActive("/my-tickets")
                  ? "bg-pink-100 border-pink-500 text-pink-700"
                  : "bg-white border-gray-800 text-gray-800 hover:bg-gray-50"
              } border-2 rounded-full px-6 py-2 font-bold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2 font-playful`}
            >
              <span>🎫</span>
              <span>My Tickets</span>
            </Link>

            <Link
              to="/marketplace"
              className={`${
                isActive("/marketplace")
                  ? "bg-green-100 border-green-500 text-green-700"
                  : "bg-white border-gray-800 text-gray-800 hover:bg-gray-50"
              } border-2 rounded-full px-6 py-2 font-bold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2 font-playful`}
            >
              <span>🛒</span>
              <span>Marketplace</span>
            </Link>

            <Link
              to="/create-event"
              className={`${
                isActive("/create-event")
                  ? "bg-gradient-to-r from-purple-400 to-pink-500 border-purple-500"
                  : "bg-gradient-to-r from-pink-300 to-purple-400 border-gray-800 hover:from-pink-400 hover:to-purple-500"
              } border-2 rounded-full px-6 py-2 font-bold text-white transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2 font-playful`}
            >
              <span>🎪</span>
              <span>Create Event</span>
            </Link>

            <ThirdwebConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
