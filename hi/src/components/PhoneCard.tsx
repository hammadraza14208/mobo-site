import Link from 'next/link';
/* eslint-disable @next/next/no-img-element */

interface PhoneCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  specs?: {
    ram?: string;
    storage?: string;
    camera?: string;
  };
}

export default function PhoneCard({
  id,
  name,
  price,
  image,
  specs,
}: PhoneCardProps) {
  return (
    <Link href={`/phone/${id}`}>
      <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg hover:border-gray-300 transition overflow-hidden cursor-pointer">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2">
            {name}
          </h3>

          {/* Price */}
          <div className="mb-3">
            <p className="text-lg font-bold text-blue-600">
              Rs. {price.toLocaleString('en-PK')}
            </p>
          </div>

          {/* Specs */}
          {specs && (
            <div className="space-y-1 text-xs text-gray-600 mb-3">
              {specs.ram && <p>RAM: {specs.ram}</p>}
              {specs.storage && <p>Storage: {specs.storage}</p>}
              {specs.camera && <p>Camera: {specs.camera}</p>}
            </div>
          )}

          {/* CTA */}
          <button className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}
