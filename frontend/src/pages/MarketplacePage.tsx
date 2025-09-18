import React, { useState } from 'react';
import { ShoppingBag, Filter, TrendingUp, Clock, DollarSign } from 'lucide-react';
import EventCard from '../components/EventCard';

interface MarketplacePageProps {
  onViewEvent: (eventId: string) => void;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ onViewEvent }) => {
  const [filter, setFilter] = useState<'all' | 'music' | 'sports' | 'comedy' | 'art'>('all');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'date' | 'popular'>('popular');

  const marketplaceEvents = [
    {
      id: 'mp-1',
      title: 'Summer Music Festival 2024',
      location: 'Central Park, New York',
      date: 'Jul 15, 2024',
      price: 120,
      seller: 'MusicLover23',
      seatNumber: 'A15',
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Music',
      timeLeft: '2 days',
      verified: true,
      available: true,
      originalPrice: 89,
    },
    {
      id: 'mp-2',
      title: 'Formula 1 Miami Grand Prix',
      location: 'Miami International Autodrome',
      date: 'May 3, 2024',
      price: 380,
      seller: 'F1Fan2024',
      seatNumber: 'VIP-8',
      image: 'https://images.pexels.com/photos/12789/pexels-photo-12789.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Sports',
      timeLeft: '5 hours',
      verified: true,
      available: true,
      originalPrice: 450,
    },
    {
      id: 'mp-3',
      title: 'Comedy Night Live',
      location: 'Madison Square Garden',
      date: 'Aug 12, 2024',
      price: 85,
      seller: 'LaughTrack',
      seatNumber: 'B12',
      image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Comedy',
      timeLeft: '1 day',
      verified: false,
      available: true,
      originalPrice: 65,
    },
    {
      id: 'mp-4',
      title: 'Modern Art Exhibition',
      location: 'Museum of Modern Art',
      date: 'Jun 20, 2024',
      price: 35,
      seller: 'ArtCollector',
      seatNumber: 'General',
      image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Art',
      timeLeft: 'Sold',
      verified: true,
      available: false,
      soldOut: true,
      originalPrice: 25,
    },
    {
      id: 'mp-5',
      title: 'NBA Finals Game 7',
      location: 'Madison Square Garden',
      date: 'Jun 18, 2024',
      price: 1200,
      seller: 'BasketballKing',
      seatNumber: 'Courtside-3',
      image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Sports',
      timeLeft: '3 hours',
      verified: true,
      available: true,
      originalPrice: 850,
    },
    {
      id: 'mp-6',
      title: 'Broadway Musical: Hamilton',
      location: 'Richard Rodgers Theatre',
      date: 'Nov 5, 2024',
      price: 220,
      seller: 'TheaterFan',
      seatNumber: 'Orchestra-14',
      image: 'https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Theatre',
      timeLeft: '6 days',
      verified: true,
      available: true,
      originalPrice: 175,
    },
  ];

  const filteredEvents = marketplaceEvents.filter(event => 
    filter === 'all' || event.category.toLowerCase() === filter
  );

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'date':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <ShoppingBag className="w-8 h-8 text-green-500" />
            <h1 className="text-4xl font-bold text-gray-800 font-playful">Ticket Marketplace</h1>
          </div>
          <p className="text-gray-600 font-comic text-lg">Buy and sell tickets safely with other fans</p>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          {/* Category Filters */}
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All', icon: '🎫' },
                { key: 'music', label: 'Music', icon: '🎵' },
                { key: 'sports', label: 'Sports', icon: '🏎️' },
                { key: 'comedy', label: 'Comedy', icon: '🎭' },
                { key: 'art', label: 'Art', icon: '🎨' },
              ].map(({ key, label, icon }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key as any)}
                  className={`${filter === key ? 'bg-green-100 border-green-500' : 'bg-white border-gray-300'} border-2 rounded-full px-4 py-2 font-bold text-gray-800 hover:bg-gray-50 transition-colors font-playful text-sm flex items-center space-x-1`}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-gray-600" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border-2 border-gray-800 rounded-xl px-4 py-2 font-comic focus:outline-none focus:border-green-500 transition-colors"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="date">Event Date</option>
            </select>
          </div>
        </div>

        {/* Tickets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onView={onViewEvent}
            />
          ))}
        </div>

        {/* Sell Your Tickets CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white border-3 border-gray-800 rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 font-playful">Got tickets to resell?</h3>
            <p className="text-gray-600 font-comic mb-6">List your tickets on the marketplace and reach thousands of fans</p>
            <button className="bg-gradient-to-r from-purple-400 to-pink-500 border-3 border-gray-800 rounded-xl px-8 py-3 font-bold text-white hover:from-purple-500 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful">
              🎫 Sell My Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;