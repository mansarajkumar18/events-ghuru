import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';

const Navbar = () => {
  const { currentCategories } = useContext(LocationContext);
  const location = useLocation();

  const getCategoryMeta = (category) => {
    switch (category.toLowerCase()) {
      case 'home':
        return { icon: 'local_fire_department', colorClass: 'text-primary', label: 'All Events' };
      case 'live concerts':
      case 'music concerts':
      case 'music shows':
        return { icon: 'music_note', colorClass: 'text-primary', label: category };
      case 'comedy shows':
        return { icon: 'theater_comedy', colorClass: 'text-secondary', label: category };
      case 'spiritual events':
        return { icon: 'self_improvement', colorClass: 'text-tertiary', label: category };
      case 'theatre':
      case 'bollywood events':
        return { icon: 'theater_comedy', colorClass: 'text-gradient-mid', label: category };
      case 'family events':
      case 'kids':
        return { icon: 'family_restroom', colorClass: 'text-primary', label: category };
      case 'sports events':
        return { icon: 'sports_cricket', colorClass: 'text-secondary', label: category };
      case 'workshops':
        return { icon: 'palette', colorClass: 'text-tertiary', label: category };
      case 'tech events':
      case 'startup meetups':
        return { icon: 'rocket_launch', colorClass: 'text-primary', label: category };
      case 'conferences':
      case 'talks':
        return { icon: 'campaign', colorClass: 'text-gradient-mid', label: category };
      case 'food events':
        return { icon: 'restaurant', colorClass: 'text-secondary', label: category };
      default:
        return { icon: 'celebration', colorClass: 'text-primary', label: category };
    }
  };

  const isCategoryActive = (category) => {
    const searchParams = new URLSearchParams(location.search);
    const catParam = searchParams.get('category');
    if (category === 'Home') {
      return (location.pathname === '/' || (location.pathname === '/events' && !catParam));
    }
    return catParam === category;
  };

  return (
    <nav className="w-full bg-surface-container-low/70 dark:bg-slate-900/80 py-space-sm overflow-x-auto no-scrollbar transition-colors">
      <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop flex items-center gap-space-xs whitespace-nowrap min-w-max">
        {currentCategories.map((category) => {
          const path =
            category === 'Home'
              ? '/'
              : `/events?category=${encodeURIComponent(category)}`;
          const active = isCategoryActive(category);
          const meta = getCategoryMeta(category);

          return (
            <Link
              key={category}
              to={path}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full active:scale-95 transition-all ${
                active
                  ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                  : 'bg-surface-container-highest/60 dark:bg-slate-800 hover:bg-surface-container-highest dark:hover:bg-slate-700 text-on-surface dark:text-slate-100'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  active ? 'text-on-primary' : meta.colorClass
                }`}
              >
                {meta.icon}
              </span>
              <span className="font-label-sm text-label-sm">{meta.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
