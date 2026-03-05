import React, { useState } from 'react';
import { useBookings } from '../context/BookingContext';
import { Button } from '../components/ui/Button';
import { Trash2, Calendar, MapPin, Ticket, AlertCircle, X, Loader2, Bus, Clock } from 'lucide-react';

const BookingsPage = () => {
    const { bookings, cancelBooking, loadingBookings } = useBookings();
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [bookingToCancel, setBookingToCancel] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    const handleCancelClick = (booking) => {
        setBookingToCancel(booking);
        setShowConfirmation(true);
    };

    const handleConfirmCancel = async () => {
        if (bookingToCancel) {
            setCancelling(true);
            await cancelBooking(bookingToCancel._id);
            setCancelling(false);
            setShowConfirmation(false);
            setBookingToCancel(null);
        }
    };

    const handleClose = () => {
        setShowConfirmation(false);
        setBookingToCancel(null);
    };

    if (loadingBookings) {
        return (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)' }}
                >
                    <Loader2 className="h-7 w-7 animate-spin text-white" />
                </div>
                <p className="text-gray-500">Loading your bookings…</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            {/* Page header */}
            <div className="flex items-center gap-3">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)' }}
                >
                    <Ticket size={20} className="text-white" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        My Bookings
                    </h1>
                    <p className="text-sm text-gray-400">{bookings.length} ticket{bookings.length !== 1 ? 's' : ''} found</p>
                </div>
            </div>

            {bookings.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-blue-200">
                    <Ticket className="h-12 w-12 mx-auto mb-4" style={{ color: '#93c5fd' }} />
                    <p className="text-gray-600 font-semibold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>No bookings yet</p>
                    <p className="text-gray-400 text-sm mt-1">Book your first bus ticket to get started!</p>
                    <a
                        href="/search"
                        className="inline-flex items-center gap-2 mt-5 font-semibold px-6 py-2.5 rounded-full text-sm text-white"
                        style={{ background: '#1a56db' }}
                    >
                        <Bus size={15} /> Find Buses
                    </a>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => {
                        const tripData = booking.trip || {};
                        const isCancelled = booking.status === 'Cancelled';

                        return (
                            <div
                                key={booking._id}
                                className="bg-white rounded-2xl overflow-hidden border transition-all duration-200 hover:shadow-lg"
                                style={{
                                    border: isCancelled ? '1px solid #fecaca' : '1px solid #e5e7eb',
                                    opacity: isCancelled ? 0.75 : 1,
                                }}
                            >
                                {/* Top strip */}
                                <div
                                    className="h-1.5 w-full"
                                    style={{ background: isCancelled ? '#ef4444' : 'linear-gradient(90deg, #1a56db, #0d9488)' }}
                                />

                                <div className="flex flex-col md:flex-row">
                                    {/* LEFT panel */}
                                    <div
                                        className="md:w-48 p-5 flex flex-col justify-center shrink-0"
                                        style={{
                                            background: isCancelled ? '#fff5f5' : '#f0f7ff',
                                            borderRight: `1px dashed ${isCancelled ? '#fca5a5' : '#93c5fd'}`,
                                        }}
                                    >
                                        <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#1a56db' }}>PNR</p>
                                        <p className="font-mono text-lg font-extrabold text-gray-900 mb-3">{booking.pnr}</p>
                                        <span
                                            className="text-xs font-bold px-2.5 py-1 rounded-full w-fit"
                                            style={
                                                isCancelled
                                                    ? { background: '#fee2e2', color: '#dc2626' }
                                                    : { background: '#dcfce7', color: '#16a34a' }
                                            }
                                        >
                                            {booking.status}
                                        </span>
                                        <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                                            <Calendar size={10} />
                                            {new Date(booking.travelDate).toLocaleDateString('en-IN', {
                                                day: 'numeric', month: 'short', year: 'numeric'
                                            })}
                                        </p>
                                    </div>

                                    {/* RIGHT: trip info */}
                                    <div className="flex-1 p-5">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#eff6ff' }}>
                                                        <Bus size={15} style={{ color: '#1a56db' }} />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                                            {tripData.operator || booking.tripId}
                                                        </h3>
                                                        {tripData.busType && <span className="text-xs text-gray-400">{tripData.busType}</span>}
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 text-sm">
                                                    <div className="text-center">
                                                        <p className="font-bold text-gray-900 text-lg">{tripData.departureTime || '—'}</p>
                                                        <p className="text-xs text-gray-400 flex items-center gap-0.5">
                                                            <MapPin size={9} /> {tripData.from || '?'}
                                                        </p>
                                                    </div>
                                                    <div className="flex-1 flex flex-col items-center">
                                                        {tripData.duration && (
                                                            <span className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                                                <Clock size={9} /> {tripData.duration}
                                                            </span>
                                                        )}
                                                        <div className="w-full flex items-center gap-1">
                                                            <div className="flex-1 h-px border-t border-dashed border-gray-300" />
                                                            <span style={{ color: '#1a56db' }}>→</span>
                                                            <div className="flex-1 h-px border-t border-dashed border-gray-300" />
                                                        </div>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="font-bold text-gray-900 text-lg">{tripData.arrivalTime || '—'}</p>
                                                        <p className="text-xs text-gray-400 flex items-center gap-0.5">
                                                            <MapPin size={9} /> {tripData.to || '?'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-lg">
                                                        <Ticket size={10} />
                                                        Seats: {(booking.seats || []).join(', ')}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Price + Cancel */}
                                            <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 md:gap-4 shrink-0">
                                                <div className="md:text-right">
                                                    <p className="text-2xl font-extrabold" style={{ color: '#1a56db', fontFamily: 'Poppins, sans-serif' }}>
                                                        {booking.totalAmount
                                                            ? `₹${booking.totalAmount}`
                                                            : tripData.price && booking.seats
                                                                ? `₹${tripData.price * booking.seats.length}`
                                                                : '—'}
                                                    </p>
                                                    <p className="text-xs text-gray-400">Total fare</p>
                                                </div>

                                                {!isCancelled && (
                                                    <button
                                                        onClick={() => handleCancelClick(booking)}
                                                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors hover:bg-red-50"
                                                        style={{ border: '1px solid #fca5a5', color: '#dc2626' }}
                                                    >
                                                        <Trash2 size={13} />
                                                        Cancel
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Cancel Modal */}
            {showConfirmation && bookingToCancel && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={handleClose}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center">
                                    <AlertCircle size={18} className="text-red-600" />
                                </div>
                                <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    Cancel Booking?
                                </h2>
                            </div>
                            <button onClick={handleClose} className="w-8 h-8 rounded-full text-gray-400 hover:bg-gray-100 flex items-center justify-center">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="px-6 py-5 space-y-4">
                            <p className="text-sm text-gray-600">
                                Are you sure you want to cancel this booking? This action <strong>cannot be undone</strong>.
                            </p>
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-3">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-gray-400 font-semibold uppercase">Operator</p>
                                        <p className="text-sm font-bold text-gray-900">
                                            {(bookingToCancel.trip || {}).operator || bookingToCancel.tripId}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400 font-semibold uppercase">PNR</p>
                                        <p className="text-sm font-mono font-bold" style={{ color: '#1a56db' }}>{bookingToCancel.pnr}</p>
                                    </div>
                                </div>
                                <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Route</span>
                                        <span className="font-semibold">
                                            {(bookingToCancel.trip || {}).from || '?'} → {(bookingToCancel.trip || {}).to || '?'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Travel Date</span>
                                        <span className="font-semibold">
                                            {new Date(bookingToCancel.travelDate).toLocaleDateString('en-IN', {
                                                weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Seats</span>
                                        <span className="font-semibold">{(bookingToCancel.seats || []).join(', ')}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                                <strong>Note:</strong> Refund will be processed within 5–7 business days.
                            </div>
                        </div>

                        <div className="flex gap-3 px-6 pb-6">
                            <button
                                onClick={handleClose}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                Keep Booking
                            </button>
                            <button
                                onClick={handleConfirmCancel}
                                disabled={cancelling}
                                className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
                                style={{ background: '#dc2626' }}
                            >
                                {cancelling ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                                Cancel Booking
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export { BookingsPage };
