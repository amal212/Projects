import React from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { Header } from './common/Header';
import { Footer } from './common/Footer';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

const Layout = () => {
    const { user, loading } = useAuth();
    const location = useLocation();

    const isHome = location.pathname === '/';
    const isLogin = location.pathname === '/login';

    if (loading) {
        return (
            <div className="h-screen w-screen flex items-center justify-center" style={{ background: '#fff' }}>
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: '#d31f2a' }}>
                        <Loader2 className="h-6 w-6 animate-spin text-white" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Loading BharatTravels…</p>
                </div>
            </div>
        );
    }

    // If not logged in and not on login page, redirect to login
    if (!user && !isLogin) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return (
        <div className="min-h-screen flex flex-col" style={{ background: '#f5f5f5' }}>
            {!isLogin && <Header />}
            {isHome ? (
                <main className="flex-1 w-full">
                    <Outlet />
                </main>
            ) : (
                <main className={`flex-1 w-full ${!isLogin ? 'max-w-7xl mx-auto p-4 md:px-6 md:py-8' : ''}`}>
                    <Outlet />
                </main>
            )}
            {!isLogin && <Footer />}
        </div>
    );
};

export { Layout };
