require('dotenv').config();

const mongoose = require('mongoose');
const Station = require('./models/Station');
const Trip = require('./models/Trip');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI;
const MONGO_DB = process.env.MONGO_DB || 'imca';
const FULL_URI = MONGO_URI.endsWith('/') ? `${MONGO_URI}${MONGO_DB}` : `${MONGO_URI}/${MONGO_DB}`;

const stations = [
    { code: 'DEL', name: 'New Delhi', type: 'bus', active: true },
    { code: 'BOM', name: 'Mumbai', type: 'bus', active: true },
    { code: 'BLR', name: 'Bengaluru', type: 'bus', active: true },
    { code: 'MAA', name: 'Chennai', type: 'bus', active: true },
    { code: 'HYD', name: 'Hyderabad', type: 'bus', active: true },
    { code: 'CCU', name: 'Kolkata', type: 'bus', active: true },
    { code: 'PNQ', name: 'Pune', type: 'bus', active: true },
    { code: 'JAI', name: 'Jaipur', type: 'bus', active: true },
    { code: 'GOA', name: 'Goa', type: 'bus', active: true },
    { code: 'COK', name: 'Kochi', type: 'bus', active: true },
    { code: 'ADI', name: 'Ahmedabad', type: 'bus', active: true },
    { code: 'LKO', name: 'Lucknow', type: 'bus', active: true },
];

