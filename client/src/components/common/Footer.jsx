import React from 'react';
import { NavLink } from 'react-router-dom'; // Use NavLink for active styling
import { HandCoinsIcon, History, Home, Lightbulb, Settings } from 'lucide-react';

const Footer = () => {
  // This function will apply styles for active links
  const getNavLinkClass = ({ isActive }) =>
    `flex flex-col items-center transition-colors duration-200 ${
      isActive ? 'text-blue-400 font-bold' : 'text-white'
    }`;

  return (
    <footer className="fixed bottom-0 left-0 rounded-t-4xl right-0 bg-[#2c3e50] text-gray-400 p-3 px-8 shadow-lg z-20">
      <div className="max-w-5xl mx-auto grid grid-cols-5 text-xs text-center">
        <NavLink to="/rewards" className={getNavLinkClass}>
          <HandCoinsIcon className="h-5" />
          <p className="mt-1">Rewards</p>
        </NavLink>
        <NavLink to="/tips" className={getNavLinkClass}>
          <Lightbulb className="h-5" />
          <p className="mt-1">Tips</p>
        </NavLink>
        <NavLink to="/" end className={getNavLinkClass}>
          <Home className="h-5" />
          <p className="mt-1">Home</p>
        </NavLink>
        <NavLink to="/history" className={getNavLinkClass}>
          <History className="h-5" />
          <p className="mt-1">History</p>
        </NavLink>
        <NavLink to="/settings" className={getNavLinkClass}>
          <Settings className="h-5" />
          <p className="mt-1">Settings</p>
        </NavLink>
      </div>
    </footer>
  );
};

export default Footer;