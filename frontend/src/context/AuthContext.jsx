import React, { createContext, useContext, useState, useEffect } from 'react';
import { logAction } from '../utils/api';

const AuthContext = createContext(null);

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Restore session from localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const res = await fetch(`${API}/api/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (!res.ok) return { success: false, message: data.error || 'Invalid credentials' };

            const userData = { name: data.user.name, email: data.user.email, role: data.user.role };
            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('user', JSON.stringify(userData));
            logAction('LOGIN', { name: userData.name, role: userData.role }, userData.email);
            return { success: true };
        } catch (err) {
            return { success: false, message: 'Could not reach server. Is the backend running?' };
        }
    };

    const register = async (name, email, password) => {
        try {
            const res = await fetch(`${API}/api/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();

            if (!res.ok) return { success: false, message: data.error || 'Registration failed' };

            // Auto-login after registration
            const userData = { name: data.user.name, email: data.user.email, role: data.user.role };
            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('user', JSON.stringify(userData));
            logAction('REGISTER', { name: userData.name, role: userData.role }, userData.email);
            return { success: true };
        } catch (err) {
            return { success: false, message: 'Could not reach server. Is the backend running?' };
        }
    };

    const logout = () => {
        if (user?.email) logAction('LOGOUT', {}, user.email);
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
