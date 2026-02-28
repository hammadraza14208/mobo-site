'use client';

import { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import PhoneCard from '@/components/PhoneCard';
import FilterSidebar from '@/components/FilterSidebar';
import phones from '@/data/phones.json';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  const priceRange = searchParams.get('price');

  const filteredPhones = useMemo(() => {
    let results = phones;

    // Filter by search query
    if (query && query !== 'all') {
      results = results.filter((phone) =>
        phone.name.toLowerCase().includes(query) ||
        phone.brandId.toLowerCase().includes(query)
      );
    }

    // Filter by price range
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      results = results.filter((phone) =>
        phone.price >= min && phone.price <= max
      );
    }

    return results;
  }, [query, priceRange]);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {query ? `Search results for "${query}"` : 'All Phones'}
        </h1>
        <p className="text-gray-600">
          Found {filteredPhones.length} {filteredPhones.length === 1 ? 'phone' : 'phones'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar />
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {filteredPhones.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 9v2m0 4v2m0 4v2M6.228 6.228a9 9 0 1112.544 0M9 9h.01M15 9h.01M9 15h.01M15 15h.01"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No phones found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPhones.map((phone) => (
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
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Suspense fallback={<div className="text-center py-12">Loading search results...</div>}>
        <SearchContent />
      </Suspense>
    </div>
  );
}

