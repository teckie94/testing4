import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/Guest/HomePage';
import AdminLoginPage from './pages/Admin/AdminLoginPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';
import ManageAccountsPage from './pages/Admin/ManageAccountsPage';
import ManageRolesPage from './pages/Admin/ManageRolesPage';
import ManageAnnouncementsPage from './pages/Admin/ManageAnnouncementsPage';
import AnalyticsDashboardPage from './pages/Admin/AnalyticsDashboardPage';
import ManageAppealsPage from './pages/Admin/ManageAppealsPage';
import { useAuthContext } from './context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, isAdmin } = useAuthContext();
  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/accounts"
          element={
            <AdminRoute>
              <ManageAccountsPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/roles"
          element={
            <AdminRoute>
              <ManageRolesPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/announcements"
          element={
            <AdminRoute>
              <ManageAnnouncementsPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <AdminRoute>
              <AnalyticsDashboardPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/appeals"
          element={
            <AdminRoute>
              <ManageAppealsPage />
            </AdminRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
