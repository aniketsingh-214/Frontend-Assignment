import { useState } from "react";
import { useCompanies } from "../context/CompanyContext";
import CompanyCard from "./CompanyCard";
import CompanyTable from "./CompanyTable";
import FilterBar from "./FilterBar";

export default function CompanyList() {
  const { filteredCompanies } = useCompanies();
  const [view, setView] = useState("card");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Company Directory
              </h1>
              <p className="text-sm text-gray-500 font-medium">
                Explore and discover companies worldwide
              </p>
            </div>
            <button
              onClick={() => setView(view === "card" ? "table" : "card")}
              className="group relative flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span className="text-lg">{view === "card" ? "📋" : "🎴"}</span>
              <span className="text-sm">
                {view === "card"
                  ? "Switch to Table View"
                  : "Switch to Card View"}
              </span>
            </button>
          </div>

          <FilterBar />
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <p className="text-xl font-semibold text-gray-800 mb-2">
              No companies found
            </p>
            <p className="text-sm text-gray-500">
              Try adjusting your filters or search criteria
            </p>
          </div>
        ) : view === "card" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((c) => (
              <CompanyCard key={c.id} company={c} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <CompanyTable companies={filteredCompanies} />
          </div>
        )}
      </div>
    </div>
  );
}
