
"use client";
import Heading from '../global/Heading';
import Button from '../global/Button';
import { PRICING_PLANS } from '@/lib/constants';

const PricingPlans = () => {

    return (
        <section className="w-full max-w-7xl mx-auto px-4 2xl:px-0">
            <div
                className="flex flex-col items-center mb-8 sm:mb-24 text-center"
            >
                <Heading
                    pageTitle="Choose your plan that fits you"
                    align="center"
                    titleColor="text-black"
                />
            </div>

            <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-center"
            >
                {PRICING_PLANS.map((plan, index) => (
                    <div
                        key={index}
                        className={`relative flex flex-col items-center p-8 rounded-[24px] transition-all duration-300 ${plan.isPopular
                            ? 'bg-linear-to-br from-[#1A0033] via-[#4A0099] to-[#1A0033] text-white shadow-sm md:scale-101 z-10'
                            : 'bg-white border border-gray-200 shadow-xs text-black'
                            }`}
                    >
                        {plan.isPopular && (
                            <div className="absolute sm:-top-7 -right-4 w-fit top-6 sm:left-1/2 -translate-x-1/2 bg-[#8000ED] text-white px-4 sm:px-10 py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-sm font-medium shadow-lg">
                                Popular
                            </div>
                        )}

                        <h3 className={`text-xs sm:text-sm font-semibold mb-6 ${plan.isPopular ? 'text-white' : 'text-black'}`}>
                            {plan.name}
                        </h3>

                        <div className={`px-6 sm:px-10 py-2 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-medium mb-8 ${plan.isPopular ? 'bg-white/20 text-white' : 'bg-[#8000ED12] text-[#8000ED]'
                            }`}>
                            {plan.saveText}
                        </div>

                        <div className="flex items-baseline gap-1 mb-1">
                            <span className="text-lg sm:text-2xl font-semibold">$</span>
                            <span className="text-3xl sm:text-5xl font-semibold">{plan.price}</span>
                            <span className="text-lg sm:text-2xl font-semibold">/month</span>
                        </div>

                        <div className="text-gray-400 text-xs sm:text-sm mb-6 font-medium line-through">
                            {plan.oldPrice}
                        </div>

                        <div className={`text-xs sm:text-sm mb-6 sm:mb-10 font-normal ${plan.isPopular ? 'text-white' : 'text-black'}`}>
                            {plan.billedText}
                        </div>

                        <Button
                            variant={plan.isPopular ? 'secondary' : 'outline'}
                            size="lg"
                            href={`/payment?plan=${plan.slug}`}
                            className={`sm:w-full ${plan.isPopular ? 'bg-[#8000ED]  hover:bg-[#6a00c7] text-white rounded-full' : 'border-2 border-[#8000ED] text-[#8000ED] bg-white hover:bg-[#8000ED12]'
                                }`}
                        >
                            Get Plan
                        </Button>

                        <div className={`mt-6 text-xs font-medium ${plan.isPopular ? 'text-white' : 'text-black'}`}>
                            {plan.guaranteeText}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PricingPlans;
