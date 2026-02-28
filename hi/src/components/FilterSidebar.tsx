'use client';

import { useState } from 'react';

interface FilterSidebarProps {
  onFilterChange?: (filters: Record<string, string>) => void;
}

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState({
    priceRange: '',
    ram: '',
    storage: '',
  });

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit">
      <h3 className="font-bold text-gray-900 mb-6">Filters</h3>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Price Range
        </label>
        <select
          value={filters.priceRange}
          onChange={(e) => {
            setFilters({ ...filters, priceRange: e.target.value });
            onFilterChange?.(filters);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Prices</option>
          <option value="under-30">Under Rs. 30,000</option>
          <option value="30-50">Rs. 30,000 - 50,000</option>
          <option value="50-100">Rs. 50,000 - 100,000</option>
          <option value="100-200">Rs. 100,000 - 200,000</option>
          <option value="above-200">Above Rs. 200,000</option>
        </select>
      </div>

      {/* RAM */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          RAM
        </label>
        <select
          value={filters.ram}
          onChange={(e) => {
            setFilters({ ...filters, ram: e.target.value });
            onFilterChange?.(filters);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All RAM</option>
          <option value="4gb">4GB</option>
          <option value="6gb">6GB</option>
          <option value="8gb">8GB</option>
          <option value="12gb">12GB</option>
          <option value="16gb">16GB+</option>
        </select>
      </div>

      {/* Storage */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Storage
        </label>
        <select
          value={filters.storage}
          onChange={(e) => {
            setFilters({ ...filters, storage: e.target.value });
            onFilterChange?.(filters);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Storage</option>
          <option value="128gb">128GB</option>
          <option value="256gb">256GB</option>
          <option value="512gb">512GB</option>
          <option value="1tb">1TB+</option>
        </select>
      </div>

      <button
        onClick={() => {
          setFilters({ priceRange: '', ram: '', storage: '' });
          onFilterChange?.({});
        }}
        className="w-full bg-gray-100 text-gray-900 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}
