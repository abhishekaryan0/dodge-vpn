"use client"
import Image from 'next/image';
import { Icon } from '@iconify/react';
import Heading from '@/components/global/Heading';
import { protectedApps } from '@/const/const';

const VPNUsageByCategories = () => {
    return (
        <section className="bg-white">
            <div className="mx-auto px-4 max-w-350">
                {/* Section Title */}
                <div
                    className="sm:mb-12 mb-8"
                >
                    <Heading
                        pageTitle="How VPN Can Change your Digital Presence"
                        titleHighlights={[5, 6]}
                        titleBreaks={[2]}
                        highlightColor="text-[#8000ED]"
                        className="text-start"
                    />
                </div>

                {/* Categories Grid */}
                <div className="sm:space-y-12 space-y-6">
                    {protectedApps.map((category) => (
                        <div key={category.id} className="sm:space-y-8 space-y-4">
                            {/* Category Title */}
                            <div>
                                <Heading
                                    sectionTitle={category.title}
                                    highlightColor="text-[#8000ED]"
                                    className="text-start"
                                />
                            </div>

                            {/* Apps Grid */}
                            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 xl:grid-cols-5 xl:gap-x-24 gap-y-6">
                                {category.apps.map((app, index) => (
                                    <div
                                        key={index}
                                        className="bg-white border border-gray-200 rounded-lg sm:p-4 p-3 flex flex-col items-center justify-between aspect-square transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-1 group cursor-pointer"
                                    >
                                        <div className="flex-1 flex items-center justify-center w-full">
                                            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                                                {app.type === 'icon' ? (
                                                    <Icon
                                                        icon={app.icon}
                                                        className={`w-full h-full transition-colors duration-300 ${app.textColor}`}
                                                    />
                                                ) : (
                                                    <Image
                                                        src={app.icon}
                                                        alt={app.name}
                                                        width={80}
                                                        height={80}
                                                        className="object-contain w-full h-full"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <p title={app.name} className="mt-2 sm:mt-4 text-xs sm:text-base lg:text-xl font-medium text-black  w-full text-center line-clamp-1">
                                            {app.name}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VPNUsageByCategories;
