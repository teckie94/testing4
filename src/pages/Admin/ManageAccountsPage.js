import React, { useEffect, useState } from 'react';
import api from '../../api';

const emptyForm = { email: '', role: 'student', is_active: true };

const ManageAccountsPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/accounts');
      setAccounts(res.data.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus(null);
    try {
      await api.post('/admin/accounts', form);
      setStatus('Account created.');
      setForm(emptyForm);
      loadAccounts();
    } catch (err) {
      console.error(err);
      setStatus('Failed to create account.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this account?')) return;
    try {
      await api.delete(`/admin/accounts/${id}`);
      loadAccounts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleActive = async (user) => {
    try {
      await api.put(`/admin/accounts/${user.id}`, { is_active: !user.is_active });
      loadAccounts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="section">
      <h1>Manage Accounts</h1>
      <div className="layout-two">
        <section>
          <h2>Create New Account</h2>
          <form className="form" onSubmit={handleCreate}>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Role
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="admin">Administrator</option>
              </select>
            </label>
            <label className="inline">
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
              />
              Active
            </label>
            <button type="submit" className="btn-primary">Create Account</button>
            {status && <p className="status">{status}</p>}
          </form>
        </section>

        <section>
          <h2>Existing Accounts</h2>
          {loading && <p>Loading accounts…</p>}
          {!loading && accounts.length === 0 && <p>No accounts found.</p>}
          {!loading && accounts.length > 0 && (
            <table className="table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((u) => (
                  <tr key={u.id}>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>{u.is_active ? 'Active' : 'Disabled'}</td>
                    <td>{new Date(u.created_at).toLocaleString()}</td>
                    <td>
                      <button onClick={() => handleToggleActive(u)} className="btn-ghost small">
                        {u.is_active ? 'Disable' : 'Activate'}
                      </button>
                      <button onClick={() => handleDelete(u.id)} className="btn-danger small">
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

export default ManageAccountsPage;
