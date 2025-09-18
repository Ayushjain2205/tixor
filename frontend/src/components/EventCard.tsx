import React from "react";
import { Calendar, MapPin } from "lucide-react";

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  image: string;
  category: string;
  available?: boolean;
  soldOut?: boolean;
  seller?: string;
  seatNumber?: string;
  timeLeft?: string;
  verified?: boolean;
  originalPrice?: number;
}

interface EventCardProps {
  event: Event;
  onView: (eventId: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onView }) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "music":
        return "bg-purple-100 text-purple-800";
      case "sports":
        return "bg-blue-100 text-blue-800";
      case "comedy":
        return "bg-yellow-100 text-yellow-800";
      case "art":
        return "bg-pink-100 text-pink-800";
      case "food":
        return "bg-green-100 text-green-800";
      case "tech":
        return "bg-indigo-100 text-indigo-800";
      case "theatre":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryEmoji = (category: string) => {
    switch (category.toLowerCase()) {
      case "music":
        return "🎵";
      case "sports":
        return "🏎️";
      case "comedy":
        return "🎭";
      case "art":
        return "🎨";
      case "food":
        return "🍕";
      case "tech":
        return "💻";
      case "theatre":
        return "🎪";
      default:
        return "🎫";
    }
  };

  return (
    <div
      className="bg-white border-3 border-gray-800 rounded-2xl shadow-xl cursor-pointer hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden relative"
      onClick={() => onView(event.id)}
    >
      {/* Ticket perforations */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-2 border-gray-800 -ml-2 z-10"></div>
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-2 border-gray-800 -mr-2 z-10"></div>
      {/* Ticket perforations */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-2 border-gray-800 -ml-2"></div>
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-2 border-gray-800 -mr-2"></div>

      {/* Event Image */}
      <div className="relative h-32 overflow-hidden rounded-t-2xl">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Status badge on image */}
        <div className="absolute bottom-4 left-4">
          {event.soldOut ? (
            <span className="bg-red-500 text-white border-2 border-gray-800 text-xs font-bold px-2 py-1 rounded-full font-playful">
              SOLD OUT
            </span>
          ) : event.available === false ? (
            <span className="bg-gray-500 text-white border-2 border-gray-800 text-xs font-bold px-2 py-1 rounded-full font-playful">
              UNAVAILABLE
            </span>
          ) : (
            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full font-playful">
              ✅ AVAILABLE
            </span>
          )}
        </div>
      </div>

      <div className="px-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-3xl opacity-0">
            {getCategoryEmoji(event.category)}
          </div>
          <span
            className={`${getCategoryColor(
              event.category
            )} border-2 border-gray-800 font-bold px-3 py-1 rounded-full text-xs font-playful`}
          >
            {event.category.toUpperCase()}
          </span>
        </div>
        <div className="text-gray-800 text-xl font-bold mb-1 font-playful">
          {event.title}
        </div>
        <div className="text-gray-600 text-sm font-comic mb-2">
          {event.location} • {event.date}
        </div>
      </div>

      {/* Marketplace specific info */}
      {event.seller && (
        <div className="text-gray-600 text-xs font-comic mb-2 px-6">
          <div>
            Seller: <span className="font-bold">{event.seller}</span>
          </div>
          {event.seatNumber && (
            <div>
              Seat: <span className="font-bold">{event.seatNumber}</span>
            </div>
          )}
          {event.verified && (
            <div className="text-green-600 font-bold">✓ VERIFIED</div>
          )}
        </div>
      )}

      <div className="border-t-2 border-dashed border-gray-300 pt-2 mx-6 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-green-600 font-bold font-playful">
            ${event.price}
          </span>
          {event.timeLeft && event.timeLeft !== "Sold" ? (
            <span className="text-gray-600 text-xs font-comic">
              ⏰ {event.timeLeft} left
            </span>
          ) : (
            <span className="text-gray-600 text-xs font-comic">
              {event.date}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
