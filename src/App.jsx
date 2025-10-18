import { CompanyProvider } from "./context/CompanyContext";
import CompanyList from "./components/CompanyList";

export default function App() {
  return (
    <CompanyProvider>
      <div className="min-h-screen bg-gray-50">
        <CompanyList />
      </div>
    </CompanyProvider>
  );
}
