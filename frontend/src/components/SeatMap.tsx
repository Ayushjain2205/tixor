import React, { useState } from 'react';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'standard' | 'premium' | 'vip' | 'disabled';
  status: 'available' | 'selected' | 'occupied' | 'reserved';
  price: number;
}

interface SeatMapProps {
  onSeatSelect: (seats: Seat[]) => void;
  maxSeats?: number;
}

const SeatMap: React.FC<SeatMapProps> = ({ onSeatSelect, maxSeats = 8 }) => {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  // Generate seat map data
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    
    rows.forEach((row, rowIndex) => {
      const seatsInRow = rowIndex < 3 ? 12 : rowIndex < 6 ? 14 : 16;
      
      for (let i = 1; i <= seatsInRow; i++) {
        let type: 'standard' | 'premium' | 'vip' | 'disabled' = 'standard';
        let price = 89;
        
        if (rowIndex < 2) {
          type = 'vip';
          price = 199;
        } else if (rowIndex < 4) {
          type = 'premium';
          price = 149;
        }
        
        // Add some disabled seats
        if ((i === 1 || i === seatsInRow) && rowIndex > 6) {
          type = 'disabled';
        }
        
        // Random occupied seats
        const isOccupied = Math.random() < 0.15;
        
        seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          type,
          status: isOccupied ? 'occupied' : 'available',
          price
        });
      }
    });
    
    return seats;
  };

  const [seats] = useState<Seat[]>(generateSeats());

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'occupied' || seat.status === 'reserved' || seat.type === 'disabled') {
      return;
    }

    const isSelected = selectedSeats.find(s => s.id === seat.id);
    let newSelectedSeats: Seat[];

    if (isSelected) {
      newSelectedSeats = selectedSeats.filter(s => s.id !== seat.id);
    } else {
      if (selectedSeats.length >= maxSeats) {
        alert(`You can select maximum ${maxSeats} seats`);
        return;
      }
      newSelectedSeats = [...selectedSeats, { ...seat, status: 'selected' }];
    }

    setSelectedSeats(newSelectedSeats);
    onSeatSelect(newSelectedSeats);
  };

  const getSeatColor = (seat: Seat) => {
    const isSelected = selectedSeats.find(s => s.id === seat.id);
    
    if (isSelected) return 'bg-pink-500 border-pink-600 text-white';
    if (seat.status === 'occupied') return 'bg-red-400 border-red-500 text-white cursor-not-allowed';
    if (seat.status === 'reserved') return 'bg-yellow-400 border-yellow-500 text-gray-800 cursor-not-allowed';
    if (seat.type === 'disabled') return 'bg-gray-300 border-gray-400 text-gray-500 cursor-not-allowed';
    if (seat.type === 'vip') return 'bg-purple-100 border-purple-300 text-purple-800 hover:bg-purple-200';
    if (seat.type === 'premium') return 'bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200';
    
    return 'bg-green-100 border-green-300 text-green-800 hover:bg-green-200';
  };

  return (
    <div className="bg-white border-3 border-gray-800 rounded-2xl p-6 shadow-xl">
      <div className="text-center mb-6">
        <div className="bg-gray-800 text-white py-3 px-8 rounded-full inline-block font-playful font-bold">
          🎭 STAGE
        </div>
      </div>

      <div className="space-y-2 mb-6">
        {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map(row => (
          <div key={row} className="flex items-center justify-center gap-1">
            <div className="w-6 text-center font-bold text-gray-600 font-playful text-sm">
              {row}
            </div>
            <div className="flex gap-1">
              {seats
                .filter(seat => seat.row === row)
                .map(seat => (
                  <button
                    key={seat.id}
                    onClick={() => handleSeatClick(seat)}
                    className={`w-8 h-8 rounded-lg border-2 text-xs font-bold transition-all duration-200 transform hover:scale-105 font-playful ${getSeatColor(seat)}`}
                    disabled={seat.status === 'occupied' || seat.status === 'reserved' || seat.type === 'disabled'}
                    title={`${seat.id} - $${seat.price} (${seat.type})`}
                  >
                    {seat.number}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm font-comic">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-100 border-2 border-green-300 rounded"></div>
          <span>Available ($89)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-100 border-2 border-blue-300 rounded"></div>
          <span>Premium ($149)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-purple-100 border-2 border-purple-300 rounded"></div>
          <span>VIP ($199)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-pink-500 border-2 border-pink-600 rounded"></div>
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
};

export default SeatMap;