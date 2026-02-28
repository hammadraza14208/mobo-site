'use client';

import { useState } from 'react';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function PTAPage() {
  const [documentType, setDocumentType] = useState('');
  const [documentNumber, setDocumentNumber] = useState('');
  const [phonePrice, setPhonePrice] = useState('');
  const [result, setResult] = useState<{
    documentType: string;
    documentNumber: string;
    phonePrice: number;
    customsDuty: number;
    ptaTax: number;
    totalTax: number;
    totalWithTax: number;
  } | null>(null);

  const handleCheckTax = () => {
    // Mock calculation
    if (documentNumber && phonePrice && documentType) {
      const price = parseFloat(phonePrice);
      const customsDuty = Math.round(price * 0.2);
      const ptaTax = Math.round(price * 0.08);
      const totalTax = customsDuty + ptaTax;

      setResult({
        documentType: documentType === 'cnic' ? 'CNIC' : 'Passport',
        documentNumber,
        phonePrice: price,
        customsDuty,
        ptaTax,
        totalTax,
        totalWithTax: price + totalTax,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          PTA Tax Calculator
        </h1>
        <p className="text-lg text-gray-600">
          Estimate the customs duty and PTA tax for any mobile phone
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Details</h2>

          <div className="space-y-4 mb-8">
            {/* Document Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Document Type
              </label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select document type...</option>
                <option value="cnic">CNIC</option>
                <option value="passport">Passport</option>
              </select>
            </div>

            {/* Document Number */}
            <Input
              type="text"
              label="Document Number"
              placeholder={documentType === 'cnic' ? '12345-1234567-1' : 'AB1234567'}
              value={documentNumber}
              onChange={(e) => setDocumentNumber(e.target.value)}
            />

            {/* Phone Price */}
            <Input
              type="number"
              label="Phone Price (PKR)"
              placeholder="e.g., 100000"
              value={phonePrice}
              onChange={(e) => setPhonePrice(e.target.value)}
            />
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={handleCheckTax}
            disabled={!documentType || !documentNumber || !phonePrice}
          >
            Calculate Tax
          </Button>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-2">
              Note
            </h3>
            <p className="text-sm text-gray-600">
              This is an approximation. Actual tax may vary based on brand, model, and current PTA regulations. For accurate information, contact PTA directly.
            </p>
          </div>
        </div>

        {/* Results */}
        <div>
          {result ? (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200 p-8 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Tax Estimation Result</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Document</p>
                  <p className="font-semibold text-gray-900">
                    {result.documentType}: {result.documentNumber}
                  </p>
                </div>

                <div className="border-t border-green-200 pt-4">
                  <p className="text-sm text-gray-600 mb-1">Phone Price</p>
                  <p className="text-lg font-semibold text-gray-900">
                    Rs. {result.phonePrice.toLocaleString('en-PK')}
                  </p>
                </div>

                <div className="bg-white bg-opacity-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customs Duty (20%)</span>
                    <span className="font-semibold text-gray-900">
                      Rs. {result.customsDuty.toLocaleString('en-PK')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">PTA Tax (8%)</span>
                    <span className="font-semibold text-gray-900">
                      Rs. {result.ptaTax.toLocaleString('en-PK')}
                    </span>
                  </div>
                  <div className="border-t border-green-200 pt-3 flex justify-between">
                    <span className="font-semibold text-gray-900">Total Tax</span>
                    <span className="font-bold text-lg text-green-600">
                      Rs. {result.totalTax.toLocaleString('en-PK')}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Cost (Phone + Tax)</p>
                  <p className="text-2xl font-bold text-green-600">
                    Rs. {result.totalWithTax.toLocaleString('en-PK')}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setResult(null)}
              >
                Calculate Again
              </Button>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-8 sticky top-24 text-center">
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
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-gray-600 font-medium">
                Enter your details to calculate PTA tax
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
