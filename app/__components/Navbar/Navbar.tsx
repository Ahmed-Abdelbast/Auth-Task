'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Home,
  Grid,
  Info,
  Phone,
  HelpCircle,
  ShoppingCart,
  Heart,
  Bell,
  User,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

import logo from '../../../public/logo.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<'EG' | 'AR'>('EG');

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-8 text-[#8A8A8A] font-medium">

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="Logo"
                width={60}
                height={50}
                className="object-contain"
              />
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">

              <Link href="/" className="flex items-center gap-1 hover:text-black transition">
                <Home size={18} />
                <span>Home</span>
              </Link>

              <Link href="/category" className="flex items-center gap-1 hover:text-black transition">
                <Grid size={18} />
                <span>Our Category</span>
              </Link>

              <Link href="/about" className="flex items-center gap-1 hover:text-black transition">
                <Info size={18} />
                <span>About Us</span>
              </Link>

              <Link href="/contact" className="flex items-center gap-1 hover:text-black transition">
                <Phone size={18} />
                <span>Contact Us</span>
              </Link>

              <Link href="/faq" className="flex items-center gap-1 hover:text-black transition">
                <HelpCircle size={18} />
                <span>FAQs</span>
              </Link>

            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-5">

            <ShoppingCart size={22} className="cursor-pointer hover:text-black transition" />
            <Heart size={22} className="cursor-pointer hover:text-black transition" />
            <Bell size={22} className="cursor-pointer hover:text-black transition" />

            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 hover:text-black transition"
              >
                <span>{lang}</span>
                <ChevronDown size={16} />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-24 bg-white rounded-lg shadow-md overflow-hidden">
                  <button
                    onClick={() => {
                      setLang('EG');
                      setLangOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    EG
                  </button>
                  <button
                    onClick={() => {
                      setLang('AR');
                      setLangOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    AR
                  </button>
                </div>
              )}
            </div>

            <Link href="/profile">
              <User size={22} className="cursor-pointer hover:text-black transition" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-6 space-y-4 shadow-md">

          <Link href="/" className="flex items-center gap-2 py-2">
            <Home size={18} /> Home
          </Link>

          <Link href="/category" className="flex items-center gap-2 py-2">
            <Grid size={18} /> Our Category
          </Link>

          <Link href="/about" className="flex items-center gap-2 py-2">
            <Info size={18} /> About Us
          </Link>

          <Link href="/contact" className="flex items-center gap-2 py-2">
            <Phone size={18} /> Contact Us
          </Link>

          <Link href="/faq" className="flex items-center gap-2 py-2">
            <HelpCircle size={18} /> FAQs
          </Link>

          <div className="flex justify-around pt-4">
            <ShoppingCart size={22} />
            <Heart size={22} />
            <Bell size={22} />
            <User size={22} />
          </div>

          <button
            onClick={() => setLang(lang === 'EG' ? 'AR' : 'EG')}
            className="w-full mt-4 py-2 rounded-lg bg-black text-white"
          >
            {lang}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
