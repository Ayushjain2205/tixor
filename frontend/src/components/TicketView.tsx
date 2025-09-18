import React from "react";
import { Calendar, MapPin, DollarSign } from "lucide-react";

interface Ticket {
  id: string;
  eventName: string;
  venue: string;
  date: string;
  time: string;
  price: number;
  status: "valid" | "used" | "expired";
  image: string;
  category: string;
  seatNumber?: string;
  gateNumber?: string;
  holderName: string;
}

interface TicketViewProps {
  ticket: Ticket;
  onClick: () => void;
}

const TicketView: React.FC<TicketViewProps> = ({ ticket, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "bg-green-500 text-white";
      case "used":
        return "bg-gray-500 text-white";
      case "expired":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "valid":
        return "✅ VALID";
      case "used":
        return "🎫 USED";
      case "expired":
        return "❌ EXPIRED";
      default:
        return "UNKNOWN";
    }
  };

  return (
    <div className="max-w-md mx-auto relative">
      {/* Left punched hole */}
      <div
        className="absolute left-0 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full border-2 border-gray-800 -ml-3 z-40"
        style={{
          background: "#f8fafc",
          clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)",
        }}
      ></div>

      {/* Right punched hole */}
      <div
        className="absolute right-0 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full border-2 border-gray-800 -mr-3 z-40"
        style={{
          background: "#f8fafc",
          clipPath: "polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)",
        }}
      ></div>

      <div
        onClick={onClick}
        className="bg-white border-3 border-gray-800 rounded-2xl shadow-xl overflow-hidden relative cursor-pointer hover:shadow-2xl transform  transition-all duration-300 z-30"
      >
        {/* Top Section - Event Info */}
        <div className="relative">
          <div className="h-32 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <img
              src={ticket.image}
              alt={ticket.eventName}
              className="w-full h-full object-cover mix-blend-overlay"
            />

            {/* Status badge */}
            <div className="absolute top-4 right-4">
              <span
                className={`${getStatusColor(
                  ticket.status
                )} text-xs font-bold px-2 py-1 rounded font-playful`}
              >
                {getStatusText(ticket.status)}
              </span>
            </div>

            {/* Category badge */}
            <div className="absolute bottom-4 left-4">
              <span className="bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-900 text-xs font-bold px-2 py-1 rounded font-playful">
                {ticket.category.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Event title */}
          <div className="p-6 pb-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2 font-playful leading-tight">
              {ticket.eventName}
            </h2>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2 text-gray-700 font-comic">
                <Calendar className="w-4 h-4 text-blue-500" />
                <div>
                  <div className="font-bold">{ticket.date}</div>
                  <div className="text-xs text-gray-500">{ticket.time}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-gray-700 font-comic">
                <MapPin className="w-4 h-4 text-red-500" />
                <div>
                  <div className="font-bold text-xs">{ticket.venue}</div>
                  {ticket.gateNumber && (
                    <div className="text-xs text-gray-500">
                      Gate {ticket.gateNumber}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Perforated line */}
        <div className="border-t-2 border-dashed border-gray-300 mx-6"></div>

        {/* Bottom Section - Ticket Details */}
        <div className="p-6 pt-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Left side - Details */}
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">
                  Ticket Holder
                </div>
                <div className="font-bold text-gray-900 font-playful">
                  {ticket.holderName}
                </div>
              </div>

              {ticket.seatNumber && (
                <div>
                  <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">
                    Seat
                  </div>
                  <div className="font-bold text-gray-900 font-playful text-lg">
                    {ticket.seatNumber}
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">
                  Price Paid
                </div>
                <div className="font-bold text-green-600 font-playful text-lg">
                  ${ticket.price}
                </div>
              </div>
            </div>

            {/* Right side - Click to scan */}
            <div className="flex flex-col items-center justify-center">
              <div className="text-4xl">🎫</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketView;
