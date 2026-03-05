import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TripCard } from '../components/trips/TripCard';
import { SearchWidget } from '../components/trips/SearchWidget';
import { apiFetch } from '../utils/api';
import { trips as mockTrips } from '../data/mockData';
import { Loader2, Bus, ArrowRight, SlidersHorizontal } from 'lucide-react';

const SearchTripsPage = () => {
    const [searchParams] = useSearchParams();
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const fetchTrips = async () => {
            try {
                if (from && to) {
                    const url = `/api/trips?from=${from}&to=${to}&type=bus`;
                    const data = await apiFetch(url);
                    setResults(data.map(t => ({ ...t, id: t.tripId })));
                } else {
                    setResults([]);
                }
            } catch (err) {
                console.warn('Backend unavailable, using local data.');
                if (from && to) {
                    const filtered = mockTrips.filter(
                        t => t.from === from && t.to === to && t.type === 'bus'
                    );
                    setResults(filtered);
                } else {
                    setResults([]);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchTrips();
    }, [from, to]);

    return (
        <div className="space-y-5">
            {/* Search bar */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
                <SearchWidget />
            </div>

            {/* Route Banner */}
            {from && to && (
                <div
                    className="rounded-xl p-4 flex items-center justify-between flex-wrap gap-3"
                    style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)', color: '#fff' }}
                >
                    <div className="flex items-center gap-3 font-extrabold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">{from}</span>
                        <ArrowRight style={{ color: '#5eead4' }} size={20} />
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">{to}</span>
                    </div>
                    {results.length > 0 && !loading && (
                        <span className="bg-white/20 text-sm font-semibold px-3 py-1.5 rounded-full">
                            {results.length} bus{results.length > 1 ? 'es' : ''} found
                        </span>
                    )}
                </div>
            )}

            {/* Sort/Filter row */}
            {!loading && results.length > 0 && (
                <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 px-4 py-3">
                    <p className="text-sm text-gray-500">
                        Showing <span className="font-bold text-gray-900">{results.length}</span> buses
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Sort by:</span>
                        <button className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ background: '#1a56db' }}>
                            Departure
                        </button>
                        <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                            Price
                        </button>
                        <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-1">
                            <SlidersHorizontal size={11} /> Filters
                        </button>
                    </div>
                </div>
            )}

            {/* Results */}
            <div className="space-y-4">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white rounded-2xl border border-gray-200">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                            style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)' }}
                        >
                            <Loader2 className="h-8 w-8 animate-spin text-white" />
                        </div>
                        <p className="text-gray-500 font-medium">Searching best buses for you…</p>
                    </div>
                ) : results.length > 0 ? (
                    <div className="grid gap-4">
                        {results.map(trip => (
                            <TripCard key={trip.tripId} trip={trip} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-blue-200 text-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center">
                            <Bus size={28} style={{ color: '#1a56db' }} />
                        </div>
                        <div>
                            <p className="text-gray-800 text-lg font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>No buses found</p>
                            <p className="text-sm text-gray-400 mt-1 max-w-xs">
                                Try a different route, like <strong>DEL → BOM</strong> or <strong>BLR → HYD</strong>.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export { SearchTripsPage };
