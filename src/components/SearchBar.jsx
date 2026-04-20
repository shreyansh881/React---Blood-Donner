export default function SearchBar({ setSearchCity }) {
    return (
      <input
        type="text"
        placeholder="Search by city..."
        onChange={(e) => setSearchCity(e.target.value)}
      />
    );
  }