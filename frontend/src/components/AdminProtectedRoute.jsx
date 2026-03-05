import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * AdminProtectedRoute
 * Protects admin pages — only users with role admin/super_admin/operator may enter.
 * Uses user.role from AuthContext (stored in Atlas on login/register).
 */
export const AdminProtectedRoute = ({ children }) => {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) return null; // wait for session restore

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    const adminRoles = ['admin', 'super_admin', 'operator'];
    if (!adminRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

