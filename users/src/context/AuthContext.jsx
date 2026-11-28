import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('eventsghuru_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login'); // 'login' | 'register' | 'forgot' | 'otp'
  const [tempEmail, setTempEmail] = useState(''); // Stores email temporarily during OTP process

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('eventsghuru_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('eventsghuru_bookings');
    return saved ? JSON.parse(saved) : [
      // Pre-fill one booking for demo purposes
      {
        id: "bk-1",
        eventId: "ev-chennai-2",
        eventTitle: "Zakir Khan - Live Standup",
        eventImage: "https://images.unsplash.com/photo-1585699324551-f6c309eed262?q=80&w=400",
        eventDate: "12 Aug, 2026",
        eventTime: "7:30 PM",
        eventVenue: "Chennai Trade Centre, Chennai",
        ticketsCount: 2,
        seatTier: "Premium Seating",
        totalPrice: 998,
        bookingDate: "27 Jun, 2026",
        bookingCode: "EGBK-784915",
        status: "Confirmed",
        paymentMethod: "UPI",
        subtotal: 998,
        convenienceFee: 60,
        gst: 11,
        discount: 0,
        tickets: [
          { ticketId: "EGTK-784915-1", qrToken: "EGQR-ev-chennai-2-784915-1", seatLabel: "C4", tierName: "Premium Pass", status: "Valid", checkedInAt: null },
          { ticketId: "EGTK-784915-2", qrToken: "EGQR-ev-chennai-2-784915-2", seatLabel: "C5", tierName: "Premium Pass", status: "Valid", checkedInAt: null }
        ]
      }
    ];
  });

  const [notifications, setNotifications] = useState([
    { id: 1, title: "Welcome to EventsGhuru!", message: "Explore and book the best events around your city.", time: "Just now", read: false },
    { id: 2, title: "Booking Confirmed", message: "Your tickets for Zakir Khan Standup are ready.", time: "1 hour ago", read: true }
  ]);

  const [appliedPromoCode, setAppliedPromoCode] = useState(() => {
    return localStorage.getItem('eventsghuru_promo') || '';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (appliedPromoCode) {
      localStorage.setItem('eventsghuru_promo', appliedPromoCode);
    } else {
      localStorage.removeItem('eventsghuru_promo');
    }
  }, [appliedPromoCode]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem('eventsghuru_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('eventsghuru_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('eventsghuru_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('eventsghuru_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const login = (email, password) => {
    // Simulate user login
    const mockUser = {
      name: email.split('@')[0].toUpperCase(),
      email,
      phone: "+91 98765 43210",
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${email}`,
      joinDate: "June 2026"
    };
    setUser(mockUser);
    setIsAuthModalOpen(false);
    addNotification("Logged In", "You have successfully logged in to your EventsGhuru account.");
    return true;
  };

  const register = (name, email, phone, password) => {
    // Simulate registration
    const mockUser = {
      name,
      email,
      phone,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      joinDate: "June 2026"
    };
    setUser(mockUser);
    setIsAuthModalOpen(false);
    addNotification("Welcome to EventsGhuru!", "Your account has been successfully created. Explore events now!");
    return true;
  };

  const logout = () => {
    setUser(null);
    addNotification("Logged Out", "You have successfully logged out.");
  };

  const updateProfile = (name, phone) => {
    if (user) {
      const updated = { ...user, name, phone, avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}` };
      setUser(updated);
      addNotification("Profile Updated", "Your profile details have been successfully updated.");
      return true;
    }
    return false;
  };

  const toggleWishlist = (eventId) => {
    setWishlist((prev) => {
      const updated = prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId];
      
      const isAdded = updated.includes(eventId);
      addNotification(
        isAdded ? "Added to Wishlist" : "Removed from Wishlist",
        isAdded ? "Event saved to your wishlist." : "Event removed from your wishlist."
      );
      
      return updated;
    });
  };

  const addBooking = (booking) => {
    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingCode: `EGBK-${Math.floor(100000 + Math.random() * 900000)}`,
      bookingDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'Short', year: 'numeric' }),
      status: "Confirmed",
      ...booking
    };
    setBookings((prev) => [newBooking, ...prev]);
    addNotification("Ticket Booked!", `Your booking for ${booking.eventTitle} is successful. Code: ${newBooking.bookingCode}`);
    return newBooking;
  };

  const addNotification = (title, message) => {
    const newNotif = {
      id: Date.now(),
      title,
      message,
      time: "Just now",
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const openAuthModal = (tab = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalTab,
        setAuthModalTab,
        openAuthModal,
        tempEmail,
        setTempEmail,
        login,
        register,
        logout,
        updateProfile,
        wishlist,
        toggleWishlist,
        bookings,
        setBookings,
        addBooking,
        notifications,
        markAllNotificationsRead,
        addNotification,
        appliedPromoCode,
        setAppliedPromoCode,
        theme,
        toggleTheme
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
