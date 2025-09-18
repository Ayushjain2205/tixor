import React from "react";
import { Ticket } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 p-2 rounded-xl border-2 border-gray-800 shadow-lg">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800 font-playful">
              <span className="text-pink-500">Tix</span>
              <span className="text-blue-500">or</span>
            </span>
          </div>
          <span className="text-gray-400">•</span>
          <span className="text-gray-600 font-comic">Made with</span>
          <span className="text-red-400">❤️</span>
          <span className="text-gray-600 font-comic">by</span>
          <a
            href="https://spryntworks.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-blue-500 transition-colors font-comic"
          >
            Spryntworks
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
