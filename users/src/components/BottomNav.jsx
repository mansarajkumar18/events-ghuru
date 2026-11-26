import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab');

  const navItems = [
    {
      label: 'Explore',
      icon: 'explore',
      to: '/',
      isActive: location.pathname === '/',
    },
    {
      label: 'Search',
      icon: 'search',
      to: '/events',
      isActive:
        location.pathname === '/events' ||
        location.pathname.startsWith('/event/'),
    },
    {
      label: 'Bookings',
      icon: 'confirmation_number',
      to: '/dashboard?tab=bookings',
      isActive: location.pathname === '/dashboard' && tab === 'bookings',
    },
    {
      label: 'Saved',
      icon: 'favorite',
      to: '/dashboard?tab=wishlist',
      isActive: location.pathname === '/dashboard' && tab === 'wishlist',
    },
    {
      label: 'Profile',
      icon: 'person',
      to: '/dashboard',
      isActive:
        location.pathname === '/dashboard' &&
        tab !== 'bookings' &&
        tab !== 'wishlist',
    },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.4)] transition-colors">
      <div className="max-w-3xl mx-auto flex justify-around items-center h-16 px-space-xs">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            aria-current={item.isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] px-1 transition-colors group relative ${
              item.isActive
                ? 'text-primary-container'
                : 'text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] transition-transform duration-200 group-hover:scale-105 ${
                item.isActive ? 'font-variation-fill' : ''
              }`}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-label-sm">{item.label}</span>
            <span
              className={`h-0.5 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end transition-all duration-300 mt-0.5 ${
                item.isActive ? 'w-4' : 'w-0'
              }`}
            />
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;

