import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bus, UserPlus, LogIn, MapPin, Star, Shield, Zap } from 'lucide-react';

const highlights = [
    { icon: <Zap size={16} />, text: 'Book in under 60 seconds' },
    { icon: <Shield size={16} />, text: 'Secure & verified operators' },
    { icon: <Star size={16} />, text: 'Rated 4.9 by 1M+ travellers' },
    { icon: <MapPin size={16} />, text: '3000+ routes across India' },
];

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        if (!isLogin && password !== confirmPassword) {
            setError('Passwords do not match');
            setIsLoading(false);
            return;
        }

        let result;
        if (isLogin) {
            result = await login(email, password);
        } else {
            result = await register(name, email, password);
        }

        if (result.success) {
            navigate(from, { replace: true });
        } else {
            setError(result.message);
            setIsLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="min-h-screen flex" style={{ background: '#f5f8ff' }}>

            {/* LEFT: Brand panel */}
            <div
                className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
                style={{ background: 'linear-gradient(150deg, #0a1628 0%, #1e3a8a 40%, #1a56db 100%)' }}
            >
                {/* Bus image overlay */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                {/* Teal glow */}
                <div
                    className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-20"
                    style={{ background: '#0d9488' }}
                />

                {/* Logo */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                        <Bus size={22} style={{ color: '#1a56db' }} />
                    </div>
                    <span className="text-white text-2xl font-extrabold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Bharat<span style={{ color: '#5eead4' }}>Travels</span>
                    </span>
                </div>

                {/* Middle */}
                <div className="relative z-10 space-y-8">
                    <div>
                        <h2 className="text-4xl font-extrabold text-white mb-3 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            India's Fastest<br />Bus Booking<br />Platform
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>
                            Safe, comfortable rides to 500+ destinations.
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {highlights.map((h, i) => (
                            <li key={i} className="flex items-center gap-3" style={{ color: 'rgba(255,255,255,0.85)' }}>
                                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                                    {h.icon}
                                </div>
                                <span className="text-sm font-medium">{h.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Bottom badge */}
                <div className="relative z-10">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                        style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.2)' }}
                    >
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        Trusted by 1,00,000+ travellers across India
                    </div>
                </div>
            </div>

            {/* RIGHT: Form panel */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#1a56db' }}>
                            <Bus size={18} className="text-white" />
                        </div>
                        <span className="text-xl font-extrabold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Bharat<span style={{ color: '#1a56db' }}>Travels</span>
                        </span>
                    </div>

                    {/* Tab switcher */}
                    <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
                        <button
                            onClick={() => !isLogin && toggleMode()}
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                            style={isLogin ? { background: '#fff', color: '#1a56db', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' } : { color: '#9ca3af' }}
                        >
                            <LogIn size={15} />
                            Sign In
                        </button>
                        <button
                            onClick={() => isLogin && toggleMode()}
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                            style={!isLogin ? { background: '#fff', color: '#1a56db', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' } : { color: '#9ca3af' }}
                        >
                            <UserPlus size={15} />
                            Sign Up
                        </button>
                    </div>

                    {/* Form card */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7">
                        <h1 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            {isLogin ? 'Welcome Back!' : 'Create Account'}
                        </h1>
                        <p className="text-sm text-gray-400 mb-6">
                            {isLogin ? 'Sign in to access your bookings' : 'Join thousands of happy travellers'}
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isLogin && (
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        required={!isLogin}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium outline-none transition-all"
                                        style={{ '--tw-ring-color': '#1a56db' }}
                                        onFocus={e => e.target.style.borderColor = '#1a56db'}
                                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium outline-none transition-all"
                                    onFocus={e => e.target.style.borderColor = '#1a56db'}
                                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium outline-none transition-all"
                                    onFocus={e => e.target.style.borderColor = '#1a56db'}
                                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                />
                            </div>
                            {!isLogin && (
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Confirm Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        required={!isLogin}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium outline-none transition-all"
                                        onFocus={e => e.target.style.borderColor = '#1a56db'}
                                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                    />
                                </div>
                            )}

                            {error && (
                                <div className="text-sm text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.01] mt-2 flex items-center justify-center gap-2"
                                style={{ background: 'linear-gradient(135deg, #1a56db, #1e3a8a)', boxShadow: '0 4px 20px rgba(26,86,219,0.35)' }}
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Please wait…
                                    </span>
                                ) : isLogin ? (
                                    <><LogIn size={16} /> Sign In</>
                                ) : (
                                    <><UserPlus size={16} /> Create Account</>
                                )}
                            </button>
                        </form>
                    </div>

                    <p className="text-center text-xs text-gray-400 mt-5">
                        By continuing, you agree to our{' '}
                        <a href="#" className="underline" style={{ color: '#1a56db' }}>Terms</a> &{' '}
                        <a href="#" className="underline" style={{ color: '#1a56db' }}>Privacy Policy</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export { LoginPage };
