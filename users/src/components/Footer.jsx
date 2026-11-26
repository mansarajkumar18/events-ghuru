import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const getSocialColors = (name) => {
    switch (name) {
      case 'facebook': return 'bg-[#1877F2]';
      case 'twitter': return 'bg-[#1DA1F2]';
      case 'instagram': return 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]';
      case 'youtube': return 'bg-[#FF0000]';
      case 'linkedin': return 'bg-[#0A66C2]';
      default: return 'bg-brand-orange';
    }
  };

  return (
    <footer className="bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 pt-16 pb-8 border-t border-slate-200 dark:border-slate-900 relative z-10 select-none transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full brand-gradient flex items-center justify-center text-white font-bold text-xl shadow-md">
                e
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-slate-800 dark:text-white">
                Events<span className="text-brand-orange">Ghuru</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              EventsGhuru is India's premium destination for event discovery and booking. Find concerts, stand-up comedies, visual plays, technology workshops, and sports matches near you.
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube', 'linkedin'].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 rounded-full ${getSocialColors(social)} text-white flex items-center justify-center transition duration-300 text-sm hover:scale-110 shadow-sm`}
                >
                  <span className="sr-only">{social}</span>
                  <img src={`https://img.icons8.com/ios-filled/50/ffffff/${social === 'twitter' ? 'x-coordinates' : social}.png`} className="w-4 h-4" alt={social} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-650 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-brand-orange dark:hover:text-brand-orange transition flex items-center gap-1 group">
                  Home <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-brand-orange dark:hover:text-brand-orange transition flex items-center gap-1 group">
                  Discover Events <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-brand-orange dark:hover:text-brand-orange transition flex items-center gap-1 group">
                  User Dashboard <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=wishlist" className="hover:text-brand-orange dark:hover:text-brand-orange transition flex items-center gap-1 group">
                  My Wishlist <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-brand-orange dark:hover:text-brand-orange transition flex items-center gap-1 group">
                  Special Offers <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-3">
              Support & Contact
            </h3>
            <ul className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-brand-orange shrink-0" />
                <span>support@eventsghuru.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-brand-orange shrink-0" />
                <span>+91 44 2836 7849 (10 AM - 7 PM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-brand-orange shrink-0 mt-0.5" />
                <span>EventsGhuru HQ, Anna Salai, Teynampet, Chennai, Tamil Nadu - 600018</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-3">
              Subscribe Newsletter
            </h3>
            <p className="text-xs text-slate-555 dark:text-slate-400 mb-4 leading-relaxed">
              Sign up to receive updates about trending concerts, comedy tickets, and discounts in your selected city.
            </p>
            {submitted ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs animate-fade-in">
                <CheckCircle size={16} />
                <span>Subscription Successful! Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-orange focus:border-brand-orange transition"
                  required
                />
                <button
                  type="submit"
                  className="p-2.5 brand-gradient hover:brand-gradient-hover text-white rounded-xl transition flex items-center justify-center shrink-0 active:scale-95"
                >
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-900 text-center text-[10px] text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} EventsGhuru User Portal. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:underline hover:text-brand-orange transition">Privacy Policy</a>
            <a href="#terms" className="hover:underline hover:text-brand-orange transition">Terms of Service</a>
            <a href="#sitemap" className="hover:underline hover:text-brand-orange transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
