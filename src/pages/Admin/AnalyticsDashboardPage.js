import React, { useEffect, useState } from 'react';
import api from '../../api';

const AnalyticsDashboardPage = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/analytics/summary');
        setSummary(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const handleExport = async () => {
    try {
      const res = await api.get('/admin/analytics/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'attendance-analytics.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="section">
      <h1>Attendance Analytics</h1>
      {!summary && <p>Loading analytics…</p>}
      {summary && (
        <>
          <div className="grid-3">
            <div className="card stat-card">
              <h2>Total Students</h2>
              <p>{summary.total_students}</p>
            </div>
            <div className="card stat-card">
              <h2>Average Attendance</h2>
              <p>{summary.average_attendance.toFixed(1)}%</p>
            </div>
            <div className="card stat-card">
              <h2>Open Appeals</h2>
              <p>{summary.open_appeals}</p>
            </div>
          </div>
          <h2>Attendance by Module</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Attendance %</th>
                <th>Total Sessions</th>
              </tr>
            </thead>
            <tbody>
              {summary.module_breakdown.map((m) => (
                <tr key={m.module_code}>
                  <td>{m.module_code}</td>
                  <td>{m.attendance_rate.toFixed(1)}%</td>
                  <td>{m.total_sessions}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn-primary" onClick={handleExport}>
            Export CSV
          </button>
        </>
      )}
    </main>
  );
};

export default AnalyticsDashboardPage;
