'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import Button from '../global/Button';

const PaymentForm = () => {
    const [email, setEmail] = useState('');
    const [selectedMethod, setSelectedMethod] = useState('card');

    return (
        <div className="w-full flex flex-col gap-10">
            {/* Email Section */}
            <section>
                <h2 className="text-base sm:text-xl font-semibold text-black mb-4">Enter the email for your Dodge account</h2>
                <div className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-sm rounded-sm border bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <div className="relative flex items-center justify-center my-2">
                        <div className="grow border-t border-gray-200"></div>
                        <span className="shrink mx-4 text-xs text-gray-400 font-semibold">Or continue with</span>
                        <div className="grow border-t border-gray-200"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex cursor-pointer text-sm items-center bg-white justify-center gap-3 py-3 px-4 border border-gray-200 rounded-sm hover:bg-gray-50 transition-all font-semibold text-black">
                            <Icon icon="logos:google-icon" className="w-5 h-5" />
                            Google
                        </button>
                        <button className="flex cursor-pointer text-sm items-center bg-white justify-center gap-3 py-3 px-4 border border-gray-200 rounded-sm hover:bg-gray-50 transition-all font-semibold text-black">
                            <Icon icon="logos:apple" className="w-5 h-5" />
                            Apple
                        </button>
                    </div>
                </div>
            </section>

            {/* Payment Method Selection */}
            <section>
                <h2 className="text-base sm:text-xl font-semibold text-black mb-4">Choose a Payment Method</h2>

                <div className="flex flex-wrap gap-4 mb-8">
                    <button
                        onClick={() => setSelectedMethod('card')}
                        className={`flex items-center cursor-pointer text-sm gap-3 px-6 py-3 rounded-sm border  transition-all font-semibold ${selectedMethod === 'card' ? 'border-[#8000ED] bg-white text-gray-900' : 'border-gray-200 bg-white text-black'
                            }`}
                    >
                        <Icon icon="solar:card-outline" className={`w-6 h-6 ${selectedMethod === 'card' ? 'text-black' : ''}`} />
                        Credit/Debit
                    </button>
                    <button
                        onClick={() => setSelectedMethod('gpay')}
                        className={`flex items-center cursor-pointer text-sm gap-3 px-6 py-3 rounded-sm border transition-all font-semibold ${selectedMethod === 'gpay' ? 'border-[#8000ED] bg-white text-gray-900' : 'border-gray-200 bg-white text-black'
                            }`}
                    >
                        <Icon icon="logos:google-pay" className="w-10 h-6" />
                        G Pay
                    </button>
                    <button
                        onClick={() => setSelectedMethod('paypal')}
                        className={`flex items-center cursor-pointer text-sm gap-3 px-6 py-3 rounded-sm border transition-all font-semibold ${selectedMethod === 'paypal' ? 'border-[#8000ED] bg-white text-gray-900' : 'border-gray-200 bg-white text-black'
                            }`}
                    >
                        <Icon icon="logos:paypal" className="w-6 h-6" />
                        Paypal
                    </button>
                </div>

                <div className="bg-white border border-gray-200 rounded-sm p-6 sm:p-8 shadow-xs ">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                        <div className="flex items-center gap-3">
                            <Icon icon="solar:card-outline" className="w-6 h-6 text-gray-900" />
                            <span className="font-semibold text-black text-sm sm:text-base">Credit or Debit Card</span>
                        </div>
                        <div className="flex gap-2">
                            <Icon icon="logos:visa" className="w-10 h-6" />
                            <Icon icon="logos:mastercard" className="w-8 h-6" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-500">Card Number</label>
                            <input
                                type="text"
                                placeholder="1234 5678 9012 3456"
                                className='w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-sm rounded-sm border bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent' />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-gray-500">Expiry Date</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    className='w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-sm rounded-sm border bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent'
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-gray-500">Expiry Date</label>
                                <input
                                    type="text"
                                    placeholder="CVV"
                                    className='w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-sm rounded-sm border bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent'
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-500">Name on Card</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className='w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-sm rounded-sm border bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent'
                            />
                        </div>

                        <div className="mt-4">
                            <Button
                                variant="primary"
                                size="lg"
                                className='w-full py-3'
                            >
                                Complete Payment
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PaymentForm;
