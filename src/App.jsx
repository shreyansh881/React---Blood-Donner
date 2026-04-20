import { useEffect, useState } from "react";
import DonorCard from "./components/DonorCard";
import Filter from "./components/Filter";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [searchCity, setSearchCity] = useState("");
  const [requests, setRequests] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved requests
  useEffect(() => {
    const saved = localStorage.getItem("requests");
    if (saved) setRequests(JSON.parse(saved));
  }, []);

  // Save requests
  useEffect(() => {
    if (Object.keys(requests).length > 0) localStorage.setItem("requests", JSON.stringify(requests));
  }, [requests]);

  // Fetch API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        const bloodGroups = ["A+", "B+", "O-", "AB+", "A-", "O+", "B-", "AB-"];

        const mapped = data.map((user) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          bloodGroup:
            bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          available: Math.random() > 0.4,
        }));

        setDonors(mapped);
        setFilteredDonors(mapped);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load donors");
        setLoading(false);
      });
  }, []);

  // Filtering + Search + Sort
  useEffect(() => {
    let result = [...donors];

    if (selectedGroup !== "All") {
      result = result.filter((d) => d.bloodGroup === selectedGroup);
    }

    if (searchCity) {
      result = result.filter((d) =>
        d.city.toLowerCase().includes(searchCity.toLowerCase())
      );
    }

    // Sort available first
    result.sort((a, b) => b.available - a.available);

    setFilteredDonors(result);
  }, [selectedGroup, searchCity, donors]);

  const availableCount = filteredDonors.filter((d) => d.available).length;

  // UI States
  if (loading) return <h2 className="center">Loading...</h2>;
  if (error) return <h2 className="center error">{error}</h2>;

  return (
    <div className="container">
      <h1>🩸 Blood Donor Finder</h1>

      <div className="controls">
        <Filter
          selectedGroup={selectedGroup}
          setSelectedGroup={setSelectedGroup}
        />
        <SearchBar setSearchCity={setSearchCity} />
      </div>

      <h2>Available Donors: {availableCount}</h2>

      {filteredDonors.length === 0 ? (
        <h3 className="center">No donors found 😢</h3>
      ) : (
        <div className="grid">
          {filteredDonors.map((donor) => (
            <DonorCard
              key={donor.id}
              donor={donor}
              requests={requests}
              setRequests={setRequests}
            />
          ))}
        </div>
      )}
    </div>
  );
}