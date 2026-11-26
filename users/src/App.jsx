import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LocationProvider } from './context/LocationContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LocationModal from './components/LocationModal';
import AuthModal from './components/AuthModal';

// Pages
import Home from './pages/Home';
import EventsListing from './pages/EventsListing';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <LocationProvider>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            {/* Header section with brand and clock */}
            <Header />
            
            {/* Dynamic context category Navbar */}
            <Navbar />
            
            {/* Main view container */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<EventsListing />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </main>
            
            {/* Dynamic NewsGhuru styled Footer */}
            <Footer />

            {/* Global floating Modals */}
            <LocationModal />
            <AuthModal />
          </div>
        </AuthProvider>
      </LocationProvider>
    </Router>
  );
}

export default App;

