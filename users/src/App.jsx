import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LocationProvider } from './context/LocationContext';
import { AuthProvider } from './context/AuthContext';

import Header from './components/Header';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import LocationModal from './components/LocationModal';
import AuthModal from './components/AuthModal';

import Home from './pages/Home';
import EventsListing from './pages/EventsListing';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <LocationProvider>
        <AuthProvider>
          <div className="flex flex-col min-h-screen bg-surface dark:bg-surface-dark text-on-surface dark:text-slate-100 transition-colors">
            <Header />

            <main className="flex flex-col flex-1 relative w-full pt-16 pb-20 bg-surface dark:bg-surface-dark min-h-screen transition-colors">
              <Navbar />

              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/events" element={<EventsListing />} />
                  <Route path="/event/:id" element={<EventDetails />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
              </div>

              <Footer />
            </main>

            <BottomNav />
            <LocationModal />
            <AuthModal />
          </div>
        </AuthProvider>
      </LocationProvider>
    </Router>
  );
}

export default App;
