export default function Filter({ selectedGroup, setSelectedGroup }) {
    const groups = ["All", "A+", "B+", "O-", "AB+", "A-", "O+", "B-", "AB-"];
  
    return (
      <select
        value={selectedGroup}
        onChange={(e) => setSelectedGroup(e.target.value)}
      >
        {groups.map((g) => (
          <option key={g} value={g} style={{color: 'black'}}>
            {g}
          </option>
        ))}
      </select>
    );
  }