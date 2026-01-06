'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Send } from 'lucide-react';

import logo from '../../../public/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#504f4e] text-gray-300 pt-14 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">


        {/* Logo + Description */}
        <div>
          <Image
            src={logo}
            alt="Logo"
            width={120}
            className="mb-4"
          />
          <p className="text-sm leading-relaxed text-gray-400">
            Discover premium products with the best quality and prices.
            Shop confidently and enjoy a seamless experience.
          </p>
        </div>

        {/* Let Us Help */}

        <div className='flex justify-around items-center'>
          <div>
            <h3 className="text-white font-semibold mb-4">Let Us Help</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/account" className="hover:text-white transition">My Account</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition">FAQs</Link></li>
              <li><Link href="/categories" className="hover:text-white transition">Categories</Link></li>
              <li><Link href="/products" className="hover:text-white transition">All Products</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-white font-semibold mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/refund-policy" className="hover:text-white transition">Refund Policy</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms & Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>


        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Send Email</h3>

          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-4 text-black outline-none"
            />
            <button className="bg-[#BE968E] px-4 py-3 text-white rounded-2xl hover:bg-[#a97f76] transition">
              send
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-white transition">
              <Facebook />
            </a>
            <a href="#" className="hover:text-white transition">
              <Instagram />
            </a>
            <a href="#" className="hover:text-white transition">
              <Twitter />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-white">
        © {new Date().getFullYear()} Your Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
