// Admin Log Service
// Compatible with MongoDB Atlas log shape (uses createdAt) and legacy localStorage shape (uses timestamp)

const getTs = (log) => log.createdAt || log.timestamp;

export const adminLogService = {
    createLogEntry: (action, details = {}, userId = null) => ({
        id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        action,
        details,
        userId,
        ipAddress: 'localhost',
        userAgent: navigator.userAgent,
    }),

    formatLog: (log) => ({
        ...log,
        formattedTime: new Date(getTs(log)).toLocaleString(),
        formattedDetails: JSON.stringify(log.details, null, 2),
    }),

    filterLogs: (logs, filters = {}) => logs.filter(log => {
        if (filters.action && log.action !== filters.action) return false;
        if (filters.userId && log.userId !== filters.userId) return false;
        if (filters.startDate && new Date(getTs(log)) < new Date(filters.startDate)) return false;
        if (filters.endDate && new Date(getTs(log)) > new Date(filters.endDate)) return false;
        return true;
    }),

    searchLogs: (logs, query) => {
        const q = query.toLowerCase();
        return logs.filter(log =>
            log.action?.toLowerCase().includes(q) ||
            log.userId?.toLowerCase().includes(q) ||
            JSON.stringify(log.details || {}).toLowerCase().includes(q)
        );
    },

    getStatistics: (logs) => {
        const stats = { totalLogs: logs.length, actionCounts: {}, userCounts: {}, logsLast24h: 0 };
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        logs.forEach(log => {
            stats.actionCounts[log.action] = (stats.actionCounts[log.action] || 0) + 1;
            if (log.userId) stats.userCounts[log.userId] = (stats.userCounts[log.userId] || 0) + 1;
            if (new Date(getTs(log)) > oneDayAgo) stats.logsLast24h += 1;
        });
        return stats;
    },

    exportLogs: (format, logs = []) => {
        if (format === 'json') return JSON.stringify(logs, null, 2);
        const header = 'timestamp,action,userId,details';
        const rows = logs.map(l =>
            `"${new Date(getTs(l)).toISOString()}","${l.action}","${l.userId || ''}","${JSON.stringify(l.details || {}).replace(/"/g, "'")}"`
        );
        return [header, ...rows].join('\n');
    },
};
