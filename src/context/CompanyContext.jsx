import { createContext, useContext, useEffect, useState } from "react";

const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ location: "", industry: "" });

  useEffect(() => {
    fetch("/mockData.json")
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch((err) => console.error("Error loading data:", err));
  }, []);

  const filteredCompanies = companies.filter((c) => {
    const nameMatch = c.name.toLowerCase().includes(search.toLowerCase());
    const locationMatch =
      !filter.location ||
      `${c.headquarters.city}, ${c.headquarters.country}` === filter.location;
    const industryMatch =
      !filter.industry || c.industry === filter.industry;
    return nameMatch && locationMatch && industryMatch;
  });

  return (
    <CompanyContext.Provider
      value={{ companies, filteredCompanies, search, setSearch, filter, setFilter }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompanies = () => useContext(CompanyContext);
