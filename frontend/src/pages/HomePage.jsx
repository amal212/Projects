import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchWidget } from '../components/trips/SearchWidget';
import { Bus, Shield, Headphones, Zap, MapPin, ArrowRight, Star, CheckCircle2, Users, Route } from 'lucide-react';

const offers = [
    { label: 'UP TO 20% OFF', sub: 'on first booking', color: '#1a56db' },
    { label: 'FREE CANCELLATION', sub: 'on select trips', color: '#059669' },
    { label: 'ASSURED LOWEST PRICE', sub: 'or we refund the diff', color: '#7c3aed' },
    { label: '₹100 CASHBACK', sub: 'use code BUS100', color: '#0d9488' },
    { label: 'WOMEN SAFETY', sub: 'verified operators', color: '#db2777' },
];

const popularRoutes = [
    { fromCode: 'DEL', toCode: 'BOM', from: 'New Delhi', to: 'Mumbai', price: '₹950', duration: '16h' },
    { fromCode: 'BOM', toCode: 'GOA', from: 'Mumbai', to: 'Goa', price: '₹1,400', duration: '11h' },
    { fromCode: 'BLR', toCode: 'MAA', from: 'Bengaluru', to: 'Chennai', price: '₹750', duration: '5h' },
    { fromCode: 'COK', toCode: 'BLR', from: 'Kochi', to: 'Bengaluru', price: '₹980', duration: '10h' },
    { fromCode: 'DEL', toCode: 'LKO', from: 'New Delhi', to: 'Lucknow', price: '₹650', duration: '6h' },
    { fromCode: 'BOM', toCode: 'PNQ', from: 'Mumbai', to: 'Pune', price: '₹420', duration: '3.5h' },
    { fromCode: 'BOM', toCode: 'ADI', from: 'Mumbai', to: 'Ahmedabad', price: '₹500', duration: '5h' },
    { fromCode: 'BLR', toCode: 'HYD', from: 'Bengaluru', to: 'Hyderabad', price: '₹800', duration: '8h' },
];

const features = [
    {
        icon: <Zap size={22} className="text-white" />,
        title: 'Instant Booking',
        desc: 'Book your bus seat in under 60 seconds. No queues, no hassle.',
        bg: '#1a56db',
    },
    {
        icon: <Shield size={22} className="text-white" />,
        title: 'Best Price Guarantee',
        desc: 'We compare fares across all operators so you always get the best deal.',
        bg: '#0d9488',
    },
    {
        icon: <Headphones size={22} className="text-white" />,
        title: '24/7 Support',
        desc: 'Our team is always on standby to help you with any travel issue.',
        bg: '#7c3aed',
    },
];

const stats = [
    { icon: <Users size={22} />, value: '1M+', label: 'Happy Passengers' },
    { icon: <Bus size={22} />, value: '500+', label: 'Bus Operators' },
    { icon: <Route size={22} />, value: '3000+', label: 'Routes Covered' },
    { icon: <Star size={22} />, value: '4.8★', label: 'Average Rating' },
];

