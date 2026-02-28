'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import PhoneCard from '@/components/PhoneCard';
import FilterSidebar from '@/components/FilterSidebar';
/* eslint-disable @next/next/no-img-element */
import Button from '@/components/Button';
import brands from '@/data/brands.json';
import phones from '@/data/phones.json';

export default function BrandPage() {
  const params = useParams();
  const brandId = params.brandId as string;

  const brand = brands.find((b) => b.id === brandId);
  const brandPhones = phones.filter((p) => p.brandId === brandId);

  if (!brand) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Brand not found</h1>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Brand Header */}
      <div className="mb-12 pb-8 border-b border-gray-200">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
            <img
              src={brand.logo}
              alt={brand.name}
              className="w-20 h-20 object-contain"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {brand.name}
            </h1>
            <p className="text-gray-600">
              Showing {brandPhones.length} {brandPhones.length === 1 ? 'phone' : 'phones'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar />
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          {brandPhones.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <p className="text-gray-600 mb-4">
                No phones from {brand.name} are currently available
              </p>
              <Link href="/">
                <Button variant="outline">Browse all phones</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {brandPhones.map((phone) => (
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
          )}
        </div>
      </div>
    </div>
  );
}
