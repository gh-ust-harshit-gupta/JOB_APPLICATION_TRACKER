import { updateStatus, deleteApplication } from "../api";

function ApplicationTable({ applications, refreshData }) {
  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    refreshData();
  };

  const handleDelete = async (id) => {
    await deleteApplication(id);
    refreshData();
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Candidate</th>
          <th>Company</th>
          <th>Role</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {applications.map((app) => (
          <tr key={app.id}>
            <td>{app.id}</td>
            <td>{app.candidate_name}</td>
            <td>{app.company}</td>
            <td>{app.role}</td>
            <td>
              <select
                value={app.status}
                onChange={(e) =>
                  handleStatusChange(app.id, e.target.value)
                }
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
              </select>
            </td>
            <td>
              <button onClick={() => handleDelete(app.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ApplicationTable;
