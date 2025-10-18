import { useCompanies } from "../context/CompanyContext";
import FilterBar from "../components/FilterBar";
import CompanyCard from "../components/CompanyCard";
import Loader from "../components/Loader";

export default function Home() {
  const { filtered, loading } = useCompanies();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-block mb-4">
            <span className="text-5xl">🏢</span>
          </div>
          <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Companies Directory
          </h1>
          <p className="text-gray-600 text-lg font-medium max-w-2xl mx-auto">
            Discover and explore leading companies from around the world
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
          <FilterBar />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
