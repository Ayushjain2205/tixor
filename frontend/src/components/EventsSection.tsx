import React from 'react';
import EventCard from './EventCard';

interface EventsSectionProps {
  onViewEvent: (eventId: string) => void;
  customEvents?: any[];
}

const EventsSection: React.FC<EventsSectionProps> = ({ onViewEvent, customEvents = [] }) => {
  const upcomingEvents = [
    {
      id: '1',
      title: 'Summer Music Festival 2024',
      date: 'July 15-17, 2024',
      location: 'Central Park, New York',
      price: 89,
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Music',
      available: true,
    },
    {
      id: '2',
      title: 'Formula 1 Miami Grand Prix',
      date: 'May 3-5, 2024',
      location: 'Miami International Autodrome',
      price: 450,
      image: 'https://images.pexels.com/photos/12789/pexels-photo-12789.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Sports',
      available: true,
    },
    {
      id: '3',
      title: 'Comedy Night Live',
      date: 'August 12, 2024',
      location: 'Madison Square Garden',
      price: 65,
      image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Comedy',
      available: true,
    },
    {
      id: '4',
      title: 'Modern Art Exhibition',
      date: 'June 20 - Sep 15, 2024',
      location: 'Museum of Modern Art',
      price: 25,
      image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Art',
      available: true,
    },
    {
      id: '5',
      title: 'International Food Festival',
      date: 'September 8-10, 2024',
      location: 'Brooklyn Bridge Park',
      price: 35,
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Food',
      available: true,
    },
    {
      id: '6',
      title: 'Tech Innovation Summit',
      date: 'October 22-24, 2024',
      location: 'Javits Convention Center',
      price: 299,
      image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Tech',
      available: false,
      soldOut: true,
    },
    {
      id: '7',
      title: 'Broadway Musical: Hamilton',
      date: 'November 5, 2024',
      location: 'Richard Rodgers Theatre',
      price: 175,
      image: 'https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Theatre',
      available: true,
    },
    {
      id: '8',
      title: 'NBA Finals Game 7',
      date: 'June 18, 2024',
      location: 'Madison Square Garden',
      price: 850,
      image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Sports',
      available: false,
    },
  ];

  // Combine default events with custom events
  const allEvents = [...customEvents, ...upcomingEvents];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-4 font-playful">
            <span className="text-blue-600">Your tickets,</span>
            <br />
            <span className="text-purple-600">secured on blockchain</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 font-comic max-w-2xl mx-auto">
            Discover amazing events and mint your tickets as NFTs. No more fraud, no more fake tickets!
          </p>
          
          <button className="bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-full px-8 py-4 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-playful text-lg">
            🎪 Browse All Events
          </button>
        </div>
        
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800 font-playful">🔥 Trending Events</h3>
            <div className="flex space-x-2">
              <button className="bg-white border-2 border-gray-800 rounded-full px-4 py-2 font-bold text-gray-800 hover:bg-gray-100 transition-colors font-playful text-sm">
                All
              </button>
              <button className="bg-pink-100 border-2 border-gray-800 rounded-full px-4 py-2 font-bold text-gray-800 hover:bg-pink-200 transition-colors font-playful text-sm">
                Music
              </button>
              <button className="bg-blue-100 border-2 border-gray-800 rounded-full px-4 py-2 font-bold text-gray-800 hover:bg-blue-200 transition-colors font-playful text-sm">
                Sports
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onView={onViewEvent}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;