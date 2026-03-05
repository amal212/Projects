const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
    contact: { type: String, required: true }
}, { _id: false });

const bookingSchema = new mongoose.Schema({
    pnr: {
        type: Number,
        required: true,
        unique: true
    },
    tripId: {
        type: String,
        required: true
    },
    trip: {
        // snapshot of trip details at time of booking
        type: mongoose.Schema.Types.Mixed
    },
    passenger: {
        type: passengerSchema,
        required: true
    },
    travelDate: {
        type: String,
        required: true
    },
    seats: {
        type: [String],
        default: []
    },
    status: {
        type: String,
        enum: ['Confirmed', 'Cancelled', 'Pending'],
        default: 'Confirmed'
    },
    paymentId: {
        type: String
    },
    paymentMethod: {
        type: String
    },
    totalAmount: {
        type: Number
    },
    userEmail: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
