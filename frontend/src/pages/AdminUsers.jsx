import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { apiFetch, logAction } from '../utils/api';
import './AdminUsers.css';

export const AdminUsers = () => {
    const { getAllUsersWithRoles, assignRole, revokeRole, ROLES, fetchUsers } = useAdmin();
    const { user } = useAuth();
    const [newUserEmail, setNewUserEmail] = useState('');
    const [newUserName, setNewUserName] = useState('');
    const [newUserPassword, setNewUserPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState(ROLES.USER);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [loading, setLoading] = useState(false);

    const usersList = getAllUsersWithRoles();

    const showMsg = (msg, type = 'success') => {
        setMessage(msg);
        setMessageType(type);
        setTimeout(() => setMessage(''), 4000);
    };

    const handleAssignRole = async (e) => {
        e.preventDefault();
        if (!newUserEmail) { showMsg('Please enter an email', 'error'); return; }
        setLoading(true);
        try {
            // Try to assign role to existing user, or create them if new
            const existingUser = usersList.find(u => u.email === newUserEmail);
            if (!existingUser && newUserName && newUserPassword) {
                // Create new user first
                await apiFetch('/api/users/register', {
                    method: 'POST',
                    body: JSON.stringify({ name: newUserName, email: newUserEmail, password: newUserPassword, role: selectedRole }),
                });
                await fetchUsers();
                logAction('CREATE_USER', { name: newUserName, email: newUserEmail, role: selectedRole }, user?.email);
                showMsg(`Created new user ${newUserEmail} with role ${selectedRole}`);
            } else {
                await assignRole(newUserEmail, selectedRole, user?.email);
                showMsg(`Role ${selectedRole} assigned to ${newUserEmail}`);
            }
            setNewUserEmail('');
            setNewUserName('');
            setNewUserPassword('');
            setSelectedRole(ROLES.USER);
        } catch (error) {
            showMsg('Error: ' + error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleRevokeRole = async (email) => {
        if (email === user?.email) { showMsg('Cannot revoke your own role', 'error'); return; }
        if (!window.confirm(`Revoke admin access from ${email}?`)) return;
        setLoading(true);
        try {
            await revokeRole(email, user?.email);
            showMsg(`Admin access revoked for ${email}`);
        } catch (error) {
            showMsg('Error: ' + error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateRole = async (email, newRole) => {
        if (email === user?.email) { showMsg('Cannot change your own role', 'error'); return; }
        setLoading(true);
        try {
            await assignRole(email, newRole, user?.email);
            showMsg(`Role updated for ${email} → ${newRole}`);
        } catch (error) {
            showMsg('Error: ' + error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (email) => {
        if (email === user?.email) { showMsg('Cannot delete your own account', 'error'); return; }
        if (!window.confirm(`Permanently delete user ${email}?`)) return;
        setLoading(true);
        try {
            await apiFetch(`/api/users/${encodeURIComponent(email)}`, { method: 'DELETE' });
            await fetchUsers();
            logAction('DELETE_USER', { email }, user?.email);
            showMsg(`User ${email} deleted`);
        } catch (error) {
            showMsg('Error: ' + error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const getRoleColor = (role) => ({
        [ROLES.SUPER_ADMIN]: '#dc2626',
        [ROLES.ADMIN]: '#2563eb',
        [ROLES.OPERATOR]: '#7c3aed',
        [ROLES.USER]: '#6b7280',
    }[role] || '#6b7280');

    const getRoleDescription = (role) => ({
        [ROLES.SUPER_ADMIN]: 'Full system access, can manage admins',
        [ROLES.ADMIN]: 'Admin access to logs and user management',
        [ROLES.OPERATOR]: 'Operator permissions for trips and bookings',
        [ROLES.USER]: 'Regular user access',
    }[role]);

    return (
        <div className="admin-users-page">
            <div className="admin-header">
                <h1>User Role Management</h1>
                <p className="admin-subtitle">Assign and manage user roles and permissions ({usersList.length} users in Atlas)</p>
            </div>

            {message && (
                <div className={`alert alert-${messageType}`}>
                    {message}
                    <button className="alert-close" onClick={() => setMessage('')}>×</button>
                </div>
            )}

            {/* Assign / Create User Form */}
            <div className="form-section">
                <h2>Assign Role / Create User</h2>
                <form onSubmit={handleAssignRole} className="assign-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input id="email" type="email" value={newUserEmail}
                            onChange={(e) => setNewUserEmail(e.target.value)}
                            placeholder="user@example.com" className="form-input" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="name">Name (only for new users)</label>
                        <input id="name" type="text" value={newUserName}
                            onChange={(e) => setNewUserName(e.target.value)}
                            placeholder="Full Name" className="form-input" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password (only for new users)</label>
                        <input id="password" type="password" value={newUserPassword}
                            onChange={(e) => setNewUserPassword(e.target.value)}
                            placeholder="••••••••" className="form-input" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="role">Role</label>
                        <select id="role" value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)} className="form-select">
                            {Object.values(ROLES).map(role => (
                                <option key={role} value={role}>{role.toUpperCase()}</option>
                            ))}
                        </select>
                        <small className="role-description">{getRoleDescription(selectedRole)}</small>
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : 'Assign Role'}
                    </button>
                </form>
            </div>

            {/* Users list from Atlas */}
            <div className="users-section">
                <h2>Atlas Users ({usersList.length})</h2>
                {usersList.length === 0 ? (
                    <div className="empty-state"><p>No users found in Atlas</p></div>
                ) : (
                    <div className="users-grid">
                        {usersList.map(({ email, name, role }) => (
                            <div key={email} className="user-card">
                                <div className="user-info">
                                    <div className="user-email">{name && <strong>{name} — </strong>}{email}</div>
                                    <span className="role-badge" style={{ backgroundColor: getRoleColor(role) }}>
                                        {role.toUpperCase()}
                                    </span>
                                </div>
                                <div className="role-description-box">{getRoleDescription(role)}</div>
                                <div className="user-actions">
                                    {email !== user?.email ? (
                                        <>
                                            <select value={role}
                                                onChange={(e) => handleUpdateRole(email, e.target.value)}
                                                className="role-select" disabled={loading}>
                                                {Object.values(ROLES).map(r => (
                                                    <option key={r} value={r}>Change to {r.toUpperCase()}</option>
                                                ))}
                                            </select>
                                            <button className="btn-danger" onClick={() => handleRevokeRole(email)} disabled={loading}>
                                                Revoke
                                            </button>
                                            <button className="btn-danger" onClick={() => handleDeleteUser(email)} disabled={loading}
                                                style={{ marginLeft: 4 }}>
                                                Delete
                                            </button>
                                        </>
                                    ) : (
                                        <div className="current-user-badge">(Your Account)</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Role Guide */}
            <div className="role-guide">
                <h2>Role Permissions Guide</h2>
                <div className="guide-grid">
                    {Object.values(ROLES).map(role => (
                        <div key={role} className="guide-card">
                            <h3 style={{ color: getRoleColor(role) }}>{role.toUpperCase()}</h3>
                            <ul className="permissions-list">
                                {role === ROLES.SUPER_ADMIN && (<><li>✓ View all admin logs</li><li>✓ Assign/revoke roles</li><li>✓ Manage users</li><li>✓ Clear logs</li><li>✓ Export data</li></>)}
                                {role === ROLES.ADMIN && (<><li>✓ View admin logs</li><li>✓ Manage bookings</li><li>✓ Export logs</li><li>✗ Cannot assign super admin</li></>)}
                                {role === ROLES.OPERATOR && (<><li>✓ Manage trips</li><li>✓ Manage bookings</li><li>✓ View passengers</li><li>✗ Cannot access admin logs</li></>)}
                                {role === ROLES.USER && (<><li>✓ Book trips</li><li>✓ View bookings</li><li>✓ Search trips</li><li>✗ No admin access</li></>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
