'use client';

import { useState } from 'react';
import Link from 'next/link';
import PhoneCard from '@/components/PhoneCard';
import BrandCard from '@/components/BrandCard';
import Input from '@/components/Input';
import Button from '@/components/Button';
import brands from '@/data/brands.json';
import phones from '@/data/phones.json';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const latestPhones = phones.slice(0, 6);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Perfect Mobile
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            Compare phone prices, specifications, and PTA tax information all in one place. Your trusted platform for mobile information in Pakistan.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-2xl mb-8">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Search by brand or model..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Link href={`/search?q=${searchQuery}`}>
                <Button size="md">Search</Button>
              </Link>
            </div>
          </div>

          {/* Price Range Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full">
            <Link href="/search?price=0-20000">
              <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <p className="text-sm font-semibold text-gray-900">Under Rs. 20,000</p>
                <p className="text-xs text-gray-600 mt-1">Budget Friendly</p>
              </div>
            </Link>
            <Link href="/search?price=20000-40000">
              <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <p className="text-sm font-semibold text-gray-900">Rs. 20,000 - 40,000</p>
                <p className="text-xs text-gray-600 mt-1">Mid-Range</p>
              </div>
            </Link>
            <Link href="/search?price=40000-70000">
              <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <p className="text-sm font-semibold text-gray-900">Rs. 40,000 - 70,000</p>
                <p className="text-xs text-gray-600 mt-1">Premium</p>
              </div>
            </Link>
            <Link href="/search?price=70000-999999">
              <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <p className="text-sm font-semibold text-gray-900">Above Rs. 70,000</p>
                <p className="text-xs text-gray-600 mt-1">Flagship</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Brands Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Brands</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {brands.map((brand) => (
            <BrandCard key={brand.id} {...brand} />
          ))}
        </div>
      </section>

      {/* Latest Phones Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Latest Phones</h2>
            <Link href="/search?q=all">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {latestPhones.map((phone) => (
              <PhoneCard
                key={phone.id}
                id={phone.id}
                name={phone.name}
                price={phone.price}
                image={phone.images[0]}
                specs={{
                  ram: phone.specs.ram,
                  storage: phone.specs.storage,
                  camera: phone.specs.camera,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Calculate PTA Tax</h2>
          <p className="mb-8 text-lg opacity-90">
            Estimate customs duty and PTA tax for any phone you're interested in
          </p>
          <Link href="/pta">
            <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-100 border-0">
              Go to PTA Calculator
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
