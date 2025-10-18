import { useCompanies } from "../context/CompanyContext";

export default function FilterBar() {
  const { search, setSearch, filter, setFilter, companies } = useCompanies();

  const uniqueLocations = [
    ...new Set(
      companies.map((c) => `${c.headquarters.city}, ${c.headquarters.country}`)
    ),
  ];
  const uniqueIndustries = [...new Set(companies.map((c) => c.industry))];

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="relative flex-1 min-w-64">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-gray-400 text-lg">🔍</span>
        </div>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 text-sm font-medium text-gray-700 placeholder-gray-400 bg-white shadow-sm hover:border-gray-300"
        />
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-gray-400 text-base">📍</span>
        </div>
        <select
          value={filter.location}
          onChange={(e) => setFilter({ ...filter, location: e.target.value })}
          className="appearance-none pl-12 pr-10 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200 text-sm font-medium text-gray-700 bg-white shadow-sm hover:border-gray-300 cursor-pointer min-w-48"
        >
          <option value="">All Locations</option>
          {uniqueLocations.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-gray-400 text-base">🏢</span>
        </div>
        <select
          value={filter.industry}
          onChange={(e) => setFilter({ ...filter, industry: e.target.value })}
          className="appearance-none pl-12 pr-10 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all duration-200 text-sm font-medium text-gray-700 bg-white shadow-sm hover:border-gray-300 cursor-pointer min-w-48"
        >
          <option value="">All Industries</option>
          {uniqueIndustries.map((ind) => (
            <option key={ind}>{ind}</option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
