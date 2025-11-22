import React, { useEffect, useState } from 'react';
import api from '../../api';

const emptyAnnouncement = { title: '', body: '' };

const ManageAnnouncementsPage = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState(emptyAnnouncement);
  const [editingId, setEditingId] = useState(null);

  const loadAnnouncements = async () => {
    try {
      const res = await api.get('/admin/announcements');
      setAnnouncements(res.data.announcements || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/admin/announcements/${editingId}`, form);
      } else {
        await api.post('/admin/announcements', form);
      }
      setForm(emptyAnnouncement);
      setEditingId(null);
      loadAnnouncements();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (a) => {
    setEditingId(a.id);
    setForm({ title: a.title, body: a.body });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      await api.delete(`/admin/announcements/${id}`);
      loadAnnouncements();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="section">
      <h1>Manage Announcements</h1>
      <div className="layout-two">
        <section>
          <h2>{editingId ? 'Edit Announcement' : 'Create Announcement'}</h2>
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} required />
            </label>
            <label>
              Body
              <textarea
                name="body"
                rows="4"
                value={form.body}
                onChange={handleChange}
                required
              />
            </label>
            <button className="btn-primary" type="submit">
              {editingId ? 'Save Changes' : 'Post Announcement'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyAnnouncement);
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>
        <section>
          <h2>Existing Announcements</h2>
          {announcements.length === 0 && <p>No announcements yet.</p>}
          {announcements.length > 0 && (
            <ul className="list">
              {announcements.map((a) => (
                <li key={a.id} className="card announcement-card">
                  <h3>{a.title}</h3>
                  <p className="meta">
                    Published on {new Date(a.created_at).toLocaleString()}
                  </p>
                  <p>{a.body}</p>
                  <div className="row-actions">
                    <button onClick={() => handleEdit(a)} className="btn-ghost small">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(a.id)} className="btn-danger small">
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default ManageAnnouncementsPage;
