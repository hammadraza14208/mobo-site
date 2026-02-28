'use client';
/* eslint-disable @next/next/no-img-element */

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import SpecTable from '@/components/SpecTable';
import PriceComparisonCard from '@/components/PriceComparisonCard';
import PTABox from '@/components/PTABox';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';
import phones from '@/data/phones.json';

export default function PhoneDetailPage() {
  const params = useParams();
  const phoneId = params.phoneId as string;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const phone = phones.find((p) => p.id === phoneId);

  if (!phone) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Phone not found</h1>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  // Find the lowest price store
  const lowestPrice = Math.min(...phone.stores.map((s) => s.price));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <Link href="/" className="text-blue-600 hover:text-blue-700">
          Home
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">{phone.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Image Gallery */}
        <div className="lg:col-span-2">
          {/* Main Image */}
          <div className="mb-6 bg-gray-100 rounded-lg aspect-square flex items-center justify-center overflow-hidden">
            <img
              src={phone.images[currentImageIndex]}
              alt={phone.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Image Navigation */}
          {phone.images.length > 1 && (
            <div className="flex gap-2 mb-8">
              {phone.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    currentImageIndex === index ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Specifications */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
            <SpecTable specs={phone.specs} />
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Pros */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Pros
              </h3>
              <ul className="space-y-2">
                {phone.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-600 font-bold">•</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                Cons
              </h3>
              <ul className="space-y-2">
                {phone.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-red-600 font-bold">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <Accordion items={phone.faqs} />
          </div>
        </div>

        {/* Right Column - Price & Purchase */}
        <div className="lg:col-span-1">
          {/* Price Info */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6 mb-6 sticky top-24">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Rs. {phone.price.toLocaleString('en-PK')}
            </h1>
            <p className="text-gray-600 text-sm mb-6">
              Recommended retail price in Pakistan
            </p>
            <Button size="lg" className="w-full mb-3">
              Check Availability
            </Button>
            <Button size="lg" variant="outline" className="w-full">
              Compare Prices
            </Button>
          </div>

          {/* Best Price Comparison */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Best Prices Online</h3>
            <div className="space-y-3">
              {phone.stores.map((store, idx) => (
                <PriceComparisonCard
                  key={idx}
                  storeName={store.name}
                  price={store.price}
                  isBestDeal={store.price === lowestPrice}
                />
              ))}
            </div>
          </div>

          {/* PTA Box */}
          <PTABox />
        </div>
      </div>
    </div>
  );
}
