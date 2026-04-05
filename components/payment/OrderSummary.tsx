'use client';

import { useState } from 'react';
import Button from '../global/Button';
import { PricingPlan } from '@/lib/constants';

interface OrderSummaryProps {
    selectedPlan: PricingPlan;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ selectedPlan }) => {
    const [couponCode, setCouponCode] = useState('');

    // Values based on selected plan
    const planPrice = parseFloat(selectedPlan.price);
    const taxRate = 0.18;
    const taxAmount = planPrice * taxRate;
    const couponDiscount = 2.98;
    const total = planPrice + taxAmount - couponDiscount;

    return (
        <div className="w-full flex flex-col gap-2 sm:gap-4">
            <h2 className="text-base sm:text-xl font-semibold text-black px-1">Order Summary</h2>

            <div className="bg-white border border-gray-200 rounded-sm p-4 sm:p-6 shadow-xs">
                <div className="sm:space-y-4 space-y-2">
                    <div className="flex justify-between items-center text-gray-500 font-normal text-base sm:text-lg">
                        <span className="text-sm sm:text-base">{selectedPlan.name}</span>
                        <span className="text-black text-sm sm:text-base font-normal">USD {selectedPlan.price}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-500 font-normal text-base sm:text-lg">
                        <span className="text-sm sm:text-base">Tax (18%)</span>
                        <span className="text-black text-sm sm:text-base font-normal">USD {taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-500 font-normal text-base sm:text-lg">
                        <span className="text-sm sm:text-base">Coupon Code</span>
                        <span className="text-black text-sm sm:text-base font-normal">USD {couponDiscount.toFixed(2)}</span>
                    </div>

                    <div className="sm:pt-3 pt-1 border-t border-gray-200 flex justify-between items-center">
                        <span className="text-sm sm:text-base font-semibold">Order Total</span>
                        <span className="text-lg sm:text-2xl font-semibold text-[#3C9242]">USD {total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="bg-[#F8F9FC] border  border-gray-200 rounded-sm py-1.5 px-2 sm:p-5 flex gap-3 items-center">
                <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-md border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#8000ED] focus:border-transparent text-sm text-gray-600"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                />
                <Button
                    variant="primary"
                    className=" px-6 whitespace-nowrap text-sm sm:text-base h-[44px] sm:h-[48px]"
                >
                    Apply Coupon
                </Button>
            </div>
        </div>
    );
};

export default OrderSummary;
