export default function CompanyCard({ company }) {
  const { name, industry, headquarters, revenue_usd, employees, contacts } =
    company;

  return (
    <div className="group relative border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 bg-white overflow-hidden hover:border-indigo-300">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative z-10">
        <div className="mb-4 pb-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors duration-200">
            {name}
          </h2>
          <span className="inline-block px-3 py-1 text-xs font-medium text-indigo-700 bg-indigo-50 rounded-full border border-indigo-200">
            {industry}
          </span>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-blue-100 rounded-lg">
              <span className="text-lg">📍</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">
                {headquarters.city}, {headquarters.country}
              </p>
              <p className="text-xs text-gray-500">Headquarters</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-green-100 rounded-lg">
              <span className="text-lg">👥</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">
                {employees} employees
              </p>
              <p className="text-xs text-gray-500">Team Size</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-emerald-100 rounded-lg">
              <span className="text-lg">💰</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">
                ${revenue_usd.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Annual Revenue</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
            <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-white rounded-lg shadow-sm">
              <span className="text-lg">📞</span>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Contact
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {contacts.phone}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
