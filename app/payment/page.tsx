'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PaymentForm from "@/components/payment/PaymentForm";
import OrderSummary from "@/components/payment/OrderSummary";
import { PRICING_PLANS } from '@/lib/constants';

const PaymentContent = () => {
    const searchParams = useSearchParams();
    const planSlug = searchParams.get('plan');

    const selectedPlan = PRICING_PLANS.find(p => p.slug === planSlug) || PRICING_PLANS.find(p => p.isPopular) || PRICING_PLANS[0];

    return (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-20">
                {/* Left Column: Form */}
                <div className="flex-1">
                    <PaymentForm />
                </div>

                {/* Right Column: Summary */}
                <div className="w-full lg:w-[400px]">
                    <OrderSummary selectedPlan={selectedPlan} />
                </div>
            </div>
        </div>
    );
};

const PaymentPage = () => {
    return (
        <main className="min-h-screen bg-[#FBFAFF] flex flex-col">
            {/* Payment Header is currently commented out in the user's last edit, 
                but I'll keep the structure clean */}
            <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
                <PaymentContent />
            </Suspense>
        </main>
    );
};

export default PaymentPage;