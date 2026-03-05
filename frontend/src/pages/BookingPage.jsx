import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useSound } from '../hooks/useSound';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PaymentGateway } from '../components/payment/PaymentGateway';
import { ArrowLeft, CheckCircle, Bus, Train, MapPin, AlertTriangle, RefreshCw } from 'lucide-react';
import { apiFetch } from '../utils/api';
import { markSeatsBooked, mergeBookedSeats } from '../utils/seatStore';

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { addBooking } = useBookings();
    const { playSuccess } = useSound();
    const trip = location.state?.trip;

    const [passengerName, setPassengerName] = useState('');
    const [passengerAge, setPassengerAge] = useState('');
    const [passengerGender, setPassengerGender] = useState('Male');
    const [contactNumber, setContactNumber] = useState('');
    const [travelDate, setTravelDate] = useState('');
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [pnr, setPnr] = useState(null);

    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState(null);

    // Live booked seats — starts from localStorage immediately, merged with API results
    const [liveBookedSeats, setLiveBookedSeats] = useState(() => {
        // Seed from localStorage before any API call so seats are marked instantly
        if (!trip) return new Set();
        const tripId = trip.id || trip.tripId;
        // We don't have the date yet, but pre-load all keys for this trip
        const merged = new Set();
        try {
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith(`bookedSeats::${tripId}::`)) {
                    const seats = JSON.parse(localStorage.getItem(key) || '[]');
                    seats.forEach(s => merged.add(Number(s)));
                }
            });
        } catch { /* ignore */ }
        return merged;
    });
    const [fetchingSeats, setFetchingSeats] = useState(false);
    // Conflict error shown as a toast when a seat was taken between selection and payment
    const [conflictError, setConflictError] = useState(null);

    useEffect(() => {
        if (!trip) navigate('/search');
    }, [trip, navigate]);

    // Fetch real-time booked seats whenever travelDate changes and merge with localStorage
    useEffect(() => {
        if (!trip || !travelDate) return;
        const tripId = trip.id || trip.tripId;
        // Immediately apply localStorage for this specific date
        const localSeats = mergeBookedSeats(tripId, travelDate, []);
        setLiveBookedSeats(localSeats);
        setSelectedSeats(prev => prev.filter(s => !localSeats.has(s)));

        let cancelled = false;
        const load = async () => {
            setFetchingSeats(true);
            try {
                const data = await apiFetch(
                    `/api/bookings/seats?tripId=${encodeURIComponent(tripId)}&travelDate=${encodeURIComponent(travelDate)}`
                );
                if (!cancelled) {
                    const merged = mergeBookedSeats(tripId, travelDate, data.takenSeats || []);
                    setLiveBookedSeats(merged);
                    setSelectedSeats(prev => prev.filter(s => !merged.has(s)));
                }
            } catch {
                // silently ignore — localStorage data still shown
            } finally {
                if (!cancelled) setFetchingSeats(false);
            }
        };
        load();
        return () => { cancelled = true; };
    }, [travelDate, trip]);

    if (!trip) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat');
            return;
        }
        if (!travelDate) {
            alert('Please select a travel date');
            return;
        }
        if (!passengerName || !passengerAge || !contactNumber) {
            alert('Please fill all passenger details');
            return;
        }
        // Show payment gateway instead of completing immediately
        setShowPayment(true);
    };

    const handlePaymentSuccess = async (payment) => {
        setPaymentDetails(payment);
        setLoading(true);
        setConflictError(null);

        try {
            const booking = await addBooking(
                trip.id || trip.tripId,
                {
                    name: passengerName,
                    age: Number(passengerAge),
                    gender: passengerGender,
                    contact: contactNumber
                },
                {
                    trip: trip,
                    travelDate: travelDate,
                    seats: selectedSeats,
                    paymentId: payment.transactionId,
                    paymentMethod: payment.method,
                    totalAmount: (trip.price || 0) * selectedSeats.length,
                }
            );
            setPnr(booking.pnr);
            // ── Immediately persist booked seats to localStorage so they
            //    appear taken if the user navigates back to this bus.
            markSeatsBooked(trip.id || trip.tripId, travelDate, selectedSeats);
            setCompleted(true);
            setTimeout(() => playSuccess(), 300);
        } catch (err) {
            // Check if the backend returned a seat conflict
            if (err.status === 409 || err.code === 'SEAT_CONFLICT') {
                // Re-fetch latest taken seats so the map updates
                try {
                    const data = await apiFetch(
                        `/api/bookings/seats?tripId=${encodeURIComponent(trip.id || trip.tripId)}&travelDate=${encodeURIComponent(travelDate)}`
                    );
                    const takenSet = new Set(data.takenSeats || []);
                    setLiveBookedSeats(takenSet);
                    // Deselect now-taken seats
                    setSelectedSeats(prev => prev.filter(s => !takenSet.has(s)));
                } catch { /* ignore */ }
                setConflictError(err.message || 'Some seats were just booked by another user. Please reselect.');
                setShowPayment(false); // go back to seat selection
            } else {
                alert('Booking failed: ' + err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const toggleSeat = (seatNumber) => {
        setSelectedSeats(prev =>
            prev.includes(seatNumber)
                ? prev.filter(s => s !== seatNumber)
                : [...prev, seatNumber].sort((a, b) => a - b)
        );
    };

    // ── Seat map: 54-seat bus layout (rows 1-13 = 4 seats, row 14 = 2 rear seats)
    // Columns: A, B | aisle | C, D
    const TOTAL_SEATS = 54;
    const ROWS = 13; // rows 1-13 have A/B/C/D, last 2 seats are rear

    // Deterministically "pre-book" ~20% of seats based on trip id
    const generateBookedSeats = () => {
        const seed = (trip.id || 'X').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
        const booked = new Set();
        const count = 10 + (seed % 4); // 10-13 pre-booked
        let n = seed;
        while (booked.size < count) {
            n = (n * 1664525 + 1013904223) & 0xffffffff;
            const s = Math.abs(n) % TOTAL_SEATS + 1;
            booked.add(s);
        }
        return booked;
    };

    const bookedSeats = generateBookedSeats();

    // Build flat seat list: seats 1-52 in rows, 53-54 rear
    const buildSeatRows = () => {
        const rows = [];
        for (let r = 1; r <= ROWS; r++) {
            const base = (r - 1) * 4;
            rows.push([
                base + 1, // A
                base + 2, // B
                null,     // aisle
                base + 3, // C
                base + 4, // D
            ]);
        }
        // Rear row (2 seats centred)
        rows.push([null, 53, null, 54, null]);
        return rows;
    };

    const seatRows = buildSeatRows();

    if (completed) {
        return (
            <div className="flex flex-col items-center justify-center py-12 space-y-6">
                <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 animate-bounce">
                    <CheckCircle size={48} />
                </div>
                <h2 className="text-3xl font-bold text-center">Booking Successful!</h2>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md w-full space-y-3">
                    <div className="border-b border-green-200 pb-3">
                        <p className="text-xs text-gray-600 uppercase">Confirmation Number</p>
                        <p className="text-xl font-mono font-bold text-green-600">PNR: {pnr}</p>
                    </div>
                    <div className="border-b border-green-200 pb-3">
                        <p className="text-xs text-gray-600 uppercase">Payment Status</p>
                        <p className="text-sm font-semibold text-green-600">✓ Paid via {paymentDetails?.method?.toUpperCase()}</p>
                        <p className="text-xs text-gray-500 mt-1">Transaction ID: {paymentDetails?.transactionId}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-600 uppercase mb-2">Booking Details</p>
                        <div className="text-sm space-y-1 text-gray-700">
                            <p><span className="font-semibold">{trip.operator}</span> - {trip.from} to {trip.to}</p>
                            <p><span className="font-semibold">Date:</span> {new Date(travelDate).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</p>
                            <p><span className="font-semibold">Seats:</span> {selectedSeats.join(', ')}</p>
                            <p><span className="font-semibold">Amount Paid:</span> ₹{(trip.price * selectedSeats.length).toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                </div>
                <p className="text-gray-500 text-center max-w-md text-sm">
                    A confirmation email has been sent to your registered email address.
                </p>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={() => navigate('/')}>Home</Button>
                    <Button onClick={() => navigate('/bookings')}>View My Tickets</Button>
                </div>
            </div>
        );
    }

    // Show payment gateway if not completed
    if (showPayment) {
        return (
            <div className="max-w-2xl mx-auto">
                <Button variant="ghost" onClick={() => setShowPayment(false)} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Details
                </Button>
                <div className="grid gap-6">
                    {/* Summary Card */}
                    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">{trip.operator}</p>
                                        <p className="text-2xl font-bold text-gray-800">{trip.from} → {trip.to}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                                        <p className="text-3xl font-bold text-green-600">₹{(trip.price * selectedSeats.length).toLocaleString('en-IN')}</p>
                                    </div>
                                </div>
                                <div className="border-t pt-4 grid grid-cols-3 gap-4 text-sm">
                                    <div>
                                        <p className="text-gray-600">Passenger</p>
                                        <p className="font-semibold text-gray-800">{passengerName}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-600">Travel Date</p>
                                        <p className="font-semibold text-gray-800">{new Date(travelDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-600">Seats</p>
                                        <p className="font-semibold text-gray-800">{selectedSeats.join(', ')}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Payment Gateway */}
                    <PaymentGateway
                        amount={trip.price * selectedSeats.length}
                        trip={trip}
                        selectedSeats={selectedSeats}
                        passengerName={passengerName}
                        onPaymentSuccess={handlePaymentSuccess}
                        loading={loading}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Trip Summary */}
                <div className="md:col-span-1 space-y-4">
                    <Card className="bg-gray-50 border-0 sticky top-24">
                        <CardHeader>
                            <CardTitle className="text-lg">Trip Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm space-y-4">
                            <div className="flex items-center space-x-2 pb-3 border-b border-gray-200">
                                {trip.type === 'bus' ? <Bus size={18} className="text-blue-600" /> : <Train size={18} className="text-orange-600" />}
                                <span className="font-bold">{trip.operator}</span>
                            </div>
                            <div>
                                <p className="text-gray-500 font-medium text-xs uppercase">From</p>
                                <p className="font-semibold">{trip.from}</p>
                                <p className="text-xs text-gray-500">{trip.departureTime}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 font-medium text-xs uppercase">To</p>
                                <p className="font-semibold">{trip.to}</p>
                                <p className="text-xs text-gray-500">{trip.arrivalTime}</p>
                            </div>
                            {trip.boardingPoint && (
                                <div className="bg-white p-2 rounded border border-gray-200">
                                    <p className="text-xs text-gray-500 flex items-center"><MapPin size={10} className="mr-1" /> Boarding Point</p>
                                    <p className="font-medium text-xs mt-1">{trip.boardingPoint}</p>
                                </div>
                            )}
                            <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
                                <p className="text-gray-500 font-medium">Price per Seat</p>
                                <p className="font-bold text-lg text-primary">₹{trip.price}</p>
                            </div>
                            <div className="flex justify-between items-center bg-orange-50 p-2 rounded">
                                <p className="text-gray-500 font-medium">Total ({selectedSeats.length} seats)</p>
                                <p className="font-bold text-xl text-orange-600">₹{trip.price * selectedSeats.length}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Form */}
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Passenger Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form id="booking-form" onSubmit={handleSubmit} className="space-y-6">

                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">Travel Details</h3>
                                    <div>
                                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block text-gray-700">Travel Date</label>
                                        <input
                                            type="date"
                                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                            value={travelDate}
                                            onChange={(e) => setTravelDate(e.target.value)}
                                            min={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b pb-2">
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                                            Select Your Seats
                                        </h3>
                                        {fetchingSeats && (
                                            <span className="text-xs text-indigo-500 flex items-center gap-1 animate-pulse">
                                                <RefreshCw size={11} className="animate-spin" /> Checking availability…
                                            </span>
                                        )}
                                    </div>

                                    {/* Seat conflict error toast */}
                                    {conflictError && (
                                        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-3 text-sm">
                                            <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <p className="font-semibold text-red-800">Seat Conflict</p>
                                                <p className="text-red-600 text-xs mt-0.5">{conflictError}</p>
                                            </div>
                                            <button type="button" onClick={() => setConflictError(null)} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
                                        </div>
                                    )}

                                    {/* Legend */}
                                    <div className="flex flex-wrap gap-3 text-xs p-3 bg-gray-50 rounded-lg border border-gray-200">
                                        {[
                                            { color: 'bg-white border-gray-300 text-gray-700', label: 'Available' },
                                            { color: 'bg-indigo-600 border-indigo-700 text-white', label: 'Selected' },
                                            { color: 'bg-gray-300 border-gray-300 text-gray-500', label: 'Booked' },
                                        ].map(({ color, label }) => (
                                            <div key={label} className="flex items-center gap-2">
                                                <div className={`w-8 h-8 rounded border-2 ${color} flex items-center justify-center font-bold text-xs`}>
                                                    {label === 'Selected' ? '✓' : label === 'Booked' ? '✕' : ''}
                                                </div>
                                                <span className="text-gray-600 font-medium">{label}</span>
                                            </div>
                                        ))}
                                        <div className="ml-auto text-gray-500 font-medium">
                                            {TOTAL_SEATS - bookedSeats.size - liveBookedSeats.size} seats available
                                        </div>
                                    </div>

                                    {/* Bus Body */}
                                    <div className="bg-gradient-to-b from-slate-50 to-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-inner">

                                        {/* Driver/Front */}
                                        <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                                            <span className="text-xs font-bold tracking-widest opacity-70">FRONT</span>
                                            <span className="text-sm">🚌</span>
                                            <span className="text-xs font-bold opacity-70">DRIVER</span>
                                        </div>

                                        {/* Column headers */}
                                        <div className="grid grid-cols-[2rem_1fr_1fr_1.5rem_1fr_1fr] gap-1 px-4 py-2 bg-slate-100 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                                            <div></div>
                                            <div>A</div>
                                            <div>B</div>
                                            <div className="text-slate-300">|</div>
                                            <div>C</div>
                                            <div>D</div>
                                        </div>

                                        {/* Seat Rows */}
                                        <div className="px-3 py-3 space-y-1.5 max-h-96 overflow-y-auto">
                                            {seatRows.map((row, rowIdx) => {
                                                const rowNum = rowIdx + 1;
                                                return (
                                                    <div key={rowIdx} className="grid grid-cols-[2rem_1fr_1fr_1.5rem_1fr_1fr] gap-1 items-center">
                                                        {/* Row number */}
                                                        <div className="text-xs text-center text-slate-400 font-semibold">{rowNum}</div>
                                                        {row.map((seatNum, colIdx) => {
                                                            if (seatNum === null) {
                                                                // aisle
                                                                if (colIdx === 2) return <div key={colIdx} className="flex items-center justify-center"><div className="w-px h-6 bg-slate-300"></div></div>;
                                                                return <div key={colIdx}></div>;
                                                            }
                                                            const isBooked = bookedSeats.has(seatNum) || liveBookedSeats.has(seatNum);
                                                            const isSelected = selectedSeats.includes(seatNum);
                                                            return (
                                                                <button
                                                                    key={seatNum}
                                                                    type="button"
                                                                    disabled={isBooked}
                                                                    onClick={() => !isBooked && toggleSeat(seatNum)}
                                                                    title={`Seat ${seatNum}${isBooked ? ' (Booked)' : ''}`}
                                                                    className={`
                                                                        h-9 w-full rounded-lg border-2 text-xs font-bold transition-all duration-150
                                                                        ${isBooked
                                                                            ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed'
                                                                            : isSelected
                                                                                ? 'bg-indigo-600 border-indigo-700 text-white shadow-md shadow-indigo-300 scale-105 ring-2 ring-indigo-300'
                                                                                : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 hover:scale-105 active:scale-95 cursor-pointer'
                                                                        }
                                                                    `}
                                                                >
                                                                    {isBooked ? '✕' : isSelected ? '✓' : seatNum}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Rear */}
                                        <div className="px-4 py-2 bg-slate-100 text-center text-xs font-bold text-slate-400 tracking-widest">
                                            REAR
                                        </div>
                                    </div>

                                    {/* Selection Summary */}
                                    {selectedSeats.length > 0 ? (
                                        <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-sm">
                                            <div>
                                                <span className="font-semibold text-indigo-800">Seats: </span>
                                                <span className="text-indigo-700 font-mono">{selectedSeats.slice().sort((a, b) => a - b).join(', ')}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs text-indigo-500">{selectedSeats.length} × ₹{trip.price}</span>
                                                <p className="font-bold text-indigo-900 text-base">₹{(trip.price * selectedSeats.length).toLocaleString('en-IN')}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700 text-center font-medium">
                                            👆 Tap any seat above to select it
                                        </div>
                                    )}
                                </div>


                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">Primary Passenger</h3>
                                    <Input
                                        label="Full Name"
                                        placeholder="Enter full name as per ID"
                                        value={passengerName}
                                        onChange={(e) => setPassengerName(e.target.value)}
                                        required
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Age"
                                            type="number"
                                            placeholder="Age"
                                            value={passengerAge}
                                            onChange={(e) => setPassengerAge(e.target.value)}
                                            required
                                            min="1"
                                            max="120"
                                        />
                                        <div>
                                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block text-gray-700">Gender</label>
                                            <select
                                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                                value={passengerGender}
                                                onChange={(e) => setPassengerGender(e.target.value)}
                                            >
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">Contact Info</h3>
                                    <Input
                                        label="Mobile Number"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        value={contactNumber}
                                        onChange={(e) => setContactNumber(e.target.value)}
                                        required
                                        pattern="[0-9]{10}"
                                    />
                                </div>

                            </form>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-4 border-t pt-6 bg-gray-50/50">
                            <Button type="submit" form="booking-form" disabled={loading} className="w-full h-12 text-lg shadow-lg shadow-primary/20">
                                {loading ? 'Processing...' : `Proceed to Payment - ₹${(trip.price * selectedSeats.length).toLocaleString('en-IN')}`}
                            </Button>
                            <p className="text-xs text-center text-gray-400">
                                By clicking proceed, you agree to our Terms & Conditions.
                            </p>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export { BookingPage };
