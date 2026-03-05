import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch, logAction } from '../utils/api';
import { useAuth } from './AuthContext';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
    const { user, isAuthenticated } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loadingBookings, setLoadingBookings] = useState(false);

    // Load bookings for the logged-in user from Atlas
    const fetchBookings = useCallback(async () => {
        if (!user?.email) { setBookings([]); return; }
        try {
            setLoadingBookings(true);
            const data = await apiFetch(`/api/bookings?email=${encodeURIComponent(user.email)}`);
            setBookings(data);
        } catch (err) {
            console.error('Failed to load bookings:', err.message);
        } finally {
            setLoadingBookings(false);
        }
    }, [user?.email]);

    useEffect(() => {
        if (isAuthenticated) fetchBookings();
        else setBookings([]);
    }, [isAuthenticated, fetchBookings]);

    /**
     * addBooking(tripId, passengerDetails, bookingDetails)
     * Returns the saved booking document from Atlas.
     */
    const addBooking = async (tripId, passengerDetails, bookingDetails = {}) => {
        try {
            const payload = {
                tripId,
                trip: bookingDetails.trip || null,   // snapshot
                passenger: passengerDetails,
                travelDate: bookingDetails.travelDate,
                seats: bookingDetails.seats || [],
                paymentId: bookingDetails.paymentId,
                paymentMethod: bookingDetails.paymentMethod,
                totalAmount: bookingDetails.totalAmount,
                userEmail: user?.email,
                status: 'Confirmed',
            };
            const newBooking = await apiFetch('/api/bookings', {
                method: 'POST',
                body: JSON.stringify(payload),
            });
            setBookings(prev => [newBooking, ...prev]);
            logAction('CREATE_BOOKING', {
                bookingId: newBooking._id,
                tripId,
                route: `${bookingDetails.trip?.from || ''} → ${bookingDetails.trip?.to || ''}`,
                amount: bookingDetails.totalAmount,
            }, user?.email);
            return newBooking;
        } catch (err) {
            console.error('Failed to create booking:', err.message);
            throw err;
        }
    };

    /**
     * cancelBooking(bookingId) — uses Mongo _id
     */
    const cancelBooking = async (bookingId) => {
        try {
            const updated = await apiFetch(`/api/bookings/${bookingId}/cancel`, { method: 'PATCH' });
            setBookings(prev => prev.map(b => b._id === bookingId ? updated : b));
            logAction('CANCEL_BOOKING', { bookingId }, user?.email);
        } catch (err) {
            console.error('Failed to cancel booking:', err.message);
        }
    };

    const getBookingsByTrip = (tripId) => bookings.filter(b => b.tripId === tripId);

    return (
        <BookingContext.Provider value={{
            bookings,
            loadingBookings,
            addBooking,
            cancelBooking,
            fetchBookings,
            getBookingsByTrip,
        }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBookings = () => useContext(BookingContext);