const HomePage = () => {
    const navigate = useNavigate();

    const handleRouteClick = (fromCode, toCode) => {
        navigate(`/search?from=${fromCode}&to=${toCode}&mode=bus`);
    };

    return (
        <div className="flex flex-col">

            {/* ── HERO ── */}
            <section className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: 560 }}>
                <div className="absolute inset-0" style={{ background: '#0a1628' }} />
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                {/* Blue gradient overlay */}
                <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(135deg, rgba(26,86,219,0.65) 0%, rgba(10,22,40,0.7) 60%, rgba(13,148,136,0.25) 100%)' }}
                />

                <div className="relative z-10 container mx-auto px-6 py-16 text-center">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 text-white text-xs font-semibold px-4 py-2 rounded-full mb-5"
                        style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
                    >
                        <Bus size={13} style={{ color: '#5eead4' }} />
                        <span>India's Fastest Bus Booking Platform</span>
                        <span style={{ color: '#ffd700' }} className="font-bold">★ 4.9</span>
                    </div>

                    <h1
                        className="text-4xl md:text-6xl font-extrabold text-white mb-3 leading-tight"
                        style={{ fontFamily: 'Poppins, sans-serif', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
                    >
                        Book Bus Tickets{' '}
                        <span style={{ color: '#5eead4' }}>Online</span>
                    </h1>
                    <p className="text-base md:text-lg mb-2" style={{ color: 'rgba(255,255,255,0.75)' }}>
                        Delhi • Mumbai • Bangalore • Chennai • Hyderabad • Kolkata • Kochi
                    </p>
                    <p className="text-sm mb-10" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        3000+ routes · 500+ operators · Instant confirmation
                    </p>
                    <SearchWidget />
                </div>
            </section>

            {/* ── OFFERS STRIP ── */}
            <section style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
                <div className="flex overflow-x-auto gap-0 no-scrollbar">
                    {offers.map((o, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-3 px-6 py-3.5 whitespace-nowrap border-r border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors shrink-0"
                        >
                            <CheckCircle2 size={16} style={{ color: o.color, flexShrink: 0 }} />
                            <div>
                                <p className="text-xs font-bold" style={{ color: o.color }}>{o.label}</p>
                                <p className="text-xs text-gray-400">{o.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── POPULAR ROUTES ── */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-between mb-7">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-8 rounded-full" style={{ background: '#1a56db' }} />
                            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                Popular Routes
                            </h2>
                        </div>
                        <button
                            onClick={() => navigate('/search')}
                            className="text-sm font-semibold flex items-center gap-1 transition-colors hover:underline"
                            style={{ color: '#1a56db' }}
                        >
                            View All <ArrowRight size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {popularRoutes.map((r, i) => (
                            <div
                                key={i}
                                onClick={() => handleRouteClick(r.fromCode, r.toCode)}
                                className="group relative bg-white rounded-xl border cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                                style={{ borderColor: '#e5e7eb' }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = '#1a56db'}
                                onMouseLeave={e => e.currentTarget.style.borderColor = '#e5e7eb'}
                            >
                                <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #1a56db, #0d9488)' }} />
                                <div className="p-4">
                                    <div className="flex items-start gap-1.5 mb-3">
                                        <MapPin size={11} className="mt-0.5 shrink-0" style={{ color: '#1a56db' }} />
                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular</span>
                                    </div>
                                    <div className="flex flex-col gap-1 mb-3">
                                        <span className="font-bold text-gray-900 text-sm leading-tight">{r.from}</span>
                                        <ArrowRight size={13} style={{ color: '#1a56db' }} />
                                        <span className="font-bold text-gray-900 text-sm leading-tight">{r.to}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-extrabold" style={{ color: '#1a56db' }}>{r.price}</span>
                                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{r.duration}</span>
                                    </div>
                                    <div
                                        className="mt-2 text-xs font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                        style={{ color: '#1a56db' }}
                                    >
                                        Search buses <ArrowRight size={11} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── STATS ── */}
            <section style={{ background: '#1a56db' }}>
                <div className="container mx-auto px-6 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((s, i) => (
                            <div key={i} className="text-center">
                                <div className="flex justify-center mb-2 opacity-80 text-white">{s.icon}</div>
                                <p className="text-3xl font-extrabold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>{s.value}</p>
                                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ── */}
            <section className="py-14" style={{ background: '#f5f8ff' }}>
                <div className="container mx-auto px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Why Choose BharatTravels?
                        </h2>
                        <p className="text-gray-500 text-sm">The smarter, safer way to travel across India</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300"
                                    style={{ background: f.bg }}
                                >
                                    {f.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>{f.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA STRIP ── */}
            <section
                className="py-14"
                style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a56db 50%, #0d9488 100%)' }}
            >
                <div className="container mx-auto px-6 text-center">
                    <Bus size={36} className="text-white/60 mx-auto mb-4" />
                    <h2 className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Ready to Hit the Road?
                    </h2>
                    <p className="mb-7 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        Thousands of routes. Lakhs of happy passengers. Book in seconds.
                    </p>
                    <a
                        href="/search"
                        className="inline-flex items-center gap-2 font-bold px-8 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
                        style={{ background: '#fff', color: '#1a56db' }}
                    >
                        <Bus size={18} />
                        Search Buses Now
                    </a>
                </div>
            </section>

        </div>
    );
};

export { HomePage };
