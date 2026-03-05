import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setSubmitted(true);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold">Contact Us</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Have questions about your booking or need assistance? Our support team is here to help you 24/7.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Get in Touch</CardTitle>
                            <CardDescription>Fill out the form and we'll get back to you.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {submitted ? (
                                <div className="bg-green-50 border border-green-100 rounded-lg p-6 text-center text-green-700">
                                    <p className="font-bold text-lg mb-2">Message Sent!</p>
                                    <p>Thank you for contacting us. We will respond shortly.</p>
                                    <Button
                                        variant="link"
                                        onClick={() => setSubmitted(false)}
                                        className="mt-4"
                                    >
                                        Send another message
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input placeholder="First Name" required />
                                        <Input placeholder="Last Name" required />
                                    </div>
                                    <Input type="email" placeholder="Email Address" required />
                                    <Input placeholder="Subject" required />
                                    <textarea
                                        className="flex min-h-[120px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Your Message"
                                        required
                                    />
                                    <Button type="submit" className="w-full" isLoading={loading}>
                                        <Send className="mr-2 h-4 w-4" /> Send Message
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-primary text-white border-primary">
                        <CardContent className="p-8 space-y-8">
                            <div>
                                <h3 className="font-bold text-xl mb-4">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <MapPin className="h-6 w-6 mt-1 opacity-80" />
                                        <div>
                                            <p className="font-bold">Head Office</p>
                                            <p className="opacity-80">123 Transit Plaza, City Center</p>
                                            <p className="opacity-80">New York, NY 10001</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <Phone className="h-6 w-6 opacity-80" />
                                        <div>
                                            <p className="font-bold">Phone</p>
                                            <p className="opacity-80">+1 (555) 123-4567</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <Mail className="h-6 w-6 opacity-80" />
                                        <div>
                                            <p className="font-bold">Email</p>
                                            <p className="opacity-80">support@gotransit.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="rounded-xl overflow-hidden h-64 border border-gray-200">
                        {/* Mock Map Image */}
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                            alt="Map Location"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export { ContactPage };
