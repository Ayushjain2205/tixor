import React from "react";

interface HeroSectionProps {
  onMintTicket: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onMintTicket }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="mb-6">
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold border-2 border-gray-800">
              🚀 Now Live on Blockchain
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-pink-500 font-playful">NFT tickets</span>
            <br />
            <span className="text-purple-600 font-playful">with a</span>
            <br />
            <span className="text-blue-500 font-playful">playful twist</span>
          </h1>

          <p className="text-gray-700 text-lg sm:text-xl mb-8 max-w-lg mx-auto lg:mx-0 font-comic leading-relaxed">
            Secure and fraud-proof event tickets issued as NFTs. Buy, sell, and
            manage your tickets with complete transparency and ownership.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={onMintTicket}
              className="bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-full px-8 py-4 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg flex items-center justify-center space-x-2 font-playful"
            >
              <span>🎫</span>
              <span>Mint Your First Ticket</span>
            </button>

            <button className="bg-white border-3 border-gray-800 rounded-full px-8 py-4 font-bold text-gray-800 hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center justify-center space-x-2 font-playful">
              <span>👀</span>
              <span>Explore Events</span>
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-500 font-playful">
                10K+
              </div>
              <div className="text-sm text-gray-600 font-comic">
                Tickets Sold
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500 font-playful">
                500+
              </div>
              <div className="text-sm text-gray-600 font-comic">
                Events Listed
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500 font-playful">
                99.9%
              </div>
              <div className="text-sm text-gray-600 font-comic">Fraud-Free</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 gap-6 transform rotate-3 hover:rotate-1 transition-transform duration-500">
            {/* Concert Ticket */}
            <div className="transform -rotate-6 hover:rotate-1 transition-transform duration-500 relative overflow-hidden">
              <img
                src="/ticket1.png"
                alt="Concert Ticket - Summer Festival"
                className="w-80 h-auto shadow-xl rounded-2xl"
              />
            </div>

            {/* Sports Ticket */}
            <div className="transform rotate-3 hover:rotate-1 transition-transform duration-500 relative overflow-hidden">
              <img
                src="/ticket2.png"
                alt="Sports Ticket - F1 Grand Prix"
                className="w-80 h-auto shadow-xl rounded-2xl"
              />
            </div>

            {/* Comedy Ticket */}
            <div className="transform -rotate-3 hover:rotate-1 transition-transform duration-500 relative overflow-hidden">
              <img
                src="/ticket3.png"
                alt="Comedy Ticket - Comedy Night"
                className="w-80 h-auto shadow-xl rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
