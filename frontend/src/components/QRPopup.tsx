import React from 'react';
import { X, Calendar, MapPin } from 'lucide-react';

interface QRPopupProps {
  ticket: {
    id: string;
    eventName: string;
    venue: string;
    date: string;
    time: string;
    price: number;
    status: 'valid' | 'used' | 'expired';
    image: string;
    category: string;
    seatNumber?: string;
    gateNumber?: string;
    holderName: string;
  };
  onClose: () => void;
}

const QRPopup: React.FC<QRPopupProps> = ({ ticket, onClose }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'bg-green-500 text-white';
      case 'used': return 'bg-gray-500 text-white';
      case 'expired': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'valid': return '✅ VALID';
      case 'used': return '🎫 USED';
      case 'expired': return '❌ EXPIRED';
      default: return 'UNKNOWN';
    }
  };

  // Generate QR code pattern
  const generateQRPattern = () => {
    const size = 12;
    const pattern = [];
    for (let i = 0; i < size; i++) {
      const row = [];
      for (let j = 0; j < size; j++) {
        const hash = (ticket.id.charCodeAt(0) * (i + 1) * (j + 1)) % 3;
        row.push(hash === 0);
      }
      pattern.push(row);
    }
    return pattern;
  };

  const qrPattern = generateQRPattern();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="max-w-md mx-auto bg-white border-4 border-gray-900 rounded-3xl shadow-2xl overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors z-10 border-2 border-gray-900"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ticket perforations */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full border-4 border-gray-900 -ml-4 z-10"></div>
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full border-4 border-gray-900 -mr-4 z-10"></div>
        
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
            <div className="absolute top-4 left-4">
              <span className={`${getStatusColor(ticket.status)} text-xs font-bold px-3 py-1 rounded-full border-2 border-white font-playful`}>
                {getStatusText(ticket.status)}
              </span>
            </div>
            
            {/* Category badge */}
            <div className="absolute bottom-4 left-4">
              <span className="bg-white/90 backdrop-blur-sm border-2 border-gray-900 text-gray-900 text-xs font-bold px-3 py-1 rounded-full font-playful">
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
                    <div className="text-xs text-gray-500">Gate {ticket.gateNumber}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Perforated line */}
        <div className="border-t-2 border-dashed border-gray-400 mx-8"></div>
        
        {/* Bottom Section - QR Code and Details */}
        <div className="p-6 pt-4">
          <div className="text-center mb-4">
            <h3 className="text-lg font-bold text-gray-900 mb-2 font-playful">Scan to Enter</h3>
            
            {/* QR Code */}
            <div className="bg-white border-3 border-gray-900 p-3 rounded-xl mb-4 inline-block">
              <div className="grid grid-cols-12 gap-px bg-gray-900 p-2 rounded">
                {qrPattern.map((row, i) => 
                  row.map((cell, j) => (
                    <div 
                      key={`${i}-${j}`}
                      className={`w-2 h-2 ${cell ? 'bg-gray-900' : 'bg-white'}`}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Left side - Details */}
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">Ticket Holder</div>
                <div className="font-bold text-gray-900 font-playful">{ticket.holderName}</div>
              </div>
              
              {ticket.seatNumber && (
                <div>
                  <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">Seat</div>
                  <div className="font-bold text-gray-900 font-playful text-lg">{ticket.seatNumber}</div>
                </div>
              )}
            </div>
            
            {/* Right side - Price and ID */}
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">Price Paid</div>
                <div className="font-bold text-green-600 font-playful text-lg">${ticket.price}</div>
              </div>
              
              <div>
                <div className="text-xs text-gray-500 font-comic uppercase tracking-wide">Ticket ID</div>
                <div className="font-bold text-gray-900 font-playful">#{ticket.id}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRPopup