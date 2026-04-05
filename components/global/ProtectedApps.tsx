"use client"
import { protectedApps } from '@/const/const';
import Heading from '@/components/global/Heading';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

const ProtectedApps = ({ title, description, titleHighlights }: { title?: string, description?: string, titleHighlights?: number[] }) => {
    const [activeCategoryId, setActiveCategoryId] = useState(protectedApps[0].id);
    const scrollRef = useRef<HTMLDivElement>(null);

    const activeCategory = protectedApps.find(cat => cat.id === activeCategoryId) || protectedApps[0];

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <section className=" bg-white overflow-hidden">
            <div className=" mx-auto px-4 max-w-350 2xl:px-0">
                {/* Header */}
                <div
                    className="text-center mb-12"
                >
                    <Heading
                        sectionTitle={` ${title ? title : "Dodge VPN Protected Apps for you"} `}
                        titleHighlights={titleHighlights ? titleHighlights : [2]}
                        description={description ? description : "One account protects all your devices — unlimited privacy, anywhere you go."}
                        align="center"
                    />
                </div>

                {/* Categories Tab navigation */}
                <div className="flex sm:justify-center items-center gap-4 sm:gap-12 mb-6 sm:mb-8 overflow-x-auto scrollbar-hide px-4 whitespace-nowrap">
                    {protectedApps.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategoryId(category.id)}
                            className={`pb-2 text-sm cursor-pointer sm:text-base font-medium transition-all relative ${activeCategoryId === category.id
                                ? 'text-[#8000ED]'
                                : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            {category.title}
                            {activeCategoryId === category.id && (
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8000ED]" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Carousel Container */}
                <div className="relative group">
                    {/* Navigation Arrows */}
                    <button
                        onClick={() => scroll('left')}
                        className="absolute left-[10px] cursor-pointer sm:left-[-40px] top-[72px] sm:top-[104px] -translate-y-1/2 z-20 sm:w-10 sm:h-10 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors shadow-sm disabled:opacity-30"
                    >
                        <Icon icon="lucide:chevron-left" className="text-gray-600" />
                    </button>

                    <button
                        onClick={() => scroll('right')}
                        className="absolute cursor-pointer right-[10px] sm:right-[-40px] top-[72px] sm:top-[104px] -translate-y-1/2 z-20 sm:w-10 sm:h-10 w-8 h-8 rounded-full bg-black flex items-center justify-center hover:bg-gray-900 transition-colors shadow-md"
                    >
                        <Icon icon="lucide:chevron-right" className="text-white" />
                    </button>

                    {/* Apps Scroll Area */}
                    <div
                        ref={scrollRef}
                        className="flex gap-2 sm:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8 px-2"
                    >
                        {activeCategory.apps.map((app, index) => (
                            <div
                                key={index}
                                className=" min-w-[160px] sm:min-w-[260px] snap-center bg-white rounded-2xl p-2 sm:p-6 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col items-center group cursor-pointer hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1"
                            >
                                {/* App Icon/Image Container */}
                                <div className="w-18 h-18 sm:w-28 sm:h-28 mb-4 sm:mb-6 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center relative">
                                    {app.type === 'icon' ? (
                                        <Icon icon={app.icon} width={64} height={64} className="w-[50px] h-[50px] sm:w-[80px] sm:h-[80px]" />
                                    ) : (
                                        <Image
                                            src={app.icon}
                                            alt={app.name}
                                            fill
                                            className="object-contain p-1 sm:p-2"
                                        />
                                    )}
                                </div>

                                {/* App Name & Action */}
                                <div className="w-full flex items-center justify-between mt-auto">
                                    <h4 className="text-sm sm:text-base lg:text-lg font-medium text-black leading-tight">
                                        {app.name}
                                    </h4>    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full  bg-[#8000ED] flex items-center justify-center translate-y-1 group-hover:scale-110 transition-transform">
                                        <Icon icon="lucide:arrow-up-right" className="text-white text-base sm:text-base" />
                                    </div>

                                </div>

                            </div>
                        ))}
                    </div>

                    {/* Custom Scroll Bar / Progress Dots */}
                    <div className="flex justify-center gap-2 ">
                        <div className="h-1.5 w-12 rounded-full bg-[#8000ED]" />
                        <div className="h-1.5 w-12 rounded-full bg-gray-200" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProtectedApps;
