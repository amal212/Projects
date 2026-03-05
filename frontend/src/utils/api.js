const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * apiFetch(path, options?)
 * Thin wrapper around fetch that:
 *  - Prepends the base API URL
 *  - Sets Content-Type: application/json for POST/PUT/PATCH
 *  - Throws on non-2xx responses (with the server's error message)
 */
export async function apiFetch(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const res = await fetch(`${BASE}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        // Use the human-readable message if present, else fall back to the error code
        const msg = data.message || data.error || `API error ${res.status}`;
        const err = new Error(msg);
        err.status = res.status;
        err.code = data.error; // machine-readable e.g. "SEAT_CONFLICT"
        err.data = data;
        throw err;
    }
    return data;
}

/**
 * logAction(action, details, userId)
 * Fire-and-forget helper to write an admin log entry from anywhere in the app
 * without needing to import AdminContext (avoids circular deps).
 */
export function logAction(action, details = {}, userId = 'System') {
    apiFetch('/api/admin-logs', {
        method: 'POST',
        body: JSON.stringify({ action, details, userId }),
    }).catch(() => { }); // silent fail — logs should never break the UX
}
