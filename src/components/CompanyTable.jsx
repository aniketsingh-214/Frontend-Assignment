export default function CompanyTable({ companies }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Industry
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Founded
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Location
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Employees
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Revenue (USD)
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">
              Contact
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {companies.map((c) => (
            <tr
              key={c.id}
              className="hover:bg-blue-50 transition-colors duration-150 group"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-150">
                  {c.name}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                  {c.industry}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                {c.founded}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <span>📍</span>
                  <span>{`${c.headquarters.city}, ${c.headquarters.country}`}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                {c.employees}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                ${c.revenue_usd.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <span>📞</span>
                  <span>{c.contacts.phone}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
