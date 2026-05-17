import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', icon: '📊', href: '/dashboard' },
    { label: 'Tickets', icon: '🎫', href: '/tickets' },
    { label: 'Analytics', icon: '📈', href: '/analytics' },
    { label: 'Settings', icon: '⚙️', href: '/settings' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-slate-800 rounded-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 p-6 transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="mb-8 flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">AI</span>
          </div>
          <span className="text-white font-bold text-lg">Support</span>
        </div>

        {/* Menu Items */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Divider */}
        <div className="my-6 border-t border-slate-700"></div>

        {/* Help & Support */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase">Support</p>
          <Link to="/help-center" className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-700/50 hover:text-white">
            <span>❓</span>
            <span className="font-medium">Help Center</span>
          </Link>
          <Link to="/help-center#contact-support" className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-700/50 hover:text-white">
            <span>💬</span>
            <span className="font-medium">Contact Us</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
