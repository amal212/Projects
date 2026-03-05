import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bus, User, Settings, ChevronDown, LogOut, Phone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAdminOpen, setIsAdminOpen] = useState(false);
    const [isUserOpen, setIsUserOpen] = useState(false);
    const adminRef = useRef(null);
    const userRef = useRef(null);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const isActive = (path) => location.pathname === path;
    const isAdmin = user && ['admin', 'super_admin', 'operator'].includes(user.role);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (adminRef.current && !adminRef.current.contains(e.target)) setIsAdminOpen(false);
            if (userRef.current && !userRef.current.contains(e.target)) setIsUserOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
        setIsAdminOpen(false);
        setIsUserOpen(false);
    }, [location.pathname]);

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Bus Tickets', path: '/search' },
        { label: 'My Bookings', path: '/bookings' },
        { label: 'Stops', path: '/stops' },
        { label: 'Contact', path: '/contact' },
    ];

    const adminItems = [
        { label: '📊 Dashboard & Logs', path: '/admin' },
        { label: '👥 Manage Users', path: '/admin/users' },
        { label: '🚌 Transport Management', path: '/admin/transport' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full shadow-md" style={{ background: '#1a56db' }}>
            {/* Top bar */}
            <div className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs" style={{ background: '#1e3a8a', color: 'rgba(255,255,255,0.8)' }}>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                        <Phone size={10} />
                        Helpline: 1800-123-4567
                    </span>
                    <span>|</span>
                    <span>24/7 Customer Support</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>🇮🇳 India's Largest Bus Booking Platform</span>
                </div>
            </div>

            {/* Main navbar */}
            <div className="container mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 text-white font-bold text-xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-inner">
                        <Bus size={18} style={{ color: '#1a56db' }} />
                    </div>
                    <span className="tracking-tight">
                        Bharat<span style={{ color: '#5eead4' }}>Travels</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-all duration-200 ${isActive(item.path)
                                    ? 'text-white bg-white/20 font-semibold'
                                    : 'text-white/90 hover:text-white hover:bg-white/15'
                                }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Auth Section — Desktop */}
                <div className="hidden md:flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            {/* Admin Dropdown */}
                            {isAdmin && (
                                <div className="relative" ref={adminRef}>
                                    <button
                                        onClick={() => setIsAdminOpen(v => !v)}
                                        className="flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-md transition-all duration-200"
                                    >
                                        <Settings size={14} />
                                        Admin
                                        <ChevronDown size={12} className={`transition-transform ${isAdminOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {isAdminOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-1 z-50 overflow-hidden">
                                            {adminItems.map((item) => (
                                                <Link
                                                    key={item.path}
                                                    to={item.path}
                                                    className={`flex items-center px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 ${isActive(item.path) ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700'}`}
                                                    onClick={() => setIsAdminOpen(false)}
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* User dropdown */}
                            <div className="relative" ref={userRef}>
                                <button
                                    onClick={() => setIsUserOpen(v => !v)}
                                    className="flex items-center gap-2 text-sm font-medium text-white bg-white/20 hover:bg-white/30 pl-2 pr-3 py-1.5 rounded-full transition-all duration-200"
                                >
                                    <div className="w-6 h-6 bg-teal-400 rounded-full flex items-center justify-center text-xs font-bold text-gray-900">
                                        {user.name?.charAt(0).toUpperCase()}
                                    </div>
                                    {user.name?.split(' ')[0]}
                                    <ChevronDown size={12} className={`transition-transform ${isUserOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isUserOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-1 z-50 overflow-hidden">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-xs text-gray-400">Signed in as</p>
                                            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                                        </div>
                                        <button
                                            onClick={() => { logout(); setIsUserOpen(false); }}
                                            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-blue-600 hover:bg-blue-50 transition-colors"
                                        >
                                            <LogOut size={14} />
                                            Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="text-sm font-semibold bg-white px-5 py-2 rounded-full transition-all duration-200 hover:bg-blue-50 hover:shadow-md"
                            style={{ color: '#1a56db' }}
                        >
                            Login / Sign Up
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden p-2 text-white hover:bg-white/20 rounded-lg transition-colors" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Nav Drawer */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t-2 shadow-xl" style={{ borderColor: '#1a56db' }}>
                    <nav className="flex flex-col p-4 gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-sm font-medium px-4 py-3 rounded-lg transition-colors ${isActive(item.path) ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        {user ? (
                            <div className="pt-3 mt-3 border-t border-gray-100 space-y-1">
                                <p className="text-xs text-gray-400 px-4 mb-2">Signed in as <strong className="text-gray-700">{user.name}</strong></p>
                                {isAdmin && adminItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                                <button
                                    onClick={() => { logout(); setIsMenuOpen(false); }}
                                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    <LogOut size={14} />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="mt-3 block text-center font-semibold py-3 px-4 rounded-xl text-white text-sm"
                                style={{ background: '#1a56db' }}
                            >
                                Login / Sign Up
                            </Link>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export { Header };
