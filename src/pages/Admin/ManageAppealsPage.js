import React, { useEffect, useState } from 'react';
import api from '../../api';

const ManageAppealsPage = () => {
  const [appeals, setAppeals] = useState([]);

  const loadAppeals = async () => {
    try {
      const res = await api.get('/admin/appeals');
      setAppeals(res.data.appeals || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAppeals();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/appeals/${id}`, { status });
      loadAppeals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="section">
      <h1>Manage Attendance Appeals</h1>
      {appeals.length === 0 && <p>No appeals at the moment.</p>}
      {appeals.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Module</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appeals.map((a) => (
              <tr key={a.id}>
                <td>{a.student_id}</td>
                <td>{a.module_code}</td>
                <td>{a.reason}</td>
                <td>{a.status}</td>
                <td>{new Date(a.created_at).toLocaleString()}</td>
                <td>
                  <button
                    onClick={() => updateStatus(a.id, 'approved')}
                    className="btn-primary small"
                    disabled={a.status === 'approved'}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(a.id, 'rejected')}
                    className="btn-danger small"
                    disabled={a.status === 'rejected'}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
};

export default ManageAppealsPage;
