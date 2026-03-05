import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';

const PaymentGateway = ({ amount, trip, selectedSeats, passengerName, onPaymentSuccess, loading }) => {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: ''
    });
    const [upiId, setUpiId] = useState('');
    const [processingPayment, setProcessingPayment] = useState(false);
    const [paymentError, setPaymentError] = useState('');

    const handleCardInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        // Format card number with spaces
        if (name === 'cardNumber') {
            formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
            if (formattedValue.length > 19) formattedValue = formattedValue.slice(0, 19);
        }

        // Format expiry date
        if (name === 'expiryDate') {
            formattedValue = value.replace(/\D/g, '');
            if (formattedValue.length >= 2) {
                formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
            }
        }

        // CVV only numbers
        if (name === 'cvv') {
            formattedValue = value.replace(/\D/g, '').slice(0, 3);
        }

        setCardDetails(prev => ({
            ...prev,
            [name]: formattedValue
        }));
    };

    const validateCardDetails = () => {
        if (!cardDetails.cardNumber || cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
            setPaymentError('Please enter a valid 16-digit card number');
            return false;
        }
        if (!cardDetails.cardHolder.trim()) {
            setPaymentError('Please enter cardholder name');
            return false;
        }
        if (!cardDetails.expiryDate || cardDetails.expiryDate.length !== 5) {
            setPaymentError('Please enter valid expiry date (MM/YY)');
            return false;
        }
        if (!cardDetails.cvv || cardDetails.cvv.length !== 3) {
            setPaymentError('Please enter a valid 3-digit CVV');
            return false;
        }
        setPaymentError('');
        return true;
    };

    const validateUPI = () => {
        const upiRegex = /^[a-zA-Z0-9.\-_]{3,}@[a-zA-Z]{3,}$/;
        if (!upiId || !upiRegex.test(upiId)) {
            setPaymentError('Please enter a valid UPI ID (e.g., user@paytm)');
            return false;
        }
        setPaymentError('');
        return true;
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();

        if (paymentMethod === 'card') {
            if (!validateCardDetails()) return;
        } else if (paymentMethod === 'upi') {
            if (!validateUPI()) return;
        }

        setProcessingPayment(true);

        // Simulate payment processing
        setTimeout(() => {
            // Simulate 95% success rate for demo
            const isSuccess = Math.random() < 0.95;

            if (isSuccess) {
                setProcessingPayment(false);
                onPaymentSuccess({
                    transactionId: `TXN${Date.now()}`,
                    method: paymentMethod,
                    amount: amount,
                    timestamp: new Date().toISOString()
                });
            } else {
                setPaymentError('Payment failed. Please try again.');
                setProcessingPayment(false);
            }
        }, 2000);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Payment Details
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Amount Summary */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-600">Amount to Pay</p>
                                <p className="text-2xl font-bold text-blue-600">₹{amount.toLocaleString('en-IN')}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 mb-1">{trip.operator}</p>
                                <p className="text-sm font-medium text-gray-700">{selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''}</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700">Choose Payment Method</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {[
                                { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                                { id: 'upi', label: 'UPI', icon: '📱' },
                                { id: 'wallet', label: 'Digital Wallet', icon: '💰' }
                            ].map(method => (
                                <button
                                    key={method.id}
                                    onClick={() => {
                                        setPaymentMethod(method.id);
                                        setPaymentError('');
                                    }}
                                    className={`p-3 rounded-lg border-2 transition-all ${
                                        paymentMethod === method.id
                                            ? 'border-primary bg-primary/5'
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <div className="text-2xl mb-2">{method.icon}</div>
                                    <div className="text-sm font-medium text-gray-700">{method.label}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Error Message */}
                    {paymentError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
                            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-red-600">{paymentError}</p>
                        </div>
                    )}

                    {/* Payment Method Forms */}
                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                        {/* Card Payment */}
                        {paymentMethod === 'card' && (
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Card Number</label>
                                    <Input
                                        placeholder="1234 5678 9012 3456"
                                        name="cardNumber"
                                        value={cardDetails.cardNumber}
                                        onChange={handleCardInputChange}
                                        maxLength={19}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Cardholder Name</label>
                                    <Input
                                        placeholder="Name on card"
                                        name="cardHolder"
                                        value={cardDetails.cardHolder}
                                        onChange={handleCardInputChange}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Expiry Date</label>
                                        <Input
                                            placeholder="MM/YY"
                                            name="expiryDate"
                                            value={cardDetails.expiryDate}
                                            onChange={handleCardInputChange}
                                            maxLength={5}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">CVV</label>
                                        <Input
                                            placeholder="123"
                                            name="cvv"
                                            value={cardDetails.cvv}
                                            onChange={handleCardInputChange}
                                            maxLength={3}
                                            type="password"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* UPI Payment */}
                        {paymentMethod === 'upi' && (
                            <div className="space-y-4">
                                <Input
                                    placeholder="yourname@upi"
                                    value={upiId}
                                    onChange={(e) => {
                                        setUpiId(e.target.value);
                                        setPaymentError('');
                                    }}
                                    required
                                />
                                <p className="text-xs text-gray-500">Examples: user@paytm, user@okhdfcbank, user@ybl</p>
                            </div>
                        )}

                        {/* Digital Wallet */}
                        {paymentMethod === 'wallet' && (
                            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-600 mb-3">Available Wallets</p>
                                {['Google Pay', 'Apple Pay', 'Amazon Pay', 'PayTM'].map(wallet => (
                                    <label key={wallet} className="flex items-center p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100">
                                        <input type="radio" name="wallet" value={wallet} className="mr-3" />
                                        <span className="text-sm font-medium">{wallet}</span>
                                    </label>
                                ))}
                            </div>
                        )}

                        {/* Security Notice */}
                        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
                            <Lock className="h-4 w-4 text-green-600" />
                            <span>Your payment is secure and encrypted with SSL technology</span>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 font-semibold"
                            disabled={processingPayment || loading}
                        >
                            {processingPayment ? 'Processing Payment...' : `Pay ₹${amount.toLocaleString('en-IN')}`}
                        </Button>
                    </form>

                    {/* Test Card Info */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-gray-700">
                        <p className="font-semibold mb-1">Test Card Numbers:</p>
                        <p>Success: 4532 1234 5678 9010</p>
                        <p>Expiry: 12/25 | CVV: 123</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export { PaymentGateway };
