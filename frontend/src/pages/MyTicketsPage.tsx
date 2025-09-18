import React, { useState } from 'react';
import { Ticket, Filter } from 'lucide-react';
import TicketView from '../components/TicketView';
import QRPopup from '../components/QRPopup';

const MyTicketsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'valid' | 'used' | 'expired'>('all');
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  const myTickets = [
    {
      id: '1001',
      eventName: 'Summer Music Festival 2024',
      venue: 'Central Park, New York',
      date: 'Jul 15, 2024',
      time: '7:00 PM',
      price: 89,
      status: 'valid' as const,
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Music',
      seatNumber: 'A12',
      gateNumber: '3',
      holderName: 'John Doe',
    },
    {
      id: '1002',
      eventName: 'Comedy Night Live',
      venue: 'Madison Square Garden',
      date: 'Aug 12, 2024',
      time: '8:30 PM',
      price: 65,
      status: 'valid' as const,
      image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Comedy',
      seatNumber: 'B7',
      gateNumber: '1',
      holderName: 'John Doe',
    },
    {
      id: '1003',
      eventName: 'Formula 1 Miami Grand Prix',
      venue: 'Miami International Autodrome',
      date: 'May 5, 2024',
      time: '2:00 PM',
      price: 450,
      status: 'used' as const,
      image: 'https://images.pexels.com/photos/12789/pexels-photo-12789.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Sports',
      seatNumber: 'VIP-15',
      gateNumber: 'VIP',
      holderName: 'John Doe',
    },
    {
      id: '1004',
      eventName: 'Modern Art Exhibition',
      venue: 'Museum of Modern Art',
      date: 'Jun 20, 2024',
      time: '10:00 AM',
      price: 25,
      status: 'expired' as const,
      image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Art',
      holderName: 'John Doe',
    },
  ];

  const filteredTickets = myTickets.filter(ticket => 
    filter === 'all' || ticket.status === filter
  );

  const getFilterCount = (status: string) => {
    if (status === 'all') return myTickets.length;
    return myTickets.filter(t => t.status === status).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Ticket className="w-8 h-8 text-purple-500" />
            <h1 className="text-3xl font-bold text-gray-800 font-playful">My Tickets</h1>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-2 mb-8">
          <Filter className="w-5 h-5 text-gray-600" />
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All', color: 'bg-gray-100' },
              { key: 'valid', label: 'Valid', color: 'bg-green-100' },
              { key: 'used', label: 'Used', color: 'bg-gray-100' },
              { key: 'expired', label: 'Expired', color: 'bg-red-100' },
            ].map(({ key, label, color }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`${filter === key ? color + ' border-gray-800' : 'bg-white border-gray-300'} border-2 rounded-full px-4 py-2 font-bold text-gray-800 hover:bg-gray-50 transition-colors font-playful text-sm`}
              >
                {label} ({getFilterCount(key)})
              </button>
            ))}
          </div>
        </div>

        {/* Tickets Grid */}
        {filteredTickets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTickets.map((ticket) => (
              <TicketView 
                key={ticket.id} 
                ticket={ticket} 
                onClick={() => setSelectedTicket(ticket)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎫</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2 font-playful">No tickets found</h3>
            <p className="text-gray-600 font-comic">
              {filter === 'all' ? 'You haven\'t purchased any tickets yet.' : `No ${filter} tickets found.`}
            </p>
          </div>
        )}
      </div>
      
      {selectedTicket && (
        <QRPopup 
          ticket={selectedTicket} 
          onClose={() => setSelectedTicket(null)} 
        />
      )}
    </div>
  );
};

export default MyTicketsPage;