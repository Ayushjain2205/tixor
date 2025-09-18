import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingDots from "./components/FloatingDots";
import HomePage from "./pages/HomePage";
import EventPage from "./pages/EventPage";
import CreateEventPage from "./pages/CreateEventPage";
import MyTicketsPage from "./pages/MyTicketsPage";
import MarketplacePage from "./pages/MarketplacePage";
import VerifyPage from "./pages/VerifyPage";

function AppContent() {
  const navigate = useNavigate();
  const [customEvents, setCustomEvents] = useState<any[]>([]);

  const handleEventCreated = (eventData: any) => {
    setCustomEvents((prev) => [...prev, eventData]);
  };

  const handleViewEvent = (eventId: string) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <div className="min-h-screen bg-white relative">
      <FloatingDots />

      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage customEvents={customEvents} />
              <Footer />
            </>
          }
        />
        <Route path="/event/:eventId" element={<EventPage />} />
        <Route
          path="/create-event"
          element={<CreateEventPage onCreateEvent={handleEventCreated} />}
        />
        <Route path="/my-tickets" element={<MyTicketsPage />} />
        <Route
          path="/marketplace"
          element={<MarketplacePage onViewEvent={handleViewEvent} />}
        />
        <Route path="/verify" element={<VerifyPage />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
