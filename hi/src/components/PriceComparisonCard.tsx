interface PriceComparisonCardProps {
  storeName: string;
  price: number;
  isBestDeal?: boolean;
}

export default function PriceComparisonCard({
  storeName,
  price,
  isBestDeal = false,
}: PriceComparisonCardProps) {
  return (
    <div className={`p-4 rounded-lg border ${isBestDeal ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'}`}>
      {isBestDeal && (
        <div className="mb-2 inline-block bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
          Best Deal
        </div>
      )}
      <p className="text-sm text-gray-600 mb-1">{storeName}</p>
      <p className={`text-2xl font-bold ${isBestDeal ? 'text-green-600' : 'text-blue-600'}`}>
        Rs. {price.toLocaleString('en-PK')}
      </p>
      <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
        Check Price
      </button>
    </div>
  );
}
