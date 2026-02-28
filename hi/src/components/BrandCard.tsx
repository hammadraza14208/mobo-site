import Link from 'next/link';
/* eslint-disable @next/next/no-img-element */

interface BrandCardProps {
  id: string;
  name: string;
  logo: string;
}

export default function BrandCard({ id, name, logo }: BrandCardProps) {
  return (
    <Link href={`/brand/${id}`}>
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition cursor-pointer flex flex-col items-center justify-center min-h-[140px]">
        <div className="w-16 h-16 mb-3 rounded-lg bg-gray-100 flex items-center justify-center">
          <img
            src={logo}
            alt={name}
            className="w-12 h-12 object-contain"
          />
        </div>
        <h3 className="font-semibold text-gray-900 text-center text-sm">
          {name}
        </h3>
      </div>
    </Link>
  );
}
