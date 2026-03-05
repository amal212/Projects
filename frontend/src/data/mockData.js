
export const stations = [
    { code: 'DEL', name: 'New Delhi', type: 'bus' },
    { code: 'BOM', name: 'Mumbai', type: 'bus' },
    { code: 'BLR', name: 'Bengaluru', type: 'bus' },
    { code: 'MAA', name: 'Chennai', type: 'bus' },
    { code: 'HYD', name: 'Hyderabad', type: 'bus' },
    { code: 'CCU', name: 'Kolkata', type: 'bus' },
    { code: 'PNQ', name: 'Pune', type: 'bus' },
    { code: 'JAI', name: 'Jaipur', type: 'bus' },
    { code: 'GOA', name: 'Goa', type: 'bus' },
    { code: 'COK', name: 'Kochi', type: 'bus' },
    { code: 'ADI', name: 'Ahmedabad', type: 'bus' },
    { code: 'LKO', name: 'Lucknow', type: 'bus' },
];

export const trips = [
    // Delhi -> Mumbai (Bus)
    {
        id: 'T101',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Ashok Travels',
        departureTime: '04:30 PM',
        arrivalTime: '08:35 AM',
        duration: '16h 5m',
        price: 1200,
        seatsAvailable: 52,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'New Delhi Bus Stand'
    },
    {
        id: 'T102',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Sharma Travels',
        departureTime: '05:00 PM',
        arrivalTime: '10:00 AM',
        duration: '17h',
        price: 950,
        seatsAvailable: 54,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Delhi ISBT'
    },
    {
        id: 'T102-B',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Budget Express',
        departureTime: '03:30 PM',
        arrivalTime: '08:00 AM',
        duration: '16h 30m',
        price: 600,
        seatsAvailable: 56,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Central Bus Station'
    },
    {
        id: 'T101-C',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Royal Tours',
        departureTime: '02:00 PM',
        arrivalTime: '06:30 AM',
        duration: '16h 30m',
        price: 1100,
        seatsAvailable: 54,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'New Delhi Bus Stand'
    },
    {
        id: 'T101-D',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Comfort Plus',
        departureTime: '07:00 PM',
        arrivalTime: '11:00 AM',
        duration: '16h',
        price: 1150,
        seatsAvailable: 50,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Delhi ISBT'
    },
    {
        id: 'T101-E',
        from: 'DEL',
        to: 'BOM',
        type: 'bus',
        operator: 'Night Traveler',
        departureTime: '08:30 PM',
        arrivalTime: '12:15 PM',
        duration: '15h 45m',
        price: 1000,
        seatsAvailable: 56,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Kashmere Gate Bus Stand'
    },

    // Bangalore -> Chennai (Bus)
    {
        id: 'T103',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'Comfort Express',
        departureTime: '10:00 PM',
        arrivalTime: '05:00 AM',
        duration: '7h',
        price: 850,
        seatsAvailable: 56,
        class: 'Business',
        busType: 'Volvo AC Multi-Axle',
        boardingPoint: 'Main Bus Terminal'
    },
    {
        id: 'T104',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'SRS Travels',
        departureTime: '06:00 AM',
        arrivalTime: '10:25 AM',
        duration: '4h 25m',
        price: 750,
        seatsAvailable: 56,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Bengaluru Bus Station'
    },
    {
        id: 'T104-B',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'VRL Express',
        departureTime: '11:00 AM',
        arrivalTime: '04:00 PM',
        duration: '5h',
        price: 650,
        seatsAvailable: 60,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Central Bus Station'
    },
    {
        id: 'T104-C',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'City Express',
        departureTime: '03:30 PM',
        arrivalTime: '08:00 PM',
        duration: '4h 30m',
        price: 720,
        seatsAvailable: 58,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Main Bus Terminal'
    },
    {
        id: 'T104-D',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'Quick Express',
        departureTime: '08:30 PM',
        arrivalTime: '01:30 AM',
        duration: '5h',
        price: 680,
        seatsAvailable: 52,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Bengaluru Bus Station'
    },
    {
        id: 'T104-E',
        from: 'BLR',
        to: 'MAA',
        type: 'bus',
        operator: 'Express Journey',
        departureTime: '12:00 AM',
        arrivalTime: '05:00 AM',
        duration: '5h',
        price: 700,
        seatsAvailable: 54,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Main Bus Terminal'
    },

    // Mumbai -> Ahmedabad (Bus)
    {
        id: 'T108',
        from: 'BOM',
        to: 'ADI',
        type: 'bus',
        operator: 'Saffron Travels',
        departureTime: '06:20 AM',
        arrivalTime: '11:45 AM',
        duration: '5h 25m',
        price: 850,
        seatsAvailable: 58,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Mumbai Central Bus Stand'
    },
    {
        id: 'T109',
        from: 'BOM',
        to: 'ADI',
        type: 'bus',
        operator: 'Gujarat Travels',
        departureTime: '10:00 PM',
        arrivalTime: '06:00 AM',
        duration: '8h',
        price: 500,
        seatsAvailable: 55,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Dadar Bus Stop'
    },
    {
        id: 'T108-C',
        from: 'BOM',
        to: 'ADI',
        type: 'bus',
        operator: 'Premium Route',
        departureTime: '02:00 PM',
        arrivalTime: '07:15 PM',
        duration: '5h 15m',
        price: 820,
        seatsAvailable: 58,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'City Bus Stand'
    },
    {
        id: 'T108-D',
        from: 'BOM',
        to: 'ADI',
        type: 'bus',
        operator: 'Night Journey',
        departureTime: '11:00 PM',
        arrivalTime: '04:30 AM',
        duration: '5h 30m',
        price: 780,
        seatsAvailable: 50,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Dadar Bus Stop'
    },
    {
        id: 'T108-E',
        from: 'BOM',
        to: 'ADI',
        type: 'bus',
        operator: 'Business Route',
        departureTime: '04:00 PM',
        arrivalTime: '09:00 PM',
        duration: '5h',
        price: 900,
        seatsAvailable: 60,
        class: 'Premium',
        busType: 'Volvo AC',
        boardingPoint: 'Mumbai Central Bus Stand'
    },

    // Mumbai -> Pune
    {
        id: 'T105',
        from: 'BOM',
        to: 'PNQ',
        type: 'bus',
        operator: 'Quick Journey',
        departureTime: '07:00 AM',
        arrivalTime: '10:30 AM',
        duration: '3.5h',
        price: 450,
        seatsAvailable: 52,
        class: 'Standard',
        busType: 'Volvo AC Seater',
        boardingPoint: 'City Center Bus Stand'
    },
    {
        id: 'T105-B',
        from: 'BOM',
        to: 'PNQ',
        type: 'bus',
        operator: 'Swift Route',
        departureTime: '09:30 AM',
        arrivalTime: '01:00 PM',
        duration: '3h 30m',
        price: 420,
        seatsAvailable: 52,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Mumbai Bus Terminal'
    },
    {
        id: 'T105-C',
        from: 'BOM',
        to: 'PNQ',
        type: 'bus',
        operator: 'City Link',
        departureTime: '05:00 PM',
        arrivalTime: '08:30 PM',
        duration: '3h 30m',
        price: 480,
        seatsAvailable: 54,
        class: 'Premium',
        busType: 'AC Seater',
        boardingPoint: 'City Center Bus Stand'
    },
    {
        id: 'T105-D',
        from: 'BOM',
        to: 'PNQ',
        type: 'bus',
        operator: 'Express Pune',
        departureTime: '11:30 AM',
        arrivalTime: '03:00 PM',
        duration: '3h 30m',
        price: 500,
        seatsAvailable: 50,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Dadar Bus Stop'
    },
    {
        id: 'T105-E',
        from: 'BOM',
        to: 'PNQ',
        type: 'bus',
        operator: 'Morning Route',
        departureTime: '06:00 AM',
        arrivalTime: '09:45 AM',
        duration: '3h 45m',
        price: 420,
        seatsAvailable: 55,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'City Center Bus Stand'
    },

    // Mumbai -> Goa
    {
        id: 'T106',
        from: 'BOM',
        to: 'GOA',
        type: 'bus',
        operator: 'VRL Travels',
        departureTime: '08:00 PM',
        arrivalTime: '07:00 AM',
        duration: '11h',
        price: 1500,
        seatsAvailable: 58,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Vashi Plaza'
    },
    {
        id: 'T106-B',
        from: 'BOM',
        to: 'GOA',
        type: 'bus',
        operator: 'Holiday Express',
        departureTime: '06:00 PM',
        arrivalTime: '05:00 AM',
        duration: '11h',
        price: 1400,
        seatsAvailable: 56,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Mumbai Central Bus Stand'
    },
    {
        id: 'T106-C',
        from: 'BOM',
        to: 'GOA',
        type: 'bus',
        operator: 'Coastal Journey',
        departureTime: '10:00 PM',
        arrivalTime: '09:00 AM',
        duration: '11h',
        price: 1550,
        seatsAvailable: 54,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Vashi Plaza'
    },
    {
        id: 'T106-D',
        from: 'BOM',
        to: 'GOA',
        type: 'bus',
        operator: 'Beach Express',
        departureTime: '09:00 PM',
        arrivalTime: '08:00 AM',
        duration: '11h',
        price: 1480,
        seatsAvailable: 52,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Mumbai Central Bus Stand'
    },
    {
        id: 'T106-E',
        from: 'BOM',
        to: 'GOA',
        type: 'bus',
        operator: 'Holiday Route',
        departureTime: '07:30 PM',
        arrivalTime: '06:30 AM',
        duration: '11h',
        price: 1600,
        seatsAvailable: 56,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Dadar Bus Stop'
    },

    // Kochi -> Bangalore
    {
        id: 'T107',
        from: 'COK',
        to: 'BLR',
        type: 'bus',
        operator: 'Swift Travels',
        departureTime: '07:30 PM',
        arrivalTime: '05:30 AM',
        duration: '10h',
        price: 1100,
        seatsAvailable: 58,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Transport Hub'
    },
    {
        id: 'T107-B',
        from: 'COK',
        to: 'BLR',
        type: 'bus',
        operator: 'Express Plus',
        departureTime: '08:00 PM',
        arrivalTime: '06:00 AM',
        duration: '10h',
        price: 1050,
        seatsAvailable: 55,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Main Bus Stand'
    },
    {
        id: 'T107-C',
        from: 'COK',
        to: 'BLR',
        type: 'bus',
        operator: 'Night Rider',
        departureTime: '09:00 PM',
        arrivalTime: '07:00 AM',
        duration: '10h',
        price: 980,
        seatsAvailable: 52,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Transport Hub'
    },
    {
        id: 'T107-D',
        from: 'COK',
        to: 'BLR',
        type: 'bus',
        operator: 'South Express',
        departureTime: '10:30 PM',
        arrivalTime: '08:30 AM',
        duration: '10h',
        price: 1020,
        seatsAvailable: 54,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Main Bus Stand'
    },
    {
        id: 'T107-E',
        from: 'COK',
        to: 'BLR',
        type: 'bus',
        operator: 'Journey Plus',
        departureTime: '06:00 PM',
        arrivalTime: '04:00 AM',
        duration: '10h',
        price: 950,
        seatsAvailable: 58,
        class: 'Sleeper',
        busType: 'AC Sleeper',
        boardingPoint: 'Transport Hub'
    },

    // Delhi -> Lucknow
    {
        id: 'T110',
        from: 'DEL',
        to: 'LKO',
        type: 'bus',
        operator: 'North Express',
        departureTime: '03:40 PM',
        arrivalTime: '10:05 PM',
        duration: '6h 25m',
        price: 700,
        seatsAvailable: 60,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'New Delhi Bus Stand'
    },
    {
        id: 'T110-B',
        from: 'DEL',
        to: 'LKO',
        type: 'bus',
        operator: 'Express North',
        departureTime: '05:00 PM',
        arrivalTime: '11:30 PM',
        duration: '6h 30m',
        price: 680,
        seatsAvailable: 58,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Delhi ISBT'
    },
    {
        id: 'T110-C',
        from: 'DEL',
        to: 'LKO',
        type: 'bus',
        operator: 'Quick North',
        departureTime: '08:00 PM',
        arrivalTime: '02:15 AM',
        duration: '6h 15m',
        price: 650,
        seatsAvailable: 56,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'New Delhi Bus Stand'
    },
    {
        id: 'T110-D',
        from: 'DEL',
        to: 'LKO',
        type: 'bus',
        operator: 'Delhi Route',
        departureTime: '09:00 PM',
        arrivalTime: '03:00 AM',
        duration: '6h',
        price: 670,
        seatsAvailable: 57,
        class: 'Premium',
        busType: 'AC Sleeper',
        boardingPoint: 'Kashmere Gate Bus Stand'
    },
    {
        id: 'T110-E',
        from: 'DEL',
        to: 'LKO',
        type: 'bus',
        operator: 'Morning Express',
        departureTime: '07:00 AM',
        arrivalTime: '02:00 PM',
        duration: '7h',
        price: 620,
        seatsAvailable: 55,
        class: 'Standard',
        busType: 'AC Seater',
        boardingPoint: 'Delhi ISBT'
    }
];

