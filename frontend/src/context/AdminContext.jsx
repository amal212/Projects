import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../utils/api';

const AdminContext = createContext(null);

export const ROLES = {
    USER: 'user',
    ADMIN: 'admin',
    SUPER_ADMIN: 'super_admin',
    OPERATOR: 'operator',
};

export const AdminProvider = ({ children }) => {
    const [adminLogs, setAdminLogs] = useState([]);
    const [users, setUsers] = useState([]);   // all users from Atlas

    // Load admin logs from Atlas on mount
    const fetchLogs = useCallback(async () => {
        try {
            const data = await apiFetch('/api/admin-logs');
            setAdminLogs(data);
        } catch (err) {
            console.error('Failed to load admin logs:', err.message);
        }
    }, []);

    // Load all users from Atlas
    const fetchUsers = useCallback(async () => {
        try {
            const data = await apiFetch('/api/users');
            setUsers(data);
        } catch (err) {
            console.error('Failed to load users:', err.message);
        }
    }, []);

    useEffect(() => {
        fetchLogs();
        fetchUsers();
    }, [fetchLogs, fetchUsers]);

    /**
     * logAdminAction(action, details, userId)
     * Saves the log entry to Atlas.
     */
    const logAdminAction = async (action, details = {}, userId = 'System') => {
        try {
            const log = await apiFetch('/api/admin-logs', {
                method: 'POST',
                body: JSON.stringify({ action, details, userId }),
            });
            setAdminLogs(prev => [log, ...prev]);
        } catch (err) {
            console.error('Failed to write admin log:', err.message);
        }
    };

    /**
     * clearLogs() — removes all logs from Atlas
     */
    const clearLogs = async (adminEmail) => {
        try {
            await apiFetch('/api/admin-logs/all', { method: 'DELETE' });
            setAdminLogs([]);
            await logAdminAction('CLEAR_LOGS', {}, adminEmail);
        } catch (err) {
            console.error('Failed to clear logs:', err.message);
        }
    };

    /**
     * assignRole(email, role, assignedBy)
     */
    const assignRole = async (email, role, assignedBy) => {
        try {
            await apiFetch(`/api/users/${encodeURIComponent(email)}/role`, {
                method: 'PATCH',
                body: JSON.stringify({ role }),
            });
            setUsers(prev => prev.map(u => u.email === email ? { ...u, role } : u));
            await logAdminAction('ASSIGN_ROLE', { targetUser: email, role }, assignedBy);
        } catch (err) {
            console.error('Failed to assign role:', err.message);
            throw err;
        }
    };

    /**
     * revokeRole(email, revokedBy) — sets role back to 'user'
     */
    const revokeRole = async (email, revokedBy) => {
        try {
            await apiFetch(`/api/users/${encodeURIComponent(email)}/role`, {
                method: 'PATCH',
                body: JSON.stringify({ role: ROLES.USER }),
            });
            setUsers(prev => prev.map(u => u.email === email ? { ...u, role: ROLES.USER } : u));
            await logAdminAction('REVOKE_ROLE', { targetUser: email }, revokedBy);
        } catch (err) {
            console.error('Failed to revoke role:', err.message);
            throw err;
        }
    };

    /**
     * getAllUsersWithRoles() — returns array of { email, name, role }
     */
    const getAllUsersWithRoles = () => users.map(u => ({
        email: u.email,
        name: u.name,
        role: u.role,
    }));

    return (
        <AdminContext.Provider value={{
            adminLogs,
            users,
            ROLES,
            logAdminAction,
            clearLogs,
            assignRole,
            revokeRole,
            getAllUsersWithRoles,
            fetchLogs,
            fetchUsers,
        }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => useContext(AdminContext);
