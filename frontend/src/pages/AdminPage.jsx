import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { adminLogService } from '../utils/adminLogService';
import './AdminPage.css';

/* ── Shared admin sub-navigation ───────────────────────────────────── */
const AdminNav = ({ current }) => {
    const items = [
        { label: '📊 Dashboard & Logs', path: '/admin' },
        { label: '👥 Manage Users', path: '/admin/users' },
        { label: '🚌 Transport', path: '/admin/transport' },
    ];
    return (
        <div className="admin-subnav">
            {items.map(({ label, path }) => (
                <Link
                    key={path}
                    to={path}
                    className={`admin-subnav-btn${current === path ? ' active' : ''}`}
                >
                    {label}
                </Link>
            ))}
        </div>
    );
};

/* ── Colour map for action badges ───────────────────────────────────── */
const ACTION_COLORS = {
    LOGIN: '#3b82f6',
    LOGOUT: '#6b7280',
    REGISTER: '#0ea5e9',
    ASSIGN_ROLE: '#10b981',
    REVOKE_ROLE: '#ef4444',
    CREATE_BOOKING: '#8b5cf6',
    CANCEL_BOOKING: '#f59e0b',
    ADD_STATION: '#14b8a6',
    STOP_STATION: '#fb923c',
    DELETE_STATION: '#f43f5e',
    ADD_TRIP: '#a855f7',
    ADD_BUS_TRIP: '#a855f7',
    EDIT_BUS_TIMING: '#6366f1',
    DELETE_TRIP: '#ec4899',
    DELETE_BUS_TRIP: '#ec4899',
    CREATE_USER: '#22c55e',
    ADD_USER: '#22c55e',
    DELETE_USER: '#dc2626',
    UPDATE_USER: '#0284c7',
    CLEAR_LOGS: '#dc2626',
    EXPORT_LOGS: '#0891b2',
    OTHER: '#94a3b8',
};
const getActionColor = (action) => ACTION_COLORS[action] || '#6b7280';