export const stopBuses = {
    // New Delhi
    DEL: [
        {
            id: 'B001',
            busNumber: 'DL-01-AB-1234',
            operator: 'Ashok Travels',
            type: 'AC Sleeper',
            capacity: 52,
            currentPassengers: 48
        },
        {
            id: 'B002',
            busNumber: 'DL-01-AB-5678',
            operator: 'Delhi Express',
            type: 'AC Seater',
            capacity: 45,
            currentPassengers: 32
        },
        {
            id: 'B003',
            busNumber: 'DL-01-AB-9012',
            operator: 'Royal Tours',
            type: 'Volvo AC',
            capacity: 42,
            currentPassengers: 38
        }
    ],
    // Mumbai
    BOM: [
        {
            id: 'B004',
            busNumber: 'MH-02-CD-3456',
            operator: 'Mumbai Travels',
            type: 'AC Sleeper',
            capacity: 50,
            currentPassengers: 45
        },
        {
            id: 'B005',
            busNumber: 'MH-02-CD-7890',
            operator: 'Central Express',
            type: 'Premium AC',
            capacity: 40,
            currentPassengers: 35
        }
    ],
    // Bengaluru
    BLR: [
        {
            id: 'B006',
            busNumber: 'KA-05-EF-1111',
            operator: 'Bangalore Express',
            type: 'AC Sleeper',
            capacity: 48,
            currentPassengers: 40
        },
        {
            id: 'B007',
            busNumber: 'KA-05-EF-2222',
            operator: 'SRS Travels',
            type: 'AC Seater',
            capacity: 45,
            currentPassengers: 28
        },
        {
            id: 'B008',
            busNumber: 'KA-05-EF-3333',
            operator: 'City Express',
            type: 'Volvo AC',
            capacity: 50,
            currentPassengers: 42
        }
    ],
    // Chennai
    MAA: [
        {
            id: 'B009',
            busNumber: 'TN-07-GH-4444',
            operator: 'Chennai Travels',
            type: 'AC Sleeper',
            capacity: 52,
            currentPassengers: 50
        },
        {
            id: 'B010',
            busNumber: 'TN-07-GH-5555',
            operator: 'Coastal Express',
            type: 'AC Seater',
            capacity: 48,
            currentPassengers: 30
        },
        {
            id: 'B011',
            busNumber: 'TN-07-GH-6666',
            operator: 'South Express',
            type: 'Premium AC',
            capacity: 42,
            currentPassengers: 36
        }
    ],
    // Hyderabad
    HYD: [
        {
            id: 'B012',
            busNumber: 'TS-09-IJ-7777',
            operator: 'Hyderabad Express',
            type: 'AC Sleeper',
            capacity: 50,
            currentPassengers: 44
        },
        {
            id: 'B013',
            busNumber: 'TS-09-IJ-8888',
            operator: 'Tech City Travels',
            type: 'AC Seater',
            capacity: 46,
            currentPassengers: 32
        }
    ],
    // Kolkata
    CCU: [
        {
            id: 'B014',
            busNumber: 'WB-11-KL-9999',
            operator: 'Kolkata Express',
            type: 'AC Sleeper',
            capacity: 48,
            currentPassengers: 40
        },
        {
            id: 'B015',
            busNumber: 'WB-11-KL-1010',
            operator: 'East Express',
            type: 'AC Seater',
            capacity: 44,
            currentPassengers: 25
        },
        {
            id: 'B016',
            busNumber: 'WB-11-KL-1111',
            operator: 'Bengal Tours',
            type: 'Volvo AC',
            capacity: 50,
            currentPassengers: 38
        }
    ],
    // Pune
    PNQ: [
        {
            id: 'B017',
            busNumber: 'MH-14-MN-1212',
            operator: 'Pune Express',
            type: 'AC Sleeper',
            capacity: 46,
            currentPassengers: 35
        },
        {
            id: 'B018',
            busNumber: 'MH-14-MN-1313',
            operator: 'Quick Journey',
            type: 'AC Seater',
            capacity: 45,
            currentPassengers: 28
        },
        {
            id: 'B019',
            busNumber: 'MH-14-MN-1414',
            operator: 'City Link',
            type: 'Premium AC',
            capacity: 40,
            currentPassengers: 32
        }
    ],
    // Jaipur
    JAI: [
        {
            id: 'B020',
            busNumber: 'RJ-16-OP-1515',
            operator: 'Jaipur Express',
            type: 'AC Sleeper',
            capacity: 50,
            currentPassengers: 42
        },
        {
            id: 'B021',
            busNumber: 'RJ-16-OP-1616',
            operator: 'Royal Express',
            type: 'AC Seater',
            capacity: 48,
            currentPassengers: 35
        },
        {
            id: 'B022',
            busNumber: 'RJ-16-OP-1717',
            operator: 'Desert Tours',
            type: 'Volvo AC',
            capacity: 45,
            currentPassengers: 40
        }
    ],
    // Goa
    GOA: [
        {
            id: 'B023',
            busNumber: 'GA-18-QR-1818',
            operator: 'Goa Express',
            type: 'AC Sleeper',
            capacity: 52,
            currentPassengers: 48
        },
        {
            id: 'B024',
            busNumber: 'GA-18-QR-1919',
            operator: 'Coastal Journey',
            type: 'AC Seater',
            capacity: 50,
            currentPassengers: 42
        }
    ],
    // Kochi
    COK: [
        {
            id: 'B025',
            busNumber: 'KL-20-ST-2020',
            operator: 'Kochi Express',
            type: 'AC Sleeper',
            capacity: 48,
            currentPassengers: 43
        },
        {
            id: 'B026',
            busNumber: 'KL-20-ST-2121',
            operator: 'Kerala Tours',
            type: 'AC Seater',
            capacity: 46,
            currentPassengers: 30
        },
        {
            id: 'B027',
            busNumber: 'KL-20-ST-2222',
            operator: 'Backwater Express',
            type: 'Premium AC',
            capacity: 42,
            currentPassengers: 35
        }
    ],
    // Ahmedabad
    ADI: [
        {
            id: 'B028',
            busNumber: 'GJ-22-UV-2323',
            operator: 'Ahmedabad Express',
            type: 'AC Sleeper',
            capacity: 50,
            currentPassengers: 45
        },
        {
            id: 'B029',
            busNumber: 'GJ-22-UV-2424',
            operator: 'Gujarat Travels',
            type: 'AC Seater',
            capacity: 48,
            currentPassengers: 38
        },
        {
            id: 'B030',
            busNumber: 'GJ-22-UV-2525',
            operator: 'Saffron Tours',
            type: 'Volvo AC',
            capacity: 45,
            currentPassengers: 40
        }
    ],
    // Lucknow
    LKO: [
        {
            id: 'B031',
            busNumber: 'UP-24-WX-2626',
            operator: 'Lucknow Express',
            type: 'AC Sleeper',
            capacity: 50,
            currentPassengers: 46
        },
        {
            id: 'B032',
            busNumber: 'UP-24-WX-2727',
            operator: 'North Express',
            type: 'AC Seater',
            capacity: 48,
            currentPassengers: 32
        },
        {
            id: 'B033',
            busNumber: 'UP-24-WX-2828',
            operator: 'Gateway Express',
            type: 'Premium AC',
            capacity: 42,
            currentPassengers: 38
        }
    ]
};

export const mockUser = {
    id: 'u1',
    name: 'Amal Thomas',
    email: 'amal@example.com',
    password: 'password123'
};
