/**
 * seatStore.js
 * Manages locally-booked seat tracking via localStorage.
 * This is the immediate, reliable source of truth for seats booked
 * in the current browser — supplements the backend API.
 *
 * Key format: `bookedSeats::${tripId}::${travelDate}`
 * Value: JSON array of seat numbers (as numbers)
 */

const KEY = (tripId, date) => `bookedSeats::${tripId}::${date}`;

/**
 * Mark seats as booked for a given trip + date.
 * Merged with any existing entries so multiple bookings accumulate.
 */
export function markSeatsBooked(tripId, travelDate, seats = []) {
    if (!tripId || !travelDate || !seats.length) return;
    try {
        const existing = getLocalBookedSeats(tripId, travelDate);
        const merged = [...new Set([...existing, ...seats.map(Number)])];
        localStorage.setItem(KEY(tripId, travelDate), JSON.stringify(merged));
    } catch { /* quota or private mode */ }
}

/**
 * Get seat numbers booked locally for a trip + date.
 * Returns an array of numbers.
 */
export function getLocalBookedSeats(tripId, travelDate) {
    if (!tripId || !travelDate) return [];
    try {
        const raw = localStorage.getItem(KEY(tripId, travelDate));
        if (!raw) return [];
        return JSON.parse(raw).map(Number).filter(n => !isNaN(n));
    } catch {
        return [];
    }
}

/**
 * Build a Set of all seats that are taken for a trip+date
 * combining local storage + API results.
 */
export function mergeBookedSeats(tripId, travelDate, apiSeats = []) {
    const local = getLocalBookedSeats(tripId, travelDate);
    return new Set([...local, ...apiSeats.map(Number)]);
}
