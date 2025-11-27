import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import UserDashboard from './pages/UserDashboard';
import ProfessionalDashboard from './pages/ProfessionalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Unauthorized from './pages/Unauthorized';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Protected routes */}
            <Route path="/" element={<Layout />}>
              <Route 
                index 
                element={
                  <ProtectedRoute allowedRoles={['customer']}>
                    <Home />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="services" 
                element={
                  <ProtectedRoute allowedRoles={['customer']}>
                    <Services />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="user-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['customer']}>
                    <UserDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="professional-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['professional']}>
                    <ProfessionalDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Route>
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;


