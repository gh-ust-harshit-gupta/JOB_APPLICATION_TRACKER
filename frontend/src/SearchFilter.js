import { useState } from "react";

function SearchFilter({ data, setFilteredData, setCurrentPage }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");

  const handleFilter = () => {
    let result = data.filter((app) =>
      `${app.candidate_name} ${app.company} ${app.role}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    if (status) {
      result = result.filter((app) => app.status === status);
    }

    setFilteredData(result);
    setCurrentPage(1);
  };

  return (
    <div className="filter">
      <input
        placeholder="Search by name, company, role"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
      </select>

      <button onClick={handleFilter}>Search</button>
    </div>
  );
}

export default SearchFilter;
