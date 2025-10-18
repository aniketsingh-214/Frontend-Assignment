export const fetchCompanies = async () => {
  try {
    const res = await fetch("/mockData.json");
    if (!res.ok) throw new Error("Failed to fetch data");
    return await res.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};
