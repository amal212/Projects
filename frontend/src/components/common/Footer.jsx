import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: '#0a1628', color: '#ccc', fontFamily: 'Inter, sans-serif' }}>
            {/* Main footer */}
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand column */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl group w-fit">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: '#1a56db' }}>
                                <Bus size={18} className="text-white" />
                            </div>
                            <span className="text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                Bharat<span style={{ color: '#5eead4' }}>Travels</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed" style={{ color: '#8888aa' }}>
                            India's trusted bus ticketing platform. Book safe, comfortable rides to 500+ destinations across India.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-blue-600" style={{ background: '#1a2a4a' }}>
                                <Facebook size={14} className="text-white" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-sky-500" style={{ background: '#1a2a4a' }}>
                                <Twitter size={14} className="text-white" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-pink-600" style={{ background: '#1a2a4a' }}>
                                <Instagram size={14} className="text-white" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-red-600" style={{ background: '#1a2a4a' }}>
                                <Youtube size={14} className="text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Book Bus Tickets', to: '/search' },
                                { label: 'My Bookings', to: '/bookings' },
                                { label: 'Bus Stops', to: '/stops' },
                                { label: 'Contact Us', to: '/contact' },
                                { label: 'Login / Register', to: '/login' },
                            ].map(l => (
                                <li key={l.to}>
                                    <Link to={l.to} className="text-sm transition-colors hover:text-teal-400" style={{ color: '#8888aa' }}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Popular routes */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Popular Routes
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                'Delhi → Mumbai',
                                'Mumbai → Goa',
                                'Bangalore → Chennai',
                                'Kochi → Bangalore',
                                'Delhi → Lucknow',
                                'Mumbai → Pune',
                            ].map(r => (
                                <li key={r}>
                                    <Link to="/search" className="text-sm transition-colors hover:text-teal-400 flex items-center gap-1.5" style={{ color: '#8888aa' }}>
                                        <MapPin size={11} className="shrink-0" />
                                        {r}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Contact Us
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Phone size={14} className="mt-0.5 shrink-0 text-teal-400" />
                                <div>
                                    <p className="text-white text-sm font-medium">1800-123-4567</p>
                                    <p className="text-xs" style={{ color: '#8888aa' }}>24/7 Customer Support</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={14} className="mt-0.5 shrink-0 text-teal-400" />
                                <div>
                                    <p className="text-white text-sm font-medium">support@bharattravels.in</p>
                                    <p className="text-xs" style={{ color: '#8888aa' }}>Email us anytime</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={14} className="mt-0.5 shrink-0 text-teal-400" />
                                <p className="text-sm" style={{ color: '#8888aa' }}>
                                    BharatTravels HQ, MG Road, Bangalore – 560001
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t" style={{ borderColor: '#1a2a4a' }}>
                <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
                    <p className="text-xs" style={{ color: '#556080' }}>
                        © {new Date().getFullYear()} BharatTravels. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4 text-xs" style={{ color: '#556080' }}>
                        <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
                        <span>·</span>
                        <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
                        <span>·</span>
                        <a href="#" className="hover:text-teal-400 transition-colors">Refund Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export { Footer };
