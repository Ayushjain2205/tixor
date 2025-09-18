import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import SeatMap from "../components/SeatMap";

interface Seat {
  id: string;
  row: string;
  number: number;
  type: "standard" | "premium" | "vip" | "disabled";
  status: "available" | "selected" | "occupied" | "reserved";
  price: number;
}

interface EventPageProps {
  walletConnected: boolean;
}

const EventPage: React.FC<EventPageProps> = ({ walletConnected }) => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  // Mock event data
  const event = {
    id: eventId,
    title: "Summer Music Festival 2024",
    date: "July 15-17, 2024",
    location: "Central Park, New York",
    price: 89,
    image:
      "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Music",
  };

  const handleSeatSelect = (seats: Seat[]) => {
    setSelectedSeats(seats);
  };

  const getTotalPrice = () => {
    return selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  };

  const handleMintTickets = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }
    if (!walletConnected) {
      alert("Please connect your wallet first!");
      return;
    }

    const seatList = selectedSeats.map((s) => s.id).join(", ");
    const total = getTotalPrice();
    alert(
      `Minting ${selectedSeats.length} NFT ticket(s) for seats: ${seatList}\nTotal: $${total} 🎫✨`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center space-x-2 bg-white border-3 border-gray-800 rounded-full px-6 py-3 font-bold text-gray-800 hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Events</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Info */}
          <div className="lg:col-span-2">
            <div className="bg-white border-3 border-gray-800 rounded-2xl overflow-hidden shadow-xl mb-8">
              <div className="relative h-64">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm border-2 border-gray-800 text-sm font-bold px-3 py-1 rounded-full font-playful">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-4 font-playful">
                  {event.title}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-3 text-gray-700 font-comic">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <span>{event.date}</span>
                  </div>

                  <div className="flex items-center space-x-3 text-gray-700 font-comic">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Seat Selection */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 font-playful">
                🎫 Select Your Seats
              </h3>
              <SeatMap onSeatSelect={handleSeatSelect} />
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border-3 border-gray-800 rounded-2xl p-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-4 font-playful">
                🛒 Your Order
              </h3>

              {selectedSeats.length > 0 ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    {selectedSeats.map((seat) => (
                      <div
                        key={seat.id}
                        className="flex justify-between text-sm font-comic"
                      >
                        <span>Seat {seat.id}</span>
                        <span className="font-bold">${seat.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-dashed border-gray-400 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-bold text-gray-800 font-playful">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-green-600 font-playful">
                        ${getTotalPrice()}
                      </span>
                    </div>

                    <button
                      onClick={handleMintTickets}
                      className="w-full bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-xl py-3 px-4 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful"
                    >
                      🎫 Mint {selectedSeats.length} Ticket
                      {selectedSeats.length > 1 ? "s" : ""}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🎭</div>
                  <p className="text-gray-600 font-comic">
                    Select seats to continue
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPage;
