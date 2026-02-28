'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-gray-900 hidden sm:inline">MobileHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition text-sm font-medium">
              Home
            </Link>
            <Link href="/brand/samsung" className="text-gray-700 hover:text-blue-600 transition text-sm font-medium">
              Brands
            </Link>
            <Link href="/pta" className="text-gray-700 hover:text-blue-600 transition text-sm font-medium">
              PTA Tax
            </Link>
            <Link href="/admin" className="text-gray-700 hover:text-blue-600 transition text-sm font-medium">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Home
            </Link>
            <Link href="/brand/samsung" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Brands
            </Link>
            <Link href="/pta" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              PTA Tax
            </Link>
            <Link href="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
