import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import EventsSection from '../components/EventsSection';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  customEvents: any[];
  walletConnected: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ customEvents, walletConnected }) => {
  const navigate = useNavigate();

  const handleMintTicket = () => {
    if (!walletConnected) {
      alert('Please connect your wallet first!');
      return;
    }
    alert('Minting ticket... 🎫');
  };

  const handleViewEvent = (eventId: string) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <main className="relative z-10">
      <HeroSection onMintTicket={handleMintTicket} />
      <EventsSection 
        onViewEvent={handleViewEvent}
        customEvents={customEvents}
      />
    </main>
  );
};

export default HomePage;