const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    tripId: {
        type: String,
        required: true,
        unique: true
    },
    from: {
        type: String,
        required: true,
        uppercase: true
    },
    to: {
        type: String,
        required: true,
        uppercase: true
    },
    type: {
        type: String,
        enum: ['bus'],
        default: 'bus'
    },
    operator: {
        type: String,
        required: true,
        trim: true
    },
    departureTime: {
        type: String,
        required: true
    },
    arrivalTime: {
        type: String,
        required: true
    },
    duration: {
        type: String
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    seatsAvailable: {
        type: Number,
        required: true,
        min: 0
    },
    class: {
        type: String,
        enum: ['Sleeper', 'Seater', 'Premium', 'Standard', 'Business', 'AC'],
        default: 'Standard'
    },
    busType: {
        type: String,
        trim: true
    },
    boardingPoint: {
        type: String,
        trim: true
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Trip', tripSchema);
