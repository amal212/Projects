import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AdminProvider } from './context/AdminContext';
import { BookingProvider } from './context/BookingContext';
import { Layout } from './components/Layout';
import { AdminProtectedRoute } from './components/AdminProtectedRoute';
import { LoginPage } from './pages/LoginPage';

import { HomePage } from './pages/HomePage';
import { SearchTripsPage } from './pages/SearchTripsPage';
import { BookingPage } from './pages/BookingPage';
import { BookingsPage } from './pages/BookingsPage';
import { StopsPage } from './pages/StopsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { AdminUsers } from './pages/AdminUsers';
import { AdminTransport } from './pages/AdminTransport';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AdminProvider>
          <BookingProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchTripsPage />} />
                <Route path="/book" element={<BookingPage />} />
                <Route path="/bookings" element={<BookingsPage />} />
                <Route path="/stops" element={<StopsPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminProtectedRoute><AdminPage /></AdminProtectedRoute>} />
              <Route path="/admin/users" element={<AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>} />
              <Route path="/admin/transport" element={<AdminProtectedRoute><AdminTransport /></AdminProtectedRoute>} />
            </Routes>
          </BookingProvider>
        </AdminProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
