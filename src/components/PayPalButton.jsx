import React from 'react';

const PayPalButton = ({ amount, onSuccess }) => {
    const handleClick = () => {
        console.log("PayPal integration pending...");
        // Simulate success for now
        if (onSuccess) onSuccess();
    };

    return (
        <div className="my-4">
            {/* This is a visual placeholder for the PayPal button */}
            <button
                onClick={handleClick}
                className="w-full bg-[#FFC439] hover:brightness-105 text-slate-900 font-bold py-3 rounded-md shadow-sm transition flex items-center justify-center space-x-2"
            >
                <span className="italic font-serif">Pay</span>
                <span className="font-bold text-blue-700">Pal</span>
                <span className="text-xs font-normal ml-2">Checkout (${amount})</span>
            </button>
            <p className="text-xs text-center text-slate-400 mt-2">Secure payment via PayPal</p>
        </div>
    );
};

export default PayPalButton;
