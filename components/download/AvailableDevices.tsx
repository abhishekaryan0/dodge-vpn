"use client"
import Image from 'next/image';
import { Icon } from '@iconify/react';
import Heading from '@/components/global/Heading';
import { platforms } from '@/const/const';
import Link from 'next/link';

const AvailableDevices = () => {
    return (
        <section className="bg-white">
            <div className=" mx-auto px-4 max-w-7xl">
                <div
                    className="text-center mb-6 sm:mb-12"
                >
                    <Heading
                        sectionTitle="Download for your Device"
                        titleHighlights={[3]}
                        description="One account protects all your devices — unlimited privacy, anywhere you go."
                        descHighlights={[9]}
                        align="center"
                    />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
                    {platforms.map((platform, index) => (
                        <div
                            key={platform.name}
                            className="bg-white rounded-lg sm:p-10 p-6 border border-gray-200 flex flex-col items-center group cursor-pointer  relative overflow-hidden"
                        >
                            {/* Device Logo */}
                            <div className="relative w-24 h-24 sm:w-28 sm:h-32 mb-8 flex items-center justify-center">
                                <Image
                                    src={platform.icon}
                                    alt={platform.name}
                                    height={500}
                                    width={500}
                                    quality={90}
                                    className="object-contain pointer-events-none p-2"
                                />
                            </div>

                            {/* Device Name */}
                            <h3 className="lg:text-2xl sm:text-xl text-sm font-medium text-black">
                                {platform.name}
                            </h3>

                            {/* Download Icon (Bottom Right) */}
                            <Link href={platform.downloadUrl} className="absolute bottom-6 right-6 sm:w-8 sm:h-8 w-6 h-6 rounded-full flex items-center justify-center transition-all bg-[#4C4C4C] group-hover:scale-101">
                                <Icon icon="lucide:download" className="text-white sm:text-lg text-xs" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AvailableDevices;
