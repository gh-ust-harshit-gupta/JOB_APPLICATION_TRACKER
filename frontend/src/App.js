import { useEffect, useState } from "react";
import {
  getApplications,
  createApplication,
  updateStatus,
  deleteApplication,
} from "./api";
import "./styles.css";

const PAGE_SIZE = 5;

export default function App() {
  const [apps, setApps] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    candidate_name: "",
    company: "",
    role: "",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getApplications();
    setApps(res.data);
    setFiltered(res.data);
  };

  // ADD APPLICATION
  const handleAdd = async () => {
    if (!form.candidate_name || !form.company || !form.role) return;
    await createApplication(form);
    setForm({ candidate_name: "", company: "", role: "" });
    loadData();
  };

  // SEARCH + FILTER
  useEffect(() => {
    let data = apps.filter((a) =>
      `${a.candidate_name} ${a.company} ${a.role}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (statusFilter) {
      data = data.filter((a) => a.status === statusFilter);
    }

    setFiltered(data);
    setPage(1);
  }, [search, statusFilter, apps]);

  const start = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      {/* ADD FORM */}
      <div className="form-row">
        <input
          placeholder="Candidate Name"
          value={form.candidate_name}
          onChange={(e) =>
            setForm({ ...form, candidate_name: e.target.value })
          }
        />
        <input
          placeholder="Company"
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />
        <input
          placeholder="Role"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        />
        <button onClick={handleAdd}>Add Application</button>
      </div>

      {/* SEARCH */}
      <div className="filter-row">
        <input
          placeholder="Search by name, company, or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((a) => (
            <tr key={a.id}>
              <td>{a.candidate_name}</td>
              <td>{a.company}</td>
              <td>{a.role}</td>
              <td>
                <select
                  value={a.status}
                  onChange={(e) =>
                    updateStatus(a.id, e.target.value).then(loadData)
                  }
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Rejected</option>
                </select>
              </td>
              <td>
                <button
                  className="delete"
                  onClick={() =>
                    deleteApplication(a.id).then(loadData)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
