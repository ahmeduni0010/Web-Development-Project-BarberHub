import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import OwnerDashboard from './pages/OwnerDashboard';

const ProtectedRoute = ({ children, allowedRole }) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && role !== allowedRole) {
        return <Navigate to={role === 'owner' ? '/owner-dashboard' : '/customer-dashboard'} replace />;
    }

    return children;
};

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    <Route 
                        path="/customer-dashboard" 
                        element={
                            <ProtectedRoute allowedRole="customer">
                                <CustomerDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/owner-dashboard" 
                        element={
                            <ProtectedRoute allowedRole="owner">
                                <OwnerDashboard />
                            </ProtectedRoute>
                        } 
                    />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;