/* ═══════════════════════════════════════════════════════════════════ */
export const AdminPage = () => {
    const { adminLogs, logAdminAction, clearLogs, fetchLogs } = useAdmin();
    const { user } = useAuth();
    const location = useLocation();

    const [searchQuery, setSearchQuery] = useState('');
    const [filterAction, setFilterAction] = useState('');
    const [filterUser, setFilterUser] = useState('');
    const [activeTab, setActiveTab] = useState('logs');
    const [refreshing, setRefreshing] = useState(false);

    /* ── Derived data ─────────────────────────────────────────────── */
    const stats = useMemo(() => adminLogService.getStatistics(adminLogs), [adminLogs]);

    const filteredLogs = useMemo(() => {
        let result = adminLogs;
        if (filterAction) result = result.filter(l => l.action === filterAction);
        if (filterUser) result = result.filter(l => l.userId === filterUser);
        if (searchQuery) result = adminLogService.searchLogs(result, searchQuery);
        return result;
    }, [adminLogs, searchQuery, filterAction, filterUser]);

    /* ── Handlers ─────────────────────────────────────────────────── */
    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchLogs();
        setRefreshing(false);
    };

    const downloadFile = (data, filename, type) => {
        const a = document.createElement('a');
        a.href = `data:${type};charset=utf-8,${encodeURIComponent(data)}`;
        a.download = filename;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleExportJSON = () => {
        downloadFile(JSON.stringify(adminLogs, null, 2), 'admin-logs.json', 'application/json');
        logAdminAction('EXPORT_LOGS', { format: 'json', count: adminLogs.length }, user?.email);
    };

    const handleExportCSV = () => {
        const header = 'timestamp,action,userId,details';
        const rows = adminLogs.map(l =>
            `"${new Date(l.createdAt || l.timestamp).toISOString()}","${l.action}","${l.userId || ''}","${JSON.stringify(l.details || {}).replace(/"/g, "'")}"`
        );
        downloadFile([header, ...rows].join('\n'), 'admin-logs.csv', 'text/csv');
        logAdminAction('EXPORT_LOGS', { format: 'csv', count: adminLogs.length }, user?.email);
    };

    const handleClearLogs = async () => {
        if (!window.confirm('Clear ALL admin logs from Atlas? This cannot be undone.')) return;
        await clearLogs(user?.email);
    };

    /* ── Render ───────────────────────────────────────────────────── */
    return (
        <div className="admin-page">

            {/* Header */}
            <div className="admin-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p className="admin-subtitle">Activity logs &amp; system statistics</p>
                </div>
                <button
                    className="export-btn"
                    onClick={handleRefresh}
                    disabled={refreshing}
                    style={{ marginLeft: 'auto' }}
                >
                    {refreshing ? '⟳ Refreshing…' : '⟳ Refresh Logs'}
                </button>
            </div>

            {/* Sub-navigation */}
            <AdminNav current={location.pathname} />

            {/* Stats cards */}
            <div className="admin-stats">
                <div className="stat-card">
                    <div className="stat-value">{stats.totalLogs}</div>
                    <div className="stat-label">Total Logs</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.logsLast24h}</div>
                    <div className="stat-label">Last 24 Hours</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{Object.keys(stats.actionCounts).length}</div>
                    <div className="stat-label">Action Types</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{Object.keys(stats.userCounts).length}</div>
                    <div className="stat-label">Active Users</div>
                </div>
            </div>

            {/* Tabs */}
            <div className="admin-tabs">
                <button
                    className={`tab-button${activeTab === 'logs' ? ' active' : ''}`}
                    onClick={() => setActiveTab('logs')}
                >
                    Activity Logs {filteredLogs.length > 0 && <span className="tab-count">{filteredLogs.length}</span>}
                </button>
                <button
                    className={`tab-button${activeTab === 'stats' ? ' active' : ''}`}
                    onClick={() => setActiveTab('stats')}
                >
                    Statistics
                </button>
            </div>

            {/* ── LOGS TAB ─────────────────────────────────────── */}
            {activeTab === 'logs' && (
                <>
                    {/* Controls */}
                    <div className="admin-controls">
                        <div className="control-group" style={{ flex: 2 }}>
                            <input
                                type="text"
                                placeholder="🔍  Search by action, user, or details…"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="control-group">
                            <select
                                value={filterAction}
                                onChange={e => setFilterAction(e.target.value)}
                                className="filter-select"
                            >
                                <option value="">All Actions</option>
                                {Object.keys(stats.actionCounts).sort().map(a => (
                                    <option key={a} value={a}>{a} ({stats.actionCounts[a]})</option>
                                ))}
                            </select>
                        </div>

                        <div className="control-group">
                            <select
                                value={filterUser}
                                onChange={e => setFilterUser(e.target.value)}
                                className="filter-select"
                            >
                                <option value="">All Users</option>
                                {Object.keys(stats.userCounts).sort().map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>

                        <div className="control-group">
                            <button className="export-btn" onClick={handleExportJSON}>⬇ JSON</button>
                            <button className="export-btn" onClick={handleExportCSV}>⬇ CSV</button>
                            <button
                                className="export-btn"
                                style={{ background: '#dc2626', color: 'white' }}
                                onClick={handleClearLogs}
                            >
                                🗑 Clear All
                            </button>
                        </div>
                    </div>

                    {/* Filter summary */}
                    {(filterAction || filterUser || searchQuery) && (
                        <div style={{ marginBottom: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                            Showing <strong>{filteredLogs.length}</strong> of {adminLogs.length} logs
                            <button
                                onClick={() => { setFilterAction(''); setFilterUser(''); setSearchQuery(''); }}
                                style={{ marginLeft: '0.75rem', color: '#667eea', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}
                            >
                                ✕ Clear filters
                            </button>
                        </div>
                    )}

                    {/* Logs table */}
                    <div className="logs-container">
                        {adminLogs.length === 0 ? (
                            <div className="empty-state">
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📋</div>
                                <p style={{ fontWeight: 600, color: '#374151' }}>No logs yet</p>
                                <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
                                    Admin actions (logins, bookings, role changes) will appear here.
                                </p>
                            </div>
                        ) : filteredLogs.length === 0 ? (
                            <div className="empty-state">
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔍</div>
                                <p style={{ fontWeight: 600, color: '#374151' }}>No matching logs</p>
                                <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Try adjusting your filters or search query.</p>
                            </div>
                        ) : (
                            <div className="logs-table">
                                <div className="table-header">
                                    <div className="col col-time">Timestamp</div>
                                    <div className="col col-action">Action</div>
                                    <div className="col col-user">User</div>
                                    <div className="col col-details">Details</div>
                                </div>
                                <div className="table-body">
                                    {filteredLogs.map((log) => (
                                        <div key={log._id || log.id} className="table-row">
                                            <div className="col col-time">
                                                {new Date(log.createdAt || log.timestamp).toLocaleString('en-IN', {
                                                    day: '2-digit', month: 'short', year: 'numeric',
                                                    hour: '2-digit', minute: '2-digit', hour12: true
                                                })}
                                            </div>
                                            <div className="col col-action">
                                                <span
                                                    className="action-badge"
                                                    style={{ backgroundColor: getActionColor(log.action) }}
                                                >
                                                    {log.action}
                                                </span>
                                            </div>
                                            <div className="col col-user">
                                                {log.userId || <span style={{ color: '#9ca3af' }}>System</span>}
                                            </div>
                                            <div className="col col-details">
                                                {log.details && Object.keys(log.details).length > 0 ? (
                                                    <details>
                                                        <summary>View</summary>
                                                        <pre>{JSON.stringify(log.details, null, 2)}</pre>
                                                    </details>
                                                ) : (
                                                    <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>—</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* ── STATS TAB ────────────────────────────────────── */}
            {activeTab === 'stats' && (
                <div className="stats-section">
                    {adminLogs.length === 0 ? (
                        <div className="empty-state" style={{ background: 'white', borderRadius: '0.75rem', padding: '3rem' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
                            <p style={{ fontWeight: 600, color: '#374151' }}>No data yet</p>
                            <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Statistics appear once activity logs are generated.</p>
                        </div>
                    ) : (
                        <div className="stats-grid">
                            {/* Actions breakdown */}
                            <div className="stats-card">
                                <h3>Actions by Type</h3>
                                <div className="action-list">
                                    {Object.entries(stats.actionCounts)
                                        .sort(([, a], [, b]) => b - a)
                                        .map(([action, count]) => (
                                            <div key={action} className="action-item">
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span
                                                        style={{
                                                            width: 10, height: 10, borderRadius: '50%',
                                                            background: getActionColor(action), flexShrink: 0
                                                        }}
                                                    />
                                                    <span className="action-name">{action}</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <div style={{
                                                        height: 6, borderRadius: 3, background: getActionColor(action),
                                                        width: `${Math.round((count / stats.totalLogs) * 80)}px`, opacity: 0.3
                                                    }} />
                                                    <span className="action-count">{count}</span>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            {/* Users breakdown */}
                            <div className="stats-card">
                                <h3>Actions by User</h3>
                                {Object.keys(stats.userCounts).length === 0 ? (
                                    <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>No user actions recorded yet.</p>
                                ) : (
                                    <div className="user-list">
                                        {Object.entries(stats.userCounts)
                                            .sort(([, a], [, b]) => b - a)
                                            .map(([userId, count]) => (
                                                <div key={userId} className="user-item">
                                                    <span className="user-name">
                                                        {userId === 'System' ? '🤖 System' : `👤 ${userId}`}
                                                    </span>
                                                    <span className="user-count">{count} actions</span>
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div>

                            {/* Summary card */}
                            <div className="stats-card" style={{ gridColumn: '1 / -1' }}>
                                <h3>Summary</h3>
                                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                                    {[
                                        { label: 'Total Events', value: stats.totalLogs },
                                        { label: 'Last 24 Hours', value: stats.logsLast24h },
                                        { label: 'Unique Action Types', value: Object.keys(stats.actionCounts).length },
                                        { label: 'Unique Users', value: Object.keys(stats.userCounts).length },
                                    ].map(({ label, value }) => (
                                        <div key={label} style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#667eea' }}>{value}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
