// PaymentForm.js

import React, { useState } from 'react';
import axios from 'axios';

const PaymentForm = () => {
    const [amount, setAmount] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Send the payment data to the server
            const response = await axios.post('/api/payment', {
                amount: parseFloat(amount) * 100, // Convert amount to cents
                source: {
                    card: {
                        number: cardNumber,
                        exp_month: expiry.split('/')[0],
                        exp_year: expiry.split('/')[1],
                        cvc: cvc,
                    },
                },
            });

            console.log(response.data); // Handle the server response as needed

            // Reset the form
            setAmount('');
            setCardNumber('');
            setExpiry('');
            setCvc('');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
            />
            <input
                type="text"
                placeholder="Expiry (MM/YY)"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
            />
            <input
                type="text"
                placeholder="CVC"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
            />
            <button type="submit">Pay Now</button>
        </form>
    );
};

export default PaymentForm;
