interface SpecTableProps {
  specs: {
    [key: string]: string;
  };
}

export default function SpecTable({ specs }: SpecTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table className="w-full">
        <tbody>
          {Object.entries(specs).map(([key, value], index) => (
            <tr
              key={key}
              className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
            >
              <td className="px-6 py-4 text-sm font-semibold text-gray-900 w-1/3">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
