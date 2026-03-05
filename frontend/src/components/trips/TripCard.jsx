import React from 'react';
import { Bus, ArrowRight, Clock, Tag, MapPin, Users, Wifi, Wind, Plug, Coffee, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getAmenityIcon = (amenity) => {
    const a = amenity?.toLowerCase() || '';
    if (a.includes('wifi')) return <Wifi size={11} />;
    if (a.includes('ac') || a.includes('air')) return <Wind size={11} />;
    if (a.includes('charge') || a.includes('plug')) return <Plug size={11} />;
    if (a.includes('food') || a.includes('snack')) return <Coffee size={11} />;
    return <Tag size={11} />;
};

const getSeatStyle = (count) => {
    if (count > 10) return { bg: '#f0fdf4', text: '#15803d', dot: '#22c55e' };
    if (count > 5) return { bg: '#fffbeb', text: '#b45309', dot: '#f59e0b' };
    return { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' };
};

const getBusTypeStyle = (type) => {
    const t = type?.toLowerCase() || '';
    if (t.includes('sleeper')) return { bg: '#eff6ff', text: '#1d4ed8' };
    if (t.includes('seater')) return { bg: '#f0fdf4', text: '#15803d' };
    if (t.includes('volvo')) return { bg: '#f0fdfa', text: '#0d9488' };
    return { bg: '#f8fafc', text: '#475569' };
};

const TripCard = ({ trip }) => {
    const navigate = useNavigate();
    const handleBook = () => navigate('/book', { state: { trip } });

    const seatsStyle = getSeatStyle(trip.seatsAvailable);
    const typeStyle = getBusTypeStyle(trip.busType);
    const amenities = trip.amenities || [];

    return (
        <div
            className="group bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
            style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}
        >
            {/* Thin top accent */}
            <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #1a56db, #0d9488)' }} />

            <div className="p-5">
                <div className="flex flex-col md:flex-row justify-between gap-5">

                    {/* LEFT */}
                    <div className="flex-1 space-y-4">
                        {/* Operator */}
                        <div className="flex items-center gap-3">
                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 shrink-0"
                                style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)' }}
                            >
                                <Bus size={20} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-base leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    {trip.operator}
                                </h3>
                                <div className="flex items-center gap-2 mt-0.5">
                                    {trip.busType && (
                                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: typeStyle.bg, color: typeStyle.text }}>
                                            {trip.busType}
                                        </span>
                                    )}
                                    <span className="flex items-center gap-0.5 text-xs font-semibold text-yellow-500">
                                        <Star size={10} className="fill-yellow-400" />
                                        {(3.5 + Math.random() * 1.5).toFixed(1)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="flex items-center gap-4">
                            <div className="text-center">
                                <p className="text-2xl font-extrabold text-gray-900 leading-none" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    {trip.departureTime}
                                </p>
                                <p className="text-xs font-semibold text-gray-400 mt-1 flex items-center gap-0.5 justify-center">
                                    <MapPin size={9} /> {trip.from}
                                </p>
                            </div>

                            <div className="flex-1 flex flex-col items-center">
                                <span className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                    <Clock size={10} /> {trip.duration}
                                </span>
                                <div className="w-full flex items-center gap-0">
                                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: '#1a56db' }} />
                                    <div className="flex-1 h-px border-t-2 border-dashed" style={{ borderColor: '#93c5fd' }} />
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: '#1a56db' }}>
                                        <ArrowRight size={11} className="text-white" />
                                    </div>
                                    <div className="flex-1 h-px border-t-2 border-dashed" style={{ borderColor: '#5eead4' }} />
                                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: '#0d9488' }} />
                                </div>
                            </div>

                            <div className="text-center">
                                <p className="text-2xl font-extrabold text-gray-900 leading-none" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    {trip.arrivalTime}
                                </p>
                                <p className="text-xs font-semibold text-gray-400 mt-1 flex items-center gap-0.5 justify-center">
                                    <MapPin size={9} /> {trip.to}
                                </p>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                            <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                                <Tag size={10} /> {trip.class} Class
                            </span>
                            {trip.boardingPoint && (
                                <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                                    <MapPin size={10} /> {trip.boardingPoint}
                                </span>
                            )}
                            {amenities.slice(0, 3).map((a, i) => (
                                <span key={i} className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                                    {getAmenityIcon(a)} {a}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="hidden md:flex items-center">
                        <div className="w-px h-28 bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
                    </div>

                    {/* RIGHT: price + book */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center w-full md:w-44 gap-3">
                        <div className="md:text-right space-y-1">
                            <p className="text-3xl font-extrabold leading-none" style={{ color: '#1a56db', fontFamily: 'Poppins, sans-serif' }}>
                                ₹{trip.price}
                            </p>
                            <p className="text-xs text-gray-400">per seat</p>
                            <div
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mt-1"
                                style={{ background: seatsStyle.bg, color: seatsStyle.text }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: seatsStyle.dot }} />
                                <Users size={10} />
                                {trip.seatsAvailable} seats left
                                {trip.seatsAvailable <= 5 && ' — Hurry!'}
                            </div>
                        </div>

                        <button
                            onClick={handleBook}
                            className="font-bold text-sm text-white px-6 py-2.5 rounded-xl transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-md shrink-0"
                            style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)', boxShadow: '0 4px 15px rgba(26,86,219,0.35)' }}
                        >
                            VIEW SEATS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { TripCard };
