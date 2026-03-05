import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stations } from '../../data/mockData';
import { Search, MapPin, ArrowLeftRight, Calendar } from 'lucide-react';

const SearchWidget = ({ className }) => {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const navigate = useNavigate();

    const today = new Date().toISOString().split('T')[0];

    const handleSearch = (e) => {
        e.preventDefault();
        if (from && to) {
            navigate(`/search?from=${from}&to=${to}&mode=bus${date ? `&date=${date}` : ''}`);
        }
    };

    const handleSwap = () => {
        const tmp = from;
        setFrom(to);
        setTo(tmp);
    };

    return (
        <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-auto overflow-hidden ${className}`}
            style={{ border: '1px solid rgba(255,255,255,0.8)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
        >
            <div className="px-6 pt-5 pb-4">
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#1a56db' }}>
                    🚌 Search Bus Tickets
                </p>

                <form onSubmit={handleSearch}>
                    <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-end">

                        {/* FROM */}
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">From</label>
                            <div
                                className="flex items-center gap-2 rounded-xl px-3 py-3 transition-all duration-200"
                                style={{ border: '2px solid #e5e7eb', background: '#fafafa' }}
                            >
                                <MapPin size={16} style={{ color: '#1a56db', flexShrink: 0 }} />
                                <select
                                    className="w-full bg-transparent outline-none text-gray-900 font-semibold text-sm"
                                    value={from}
                                    onChange={(e) => setFrom(e.target.value)}
                                    required
                                >
                                    <option value="">Select City</option>
                                    {stations.map(s => (
                                        <option key={s.code} value={s.code}>{s.name} ({s.code})</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* SWAP */}
                        <div className="hidden md:flex items-end pb-3">
                            <button
                                type="button"
                                onClick={handleSwap}
                                className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 hover:scale-110"
                                style={{ border: '2px solid #1a56db', color: '#1a56db', background: '#eff6ff' }}
                            >
                                <ArrowLeftRight size={16} />
                            </button>
                        </div>

                        {/* TO */}
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">To</label>
                            <div
                                className="flex items-center gap-2 rounded-xl px-3 py-3 transition-all duration-200"
                                style={{ border: '2px solid #e5e7eb', background: '#fafafa' }}
                            >
                                <MapPin size={16} style={{ color: '#1a56db', flexShrink: 0 }} />
                                <select
                                    className="w-full bg-transparent outline-none text-gray-900 font-semibold text-sm"
                                    value={to}
                                    onChange={(e) => setTo(e.target.value)}
                                    required
                                >
                                    <option value="">Select City</option>
                                    {stations.map(s => (
                                        <option key={s.code} value={s.code}>{s.name} ({s.code})</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* DATE */}
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Date of Journey</label>
                            <div
                                className="flex items-center gap-2 rounded-xl px-3 py-3 transition-all duration-200"
                                style={{ border: '2px solid #e5e7eb', background: '#fafafa' }}
                            >
                                <Calendar size={16} style={{ color: '#1a56db', flexShrink: 0 }} />
                                <input
                                    type="date"
                                    className="w-full bg-transparent outline-none text-gray-900 font-semibold text-sm"
                                    value={date}
                                    min={today}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* SEARCH BUTTON */}
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-white rounded-xl transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-lg whitespace-nowrap"
                            style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)', boxShadow: '0 4px 20px rgba(26,86,219,0.4)' }}
                        >
                            <Search size={18} />
                            SEARCH BUSES
                        </button>
                    </div>
                </form>
            </div>

            {/* Bottom info bar */}
            <div className="px-6 py-2.5 border-t text-xs flex flex-wrap gap-4" style={{ background: '#f0f7ff', borderColor: '#bfdbfe' }}>
                <span style={{ color: '#1a56db' }}>✓ <span className="text-gray-500">Free cancellation available</span></span>
                <span style={{ color: '#1a56db' }}>✓ <span className="text-gray-500">Instant e-ticket</span></span>
                <span style={{ color: '#1a56db' }}>✓ <span className="text-gray-500">3000+ routes</span></span>
            </div>
        </div>
    );
};

export { SearchWidget };
