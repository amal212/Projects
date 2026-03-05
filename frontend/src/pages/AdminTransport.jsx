import React, { useState, useEffect, useCallback } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../utils/api';
import { Plus, Trash2, Edit2, X, Check, Loader2, Bus, MapPin } from 'lucide-react';
import './AdminTransport.css';

export const AdminTransport = () => {
    const { logAdminAction } = useAdmin();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('stations');
    const [showTripForm, setShowTripForm] = useState(false);

    // ── Data ───────────────────────────────────────────────────────────────
    const [stations, setStations] = useState([]);
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // ── Form states ────────────────────────────────────────────────────────
    const [newStation, setNewStation] = useState({ code: '', name: '', type: 'bus' });
    const [editingTrip, setEditingTrip] = useState(null);
    const [tripForm, setTripForm] = useState({
        tripId: '', from: '', to: '', departureTime: '', arrivalTime: '',
        operator: '', price: '', seatsAvailable: '', class: 'Sleeper',
        busType: '', boardingPoint: '', duration: ''
    });
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [searchTrip, setSearchTrip] = useState('');

    // ── Load from Atlas ────────────────────────────────────────────────────
    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [stationsData, tripsData] = await Promise.all([
                apiFetch('/api/stations'),
                apiFetch('/api/trips'),
            ]);
            setStations(stationsData);
            setTrips(tripsData.map(t => ({ ...t, id: t.tripId })));
        } catch (err) {
            showMsg('Failed to load data: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    const showMsg = (msg, type = 'success') => {
        setMessage(msg);
        setMessageType(type);
        setTimeout(() => setMessage(''), 4000);
    };

    // ── Station CRUD ───────────────────────────────────────────────────────
    const handleAddStation = async (e) => {
        e.preventDefault();
        if (!newStation.code || !newStation.name) { showMsg('Please fill all fields', 'error'); return; }
        setSaving(true);
        try {
            const created = await apiFetch('/api/stations', {
                method: 'POST',
                body: JSON.stringify({ ...newStation, code: newStation.code.toUpperCase(), active: true }),
            });
            setStations(prev => [...prev, created]);
            await logAdminAction('ADD_STATION', { code: created.code, name: created.name }, user?.email);
            showMsg(`Station "${created.name}" added to Atlas`);
            setNewStation({ code: '', name: '', type: 'bus' });
        } catch (err) {
            showMsg(err.message, 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleToggleStation = async (code) => {
        setSaving(true);
        try {
            const updated = await apiFetch(`/api/stations/${code}/toggle`, { method: 'PATCH' });
            setStations(prev => prev.map(s => s.code === code ? updated : s));
            await logAdminAction(updated.active ? 'ADD_STATION' : 'STOP_STATION', { code }, user?.email);
            showMsg(`Station ${code} ${updated.active ? 'activated' : 'deactivated'}`);
        } catch (err) {
            showMsg(err.message, 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteStation = async (code) => {
        if (!window.confirm(`Delete station ${code}?`)) return;
        setSaving(true);
        try {
            await apiFetch(`/api/stations/${code}`, { method: 'DELETE' });
            setStations(prev => prev.filter(s => s.code !== code));
            await logAdminAction('DELETE_STATION', { code }, user?.email);
            showMsg(`Station ${code} deleted from Atlas`);
        } catch (err) {
            showMsg(err.message, 'error');
        } finally {
            setSaving(false);
        }
    };

    // ── Trip CRUD ──────────────────────────────────────────────────────────
    const resetTripForm = () => {
        setTripForm({
            tripId: '', from: '', to: '', departureTime: '', arrivalTime: '',
            operator: '', price: '', seatsAvailable: '', class: 'Sleeper', busType: '', boardingPoint: '', duration: ''
        });
        setEditingTrip(null);
        setShowTripForm(false);
    };

    const handleAddTrip = async (e) => {
        e.preventDefault();
        const required = ['tripId', 'from', 'to', 'departureTime', 'arrivalTime', 'operator', 'price', 'seatsAvailable'];
        if (required.some(k => !tripForm[k])) { showMsg('Please fill all required fields (*)', 'error'); return; }
        setSaving(true);
        try {
            const payload = {
                ...tripForm, from: tripForm.from.toUpperCase(), to: tripForm.to.toUpperCase(),
                price: Number(tripForm.price), seatsAvailable: Number(tripForm.seatsAvailable), type: 'bus'
            };

            if (editingTrip) {
                const updated = await apiFetch(`/api/trips/${editingTrip.tripId}`, {
                    method: 'PUT', body: JSON.stringify(payload),
                });
                setTrips(prev => prev.map(t => t.tripId === editingTrip.tripId ? { ...updated, id: updated.tripId } : t));
                await logAdminAction('EDIT_BUS_TIMING', { tripId: updated.tripId }, user?.email);
                showMsg(`Trip ${updated.tripId} updated in Atlas`);
            } else {
                const created = await apiFetch('/api/trips', { method: 'POST', body: JSON.stringify(payload) });
                setTrips(prev => [...prev, { ...created, id: created.tripId }]);
                await logAdminAction('ADD_BUS_TRIP', { tripId: created.tripId }, user?.email);
                showMsg(`Trip ${created.tripId} added to Atlas`);
            }
            resetTripForm();
        } catch (err) {
            showMsg(err.message, 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleEditTrip = (trip) => {
        setEditingTrip(trip);
        setTripForm({
            tripId: trip.tripId, from: trip.from, to: trip.to,
            departureTime: trip.departureTime, arrivalTime: trip.arrivalTime,
            operator: trip.operator, price: trip.price, seatsAvailable: trip.seatsAvailable,
            class: trip.class || 'Sleeper', busType: trip.busType || '', boardingPoint: trip.boardingPoint || '',
            duration: trip.duration || '',
        });
        setShowTripForm(true);
        setActiveTab('trips');
        // scroll to form
        setTimeout(() => document.getElementById('trip-form-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
    };

    const handleDeleteTrip = async (tripId) => {
        if (!window.confirm(`Delete trip ${tripId}?`)) return;
        setSaving(true);
        try {
            await apiFetch(`/api/trips/${tripId}`, { method: 'DELETE' });
            setTrips(prev => prev.filter(t => t.tripId !== tripId));
            await logAdminAction('DELETE_BUS_TRIP', { tripId }, user?.email);
            showMsg(`Trip ${tripId} deleted from Atlas`);
        } catch (err) {
            showMsg(err.message, 'error');
        } finally {
            setSaving(false);
        }
    };

    const filteredTrips = trips.filter(t =>
        searchTrip === '' ||
        t.tripId?.toLowerCase().includes(searchTrip.toLowerCase()) ||
        t.from?.toLowerCase().includes(searchTrip.toLowerCase()) ||
        t.to?.toLowerCase().includes(searchTrip.toLowerCase()) ||
        t.operator?.toLowerCase().includes(searchTrip.toLowerCase())
    );

    if (loading) {
        return (
            <div className="admin-transport">
                <div className="flex justify-center items-center py-20">
                    <Loader2 className="h-10 w-10 animate-spin" style={{ color: '#2d4f6c' }} />
                    <span className="ml-3" style={{ color: '#6a9cbd' }}>Loading data from Atlas...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-transport">
            <div className="admin-header">
                <h1>🚌 Transport Management</h1>
                <p className="admin-subtitle">
                    Manage stations and bus trips — synced to MongoDB Atlas
                    &nbsp;| {stations.length} stations · {trips.length} trips
                </p>
            </div>

            {message && (
                <div className={`alert alert-${messageType}`}>
                    {message}
                    <button className="alert-close" onClick={() => setMessage('')}>×</button>
                </div>
            )}

            {/* Tabs */}
            <div className="transport-tabs">
                {['stations', 'trips'].map(tab => (
                    <button key={tab}
                        className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => { setActiveTab(tab); if (tab !== 'trips') resetTripForm(); }}>
                        {tab === 'stations' ? '🗺️ Stations' : '🚌 Bus Trips'}
                    </button>
                ))}
            </div>

            {/* ── STATIONS TAB ─────────────────────────────────────────── */}
            {activeTab === 'stations' && (
                <div className="tab-content">
                    {/* Add Station Form */}
                    <div className="form-section">
                        <h2>Add New Station</h2>
                        <form onSubmit={handleAddStation} className="transport-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Station Code *</label>
                                    <input type="text" maxLength={5}
                                        value={newStation.code}
                                        onChange={(e) => setNewStation({ ...newStation, code: e.target.value.toUpperCase() })}
                                        placeholder="e.g. DEL" />
                                </div>
                                <div className="form-group">
                                    <label>Station Name *</label>
                                    <input type="text"
                                        value={newStation.name}
                                        onChange={(e) => setNewStation({ ...newStation, name: e.target.value })}
                                        placeholder="e.g. New Delhi" />
                                </div>
                                <div className="form-group">
                                    <label>Type</label>
                                    <select value={newStation.type}
                                        onChange={(e) => setNewStation({ ...newStation, type: e.target.value })}>
                                        <option value="bus">Bus</option>
                                        <option value="both">Both</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ justifyContent: 'flex-end' }}>
                                    <label>&nbsp;</label>
                                    <button type="submit" className="btn-primary" disabled={saving}>
                                        <Plus size={16} />
                                        {saving ? 'Saving...' : 'Add Station'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Stations List */}
                    <div className="form-section">
                        <h2>Stations in Atlas ({stations.length})</h2>
                        <div className="stations-grid">
                            {stations.map(station => (
                                <div key={station.code} className={`station-card ${station.active ? '' : 'inactive'}`}>
                                    <div className="station-info">
                                        <div className="station-code">{station.code}</div>
                                        <div className="station-name">{station.name}</div>
                                        <span className={`status-badge ${station.active ? 'active' : 'inactive'}`}>
                                            {station.active ? '● Active' : '● Inactive'}
                                        </span>
                                    </div>
                                    <div className="station-actions">
                                        <button
                                            className={`btn-toggle ${station.active ? 'stop' : 'activate'}`}
                                            onClick={() => handleToggleStation(station.code)} disabled={saving}>
                                            {station.active ? 'Deactivate' : 'Activate'}
                                        </button>
                                        <button className="btn-danger"
                                            onClick={() => handleDeleteStation(station.code)} disabled={saving}>
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── TRIPS TAB ────────────────────────────────────────────── */}
            {activeTab === 'trips' && (
                <div className="tab-content">

                    {/* Prominent Add Bus Button (shown when form is hidden) */}
                    {!showTripForm && (
                        <div style={{ marginBottom: '1.5rem' }}>
                            <button
                                className="btn-primary"
                                style={{ fontSize: '1rem', padding: '0.9rem 2.5rem' }}
                                onClick={() => { setEditingTrip(null); setShowTripForm(true); }}
                            >
                                <Plus size={20} />
                                Add New Bus Trip
                            </button>
                        </div>
                    )}

                    {/* Add / Edit Trip Form */}
                    {showTripForm && (
                        <div className="form-section" id="trip-form-section">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <h2 style={{ margin: 0 }}>
                                    {editingTrip ? `✏️ Edit Trip — ${editingTrip.tripId}` : '➕ Add New Bus Trip'}
                                </h2>
                                <button className="btn-secondary" onClick={resetTripForm} style={{ padding: '0.5rem 1rem' }}>
                                    <X size={15} /> Cancel
                                </button>
                            </div>
                            <form onSubmit={handleAddTrip} className="bus-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Trip ID *</label>
                                        <input type="text" value={tripForm.tripId}
                                            onChange={(e) => setTripForm({ ...tripForm, tripId: e.target.value })}
                                            placeholder="e.g. T999" disabled={!!editingTrip} />
                                    </div>
                                    <div className="form-group">
                                        <label>From (City Code) *</label>
                                        <input type="text" value={tripForm.from}
                                            onChange={(e) => setTripForm({ ...tripForm, from: e.target.value.toUpperCase() })}
                                            placeholder="DEL" />
                                    </div>
                                    <div className="form-group">
                                        <label>To (City Code) *</label>
                                        <input type="text" value={tripForm.to}
                                            onChange={(e) => setTripForm({ ...tripForm, to: e.target.value.toUpperCase() })}
                                            placeholder="BOM" />
                                    </div>
                                    <div className="form-group">
                                        <label>Operator Name *</label>
                                        <input type="text" value={tripForm.operator}
                                            onChange={(e) => setTripForm({ ...tripForm, operator: e.target.value })}
                                            placeholder="Ashok Travels" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Departure Time *</label>
                                        <input type="text" value={tripForm.departureTime}
                                            onChange={(e) => setTripForm({ ...tripForm, departureTime: e.target.value })}
                                            placeholder="08:00 AM" />
                                    </div>
                                    <div className="form-group">
                                        <label>Arrival Time *</label>
                                        <input type="text" value={tripForm.arrivalTime}
                                            onChange={(e) => setTripForm({ ...tripForm, arrivalTime: e.target.value })}
                                            placeholder="10:30 PM" />
                                    </div>
                                    <div className="form-group">
                                        <label>Duration</label>
                                        <input type="text" value={tripForm.duration}
                                            onChange={(e) => setTripForm({ ...tripForm, duration: e.target.value })}
                                            placeholder="14h 30m" />
                                    </div>
                                    <div className="form-group">
                                        <label>Bus Type</label>
                                        <input type="text" value={tripForm.busType}
                                            onChange={(e) => setTripForm({ ...tripForm, busType: e.target.value })}
                                            placeholder="AC Sleeper / Volvo" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Price (₹) *</label>
                                        <input type="number" value={tripForm.price}
                                            onChange={(e) => setTripForm({ ...tripForm, price: e.target.value })}
                                            placeholder="1200" />
                                    </div>
                                    <div className="form-group">
                                        <label>Seats Available *</label>
                                        <input type="number" value={tripForm.seatsAvailable}
                                            onChange={(e) => setTripForm({ ...tripForm, seatsAvailable: e.target.value })}
                                            placeholder="52" />
                                    </div>
                                    <div className="form-group">
                                        <label>Class</label>
                                        <select value={tripForm.class}
                                            onChange={(e) => setTripForm({ ...tripForm, class: e.target.value })}>
                                            {['Sleeper', 'Seater', 'Premium', 'Standard', 'Business', 'AC'].map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Boarding Point</label>
                                        <input type="text" value={tripForm.boardingPoint}
                                            onChange={(e) => setTripForm({ ...tripForm, boardingPoint: e.target.value })}
                                            placeholder="New Delhi Bus Stand" />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="submit" className="btn-primary" disabled={saving}>
                                        <Check size={16} />
                                        {saving ? 'Saving to Atlas...' : editingTrip ? 'Update Trip' : 'Add Bus Trip'}
                                    </button>
                                    <button type="button" className="btn-secondary" onClick={resetTripForm}>
                                        <X size={16} />
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Trips Table */}
                    <div className="form-section">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                            <h2 style={{ margin: 0 }}>Bus Trips in Atlas ({trips.length})</h2>
                            <input type="text" placeholder="Search by route, operator, ID..."
                                value={searchTrip}
                                onChange={(e) => setSearchTrip(e.target.value)}
                                className="search-input"
                                style={{ maxWidth: 280 }} />
                        </div>

                        <div className="trips-table">
                            <div className="table-header" style={{ gridTemplateColumns: '0.8fr 1fr 1.4fr 1fr 1fr 0.7fr 0.6fr 0.4fr 0.8fr' }}>
                                <div>ID</div>
                                <div>Route</div>
                                <div>Operator</div>
                                <div>Departure</div>
                                <div>Arrival</div>
                                <div>Price</div>
                                <div>Seats</div>
                                <div>Class</div>
                                <div>Actions</div>
                            </div>
                            {filteredTrips.length === 0 ? (
                                <div className="empty-state">
                                    <Bus size={32} style={{ color: '#93c4e5', marginBottom: 8 }} />
                                    <p>No bus trips found. Click "Add New Bus Trip" to get started.</p>
                                </div>
                            ) : (
                                filteredTrips.map(trip => (
                                    <div key={trip.tripId} className="table-row" style={{ gridTemplateColumns: '0.8fr 1fr 1.4fr 1fr 1fr 0.7fr 0.6fr 0.4fr 0.8fr' }}>
                                        <div style={{ fontWeight: 700, color: '#2d4f6c' }}>{trip.tripId}</div>
                                        <div>
                                            <span className="route-badge">{trip.from} → {trip.to}</span>
                                        </div>
                                        <div className="col-operator">{trip.operator}</div>
                                        <div style={{ fontWeight: 600 }}>{trip.departureTime}</div>
                                        <div style={{ fontWeight: 600 }}>{trip.arrivalTime}</div>
                                        <div style={{ fontWeight: 700, color: '#1a56db' }}>₹{trip.price}</div>
                                        <div>{trip.seatsAvailable}</div>
                                        <div><span className="detail-badge">{trip.class}</span></div>
                                        <div className="col-actions">
                                            <button className="btn-edit" onClick={() => handleEditTrip(trip)} title="Edit">
                                                <Edit2 size={14} />
                                            </button>
                                            <button className="btn-danger" onClick={() => handleDeleteTrip(trip.tripId)} title="Delete" style={{ padding: '0.45rem 0.65rem' }}>
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
