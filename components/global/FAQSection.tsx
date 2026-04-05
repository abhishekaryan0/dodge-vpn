'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import Heading from './Heading';
import { FAQS, FAQ_CATEGORIES, FAQ } from '@/lib/constants';

export const FAQSection = ({ title, description, faqsOverride }: { title?: string, description?: string, faqsOverride?: FAQ[] }) => {
    const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0]);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqsToRender = faqsOverride || FAQS;
    const filteredFaqs = faqsToRender.filter(faq => faq.category === activeCategory);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full max-w-7xl mx-auto px-4">
            <div className="flex flex-col items-center mb-6 sm:mb-12 text-center">
                <Heading
                    sectionTitle={title || "Frequently Asked Questions"}
                    description={description || "One account protects all your devices — unlimited privacy, anywhere you go."}
                    align="center"
                    descHighlights={[8]}
                    highlightColor="text-[#AA47FF]"
                />
            </div>

            {/* Category Tabs */}
            <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide justify-start gap-2 sm:gap-3 mb-4 sm:mb-10 w-full pb-2">
                {FAQ_CATEGORIES.map((category) => (
                    <button
                        key={category}
                        onClick={() => {
                            setActiveCategory(category);
                            setOpenIndex(0);
                        }}
                        className={`cursor-pointer px-4 py-2 sm:px-10 sm:py-2.5 rounded-full text-xs sm:text-lg  transition-all duration-300 ${activeCategory === category
                            ? 'bg-[#8000ED] text-white shadow-lg font-semibold'
                            : 'bg-[#F0F0F0] text-black font-normal'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Accordion List */}
            <div className="flex flex-col gap-4 max-w-7xl mx-auto overflow-hidden">
                {filteredFaqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={index}
                            className={`rounded-lg transition-all duration-500 overflow-hidden border-2 ${isOpen
                                ? 'bg-[#0A001A] text-white shadow-xl border-[#0A001A]'
                                : 'bg-white border-dashed border-[#676767] hover:border-[#676767]'
                                }`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full cursor-pointer px-3 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left focus:outline-none"
                            >
                                <div className="flex items-start sm:items-center cursor-pointer gap-2 sm:gap-4 flex-1">
                                    <Icon
                                        icon="lucide:circle-dot"
                                        className="w-4 h-4 sm:w-6 sm:h-6 text-[#FFB218] shrink-0"
                                    />
                                    <span className={`text-sm md:text-lg font-normal ${isOpen ? 'text-white' : 'text-black'}`}>
                                        {faq.question}
                                    </span>
                                </div>
                                <Icon
                                    icon={isOpen ? "lucide:x" : "lucide:plus"}
                                    className={`w-4 h-4 sm:w-6 sm:h-6 border rounded-full transition-transform duration-300 ${isOpen ? 'border-white text-white rotate-180' : 'border-black text-black'}`}
                                />
                            </button>

                            <div
                                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <div className="mx-4 sm:mx-6 border-t border-dashed border-[#C887FF] pt-5 pb-6">
                                        <p className="text-xs md:text-sm text-white leading-relaxed font-normal">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

