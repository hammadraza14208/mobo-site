'use client';

import { useState } from 'react';
import Link from 'next/link';
import Input from '@/components/Input';
import Button from '@/components/Button';
import brands from '@/data/brands.json';
import phones from '@/data/phones.json';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('phones');
  const [newPhone, setNewPhone] = useState({
    brand: '',
    model: '',
    price: '',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage mobile listings and specifications</p>
        </div>
        <Link href="/admin">
          <Button variant="outline">Logout</Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <div className="flex gap-8">
          {[
            { id: 'phones', label: 'Manage Phones' },
            { id: 'brands', label: 'Manage Brands' },
            { id: 'add', label: 'Add New Phone' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 font-medium transition ${
                activeTab === tab.id
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'phones' && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">All Phones</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Model</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Brand</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {phones.slice(0, 10).map((phone) => (
                  <tr key={phone.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{phone.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {brands.find((b) => b.id === phone.brandId)?.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold">
                      Rs. {phone.price.toLocaleString('en-PK')}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                        <button className="text-red-600 hover:text-red-700 font-medium">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'brands' && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">All Brands</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {brands.map((brand) => (
              <div key={brand.id} className="bg-white rounded-lg border border-gray-200 p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-900">{brand.name}</p>
                  <p className="text-sm text-gray-600">
                    {phones.filter((p) => p.brandId === brand.id).length} phones
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                  <button className="text-red-600 hover:text-red-700 text-sm font-medium">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'add' && (
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Phone</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Brand</label>
                <select
                  value={newPhone.brand}
                  onChange={(e) => setNewPhone({ ...newPhone, brand: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select brand...</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                type="text"
                label="Model Name"
                placeholder="e.g., Samsung Galaxy S24"
                value={newPhone.model}
                onChange={(e) => setNewPhone({ ...newPhone, model: e.target.value })}
              />

              <Input
                type="number"
                label="Price (PKR)"
                placeholder="e.g., 150000"
                value={newPhone.price}
                onChange={(e) => setNewPhone({ ...newPhone, price: e.target.value })}
              />

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Upload Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Specifications
                </label>
                <textarea
                  placeholder="Enter specifications as JSON"
                  rows={4}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="lg">Add Phone</Button>
              <Button size="lg" variant="outline">Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