const trips = [
    { tripId: 'T101', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Ashok Travels', departureTime: '04:30 PM', arrivalTime: '08:35 AM', duration: '16h 5m', price: 1200, seatsAvailable: 52, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'New Delhi Bus Stand' },
    { tripId: 'T102', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Sharma Travels', departureTime: '05:00 PM', arrivalTime: '10:00 AM', duration: '17h', price: 950, seatsAvailable: 48, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Delhi ISBT' },
    { tripId: 'T102-B', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Budget Express', departureTime: '03:30 PM', arrivalTime: '08:00 AM', duration: '16h 30m', price: 600, seatsAvailable: 65, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Central Bus Station' },
    { tripId: 'T101-C', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Royal Tours', departureTime: '02:00 PM', arrivalTime: '06:30 AM', duration: '16h 30m', price: 1100, seatsAvailable: 54, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'New Delhi Bus Stand' },
    { tripId: 'T101-D', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Comfort Plus', departureTime: '07:00 PM', arrivalTime: '11:00 AM', duration: '16h', price: 1150, seatsAvailable: 50, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Delhi ISBT' },
    { tripId: 'T101-E', from: 'DEL', to: 'BOM', type: 'bus', operator: 'Night Traveler', departureTime: '08:30 PM', arrivalTime: '12:15 PM', duration: '15h 45m', price: 1000, seatsAvailable: 56, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Kashmere Gate Bus Stand' },
    { tripId: 'T103', from: 'BLR', to: 'MAA', type: 'bus', operator: 'Comfort Express', departureTime: '10:00 PM', arrivalTime: '05:00 AM', duration: '7h', price: 850, seatsAvailable: 56, class: 'Business', busType: 'Volvo AC Multi-Axle', boardingPoint: 'Main Bus Terminal' },
    { tripId: 'T104', from: 'BLR', to: 'MAA', type: 'bus', operator: 'SRS Travels', departureTime: '06:00 AM', arrivalTime: '10:25 AM', duration: '4h 25m', price: 750, seatsAvailable: 65, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Bengaluru Bus Station' },
    { tripId: 'T104-B', from: 'BLR', to: 'MAA', type: 'bus', operator: 'VRL Express', departureTime: '11:00 AM', arrivalTime: '04:00 PM', duration: '5h', price: 650, seatsAvailable: 60, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Central Bus Station' },
    { tripId: 'T104-C', from: 'BLR', to: 'MAA', type: 'bus', operator: 'City Express', departureTime: '03:30 PM', arrivalTime: '08:00 PM', duration: '4h 30m', price: 720, seatsAvailable: 58, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Main Bus Terminal' },
    { tripId: 'T104-D', from: 'BLR', to: 'MAA', type: 'bus', operator: 'Quick Express', departureTime: '08:30 PM', arrivalTime: '01:30 AM', duration: '5h', price: 680, seatsAvailable: 52, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Bengaluru Bus Station' },
    { tripId: 'T104-E', from: 'BLR', to: 'MAA', type: 'bus', operator: 'Express Journey', departureTime: '12:00 AM', arrivalTime: '05:00 AM', duration: '5h', price: 700, seatsAvailable: 54, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Main Bus Terminal' },
    { tripId: 'T108', from: 'BOM', to: 'ADI', type: 'bus', operator: 'Saffron Travels', departureTime: '06:20 AM', arrivalTime: '11:45 AM', duration: '5h 25m', price: 850, seatsAvailable: 62, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Mumbai Central Bus Stand' },
    { tripId: 'T109', from: 'BOM', to: 'ADI', type: 'bus', operator: 'Gujarat Travels', departureTime: '10:00 PM', arrivalTime: '06:00 AM', duration: '8h', price: 500, seatsAvailable: 55, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Dadar Bus Stop' },
    { tripId: 'T108-C', from: 'BOM', to: 'ADI', type: 'bus', operator: 'Premium Route', departureTime: '02:00 PM', arrivalTime: '07:15 PM', duration: '5h 15m', price: 820, seatsAvailable: 58, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'City Bus Stand' },
    { tripId: 'T108-D', from: 'BOM', to: 'ADI', type: 'bus', operator: 'Night Journey', departureTime: '11:00 PM', arrivalTime: '04:30 AM', duration: '5h 30m', price: 780, seatsAvailable: 50, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Dadar Bus Stop' },
    { tripId: 'T108-E', from: 'BOM', to: 'ADI', type: 'bus', operator: 'Business Route', departureTime: '04:00 PM', arrivalTime: '09:00 PM', duration: '5h', price: 900, seatsAvailable: 60, class: 'Premium', busType: 'Volvo AC', boardingPoint: 'Mumbai Central Bus Stand' },
    { tripId: 'T105', from: 'BOM', to: 'PNQ', type: 'bus', operator: 'Quick Journey', departureTime: '07:00 AM', arrivalTime: '10:30 AM', duration: '3.5h', price: 450, seatsAvailable: 45, class: 'Standard', busType: 'Volvo AC Seater', boardingPoint: 'City Center Bus Stand' },
    { tripId: 'T105-B', from: 'BOM', to: 'PNQ', type: 'bus', operator: 'Swift Route', departureTime: '09:30 AM', arrivalTime: '01:00 PM', duration: '3h 30m', price: 420, seatsAvailable: 52, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Mumbai Bus Terminal' },
    { tripId: 'T105-C', from: 'BOM', to: 'PNQ', type: 'bus', operator: 'City Link', departureTime: '05:00 PM', arrivalTime: '08:30 PM', duration: '3h 30m', price: 480, seatsAvailable: 48, class: 'Premium', busType: 'AC Seater', boardingPoint: 'City Center Bus Stand' },
    { tripId: 'T105-D', from: 'BOM', to: 'PNQ', type: 'bus', operator: 'Express Pune', departureTime: '11:30 AM', arrivalTime: '03:00 PM', duration: '3h 30m', price: 500, seatsAvailable: 50, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Dadar Bus Stop' },
    { tripId: 'T105-E', from: 'BOM', to: 'PNQ', type: 'bus', operator: 'Morning Route', departureTime: '06:00 AM', arrivalTime: '09:45 AM', duration: '3h 45m', price: 420, seatsAvailable: 55, class: 'Standard', busType: 'AC Seater', boardingPoint: 'City Center Bus Stand' },
    { tripId: 'T106', from: 'BOM', to: 'GOA', type: 'bus', operator: 'VRL Travels', departureTime: '08:00 PM', arrivalTime: '07:00 AM', duration: '11h', price: 1500, seatsAvailable: 58, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Vashi Plaza' },
    { tripId: 'T106-B', from: 'BOM', to: 'GOA', type: 'bus', operator: 'Holiday Express', departureTime: '06:00 PM', arrivalTime: '05:00 AM', duration: '11h', price: 1400, seatsAvailable: 56, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Mumbai Central Bus Stand' },
    { tripId: 'T106-C', from: 'BOM', to: 'GOA', type: 'bus', operator: 'Coastal Journey', departureTime: '10:00 PM', arrivalTime: '09:00 AM', duration: '11h', price: 1550, seatsAvailable: 54, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Vashi Plaza' },
    { tripId: 'T106-D', from: 'BOM', to: 'GOA', type: 'bus', operator: 'Beach Express', departureTime: '09:00 PM', arrivalTime: '08:00 AM', duration: '11h', price: 1480, seatsAvailable: 52, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Mumbai Central Bus Stand' },
    { tripId: 'T106-E', from: 'BOM', to: 'GOA', type: 'bus', operator: 'Holiday Route', departureTime: '07:30 PM', arrivalTime: '06:30 AM', duration: '11h', price: 1600, seatsAvailable: 56, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Dadar Bus Stop' },
    { tripId: 'T107', from: 'COK', to: 'BLR', type: 'bus', operator: 'Swift Travels', departureTime: '07:30 PM', arrivalTime: '05:30 AM', duration: '10h', price: 1100, seatsAvailable: 58, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Transport Hub' },
    { tripId: 'T107-B', from: 'COK', to: 'BLR', type: 'bus', operator: 'Express Plus', departureTime: '08:00 PM', arrivalTime: '06:00 AM', duration: '10h', price: 1050, seatsAvailable: 55, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Main Bus Stand' },
    { tripId: 'T107-C', from: 'COK', to: 'BLR', type: 'bus', operator: 'Night Rider', departureTime: '09:00 PM', arrivalTime: '07:00 AM', duration: '10h', price: 980, seatsAvailable: 52, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Transport Hub' },
    { tripId: 'T107-D', from: 'COK', to: 'BLR', type: 'bus', operator: 'South Express', departureTime: '10:30 PM', arrivalTime: '08:30 AM', duration: '10h', price: 1020, seatsAvailable: 54, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Main Bus Stand' },
    { tripId: 'T107-E', from: 'COK', to: 'BLR', type: 'bus', operator: 'Journey Plus', departureTime: '06:00 PM', arrivalTime: '04:00 AM', duration: '10h', price: 950, seatsAvailable: 58, class: 'Sleeper', busType: 'AC Sleeper', boardingPoint: 'Transport Hub' },
    { tripId: 'T110', from: 'DEL', to: 'LKO', type: 'bus', operator: 'North Express', departureTime: '03:40 PM', arrivalTime: '10:05 PM', duration: '6h 25m', price: 700, seatsAvailable: 60, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'New Delhi Bus Stand' },
    { tripId: 'T110-B', from: 'DEL', to: 'LKO', type: 'bus', operator: 'Express North', departureTime: '05:00 PM', arrivalTime: '11:30 PM', duration: '6h 30m', price: 680, seatsAvailable: 58, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Delhi ISBT' },
    { tripId: 'T110-C', from: 'DEL', to: 'LKO', type: 'bus', operator: 'Quick North', departureTime: '08:00 PM', arrivalTime: '02:15 AM', duration: '6h 15m', price: 650, seatsAvailable: 56, class: 'Standard', busType: 'AC Seater', boardingPoint: 'New Delhi Bus Stand' },
    { tripId: 'T110-D', from: 'DEL', to: 'LKO', type: 'bus', operator: 'Delhi Route', departureTime: '09:00 PM', arrivalTime: '03:00 AM', duration: '6h', price: 670, seatsAvailable: 59, class: 'Premium', busType: 'AC Sleeper', boardingPoint: 'Kashmere Gate Bus Stand' },
    { tripId: 'T110-E', from: 'DEL', to: 'LKO', type: 'bus', operator: 'Morning Express', departureTime: '07:00 AM', arrivalTime: '02:00 PM', duration: '7h', price: 620, seatsAvailable: 55, class: 'Standard', busType: 'AC Seater', boardingPoint: 'Delhi ISBT' },
];

const defaultUsers = [
    { name: 'Amal Admin', email: 'amal@example.com', password: 'admin123', role: 'super_admin' },
    { name: 'Test User', email: 'user@example.com', password: 'user123', role: 'user' },
];

async function seed() {
    try {
        await mongoose.connect(FULL_URI);
        console.log(`✅ Connected to MongoDB Atlas  →  db: "${MONGO_DB}"`);

        await Station.deleteMany({});
        await Station.insertMany(stations);
        console.log(`✅ Seeded ${stations.length} stations`);

        await Trip.deleteMany({});
        await Trip.insertMany(trips);
        console.log(`✅ Seeded ${trips.length} trips`);

        for (const u of defaultUsers) {
            const exists = await User.findOne({ email: u.email });
            if (!exists) {
                await User.create(u);
                console.log(`✅ Created user: ${u.email}`);
            } else {
                console.log(`⏭️  User already exists: ${u.email}`);
            }
        }

        console.log('\n🎉 Seed complete! Database:', MONGO_DB);
        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed failed:', err.message);
        process.exit(1);
    }
}

seed();
