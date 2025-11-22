import React, { useEffect, useState } from 'react';
import api from '../../api';

const ManageRolesPage = () => {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [status, setStatus] = useState(null);

  const loadRoles = async () => {
    try {
      const res = await api.get('/admin/roles');
      setRoles(res.data.roles || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus(null);
    try {
      await api.post('/admin/roles', form);
      setForm({ name: '', description: '' });
      setStatus('Role created.');
      loadRoles();
    } catch (err) {
      console.error(err);
      setStatus('Failed to create role.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this role?')) return;
    try {
      await api.delete(`/admin/roles/${id}`);
      loadRoles();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="section">
      <h1>Manage Roles</h1>
      <div className="layout-two">
        <section>
          <h2>Create New Role</h2>
          <form className="form" onSubmit={handleCreate}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Description
              <textarea
                name="description"
                rows="3"
                value={form.description}
                onChange={handleChange}
              />
            </label>
            <button className="btn-primary" type="submit">
              Create Role
            </button>
            {status && <p className="status">{status}</p>}
          </form>
        </section>
        <section>
          <h2>Existing Roles</h2>
          {roles.length === 0 && <p>No roles found.</p>}
          {roles.length > 0 && (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td>{r.description}</td>
                    <td>
                      <button onClick={() => handleDelete(r.id)} className="btn-danger small">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </main>
  );
};

export default ManageRolesPage;
