import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { Menu, X, Landmark, Compass, Award, Music, Film, Smile, Utensils, MessageSquare, Briefcase, Sparkles, BookOpen, Heart } from 'lucide-react';

const Navbar = () => {
  const { currentCategories, selectedCity } = useContext(LocationContext);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Helper to retrieve category icons
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'home':
        return <Compass size={14} />;
      case 'comedy shows':
        return <Smile size={14} />;
      case 'music shows':
      case 'music concerts':
      case 'live concerts':
        return <Music size={14} />;
      case 'spiritual events':
        return <Landmark size={14} />;
      case 'family events':
      case 'kids':
        return <Award size={14} />;
      case 'theatre':
      case 'bollywood events':
        return <Film size={14} />;
      case 'workshops':
        return <BookOpen size={14} />;
      case 'tech events':
      case 'startup meetups':
        return <Sparkles size={14} />;
      case 'conferences':
        return <Briefcase size={14} />;
      case 'food events':
        return <Utensils size={14} />;
      case 'talks':
        return <MessageSquare size={14} />;
      default:
        return <Sparkles size={14} />;
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isCategoryActive = (category) => {
    const searchParams = new URLSearchParams(location.search);
    const catParam = searchParams.get('category');
    if (category === 'Home' && location.pathname === '/' && !catParam) {
      return true;
    }
    return catParam === category;
  };

  return (
    <nav className="brand-gradient text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between min-h-[32px]">
          {/* Categories Navbar (Responsive flex-wrap, no scroll) */}
          <div className="flex flex-wrap items-center justify-start flex-1 gap-x-4 sm:gap-x-6 lg:gap-x-12 gap-y-2 pr-0 lg:pr-4">
            {currentCategories.map((category) => {
              const path = category === 'Home' ? '/' : `/events?category=${encodeURIComponent(category)}`;
              const active = isCategoryActive(category);
              
              return (
                <Link
                  key={category}
                  to={path}
                  className={`flex items-center gap-1 sm:gap-1.5 py-1 text-[10px] sm:text-[11px] lg:text-xs font-bold uppercase tracking-wider transition duration-200 select-none ${
                    active
                      ? 'text-white drop-shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {getCategoryIcon(category)}
                  <span className="whitespace-nowrap">{category}</span>
                </Link>
              );
            })}
          </div>

          {/* Right quick link for wishlist */}
          <div className="hidden lg:flex items-center pl-4 border-l border-white/20 shrink-0 ml-2">
            <Link
              to="/dashboard?tab=wishlist"
              className="flex items-center gap-1.5 text-[11px] lg:text-xs font-bold text-white hover:text-yellow-350 transition uppercase tracking-wider"
            >
              <Heart size={14} className="fill-current text-yellow-300" />
              <span className="whitespace-nowrap">WISHLIST</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
