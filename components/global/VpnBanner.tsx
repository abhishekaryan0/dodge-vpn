"use client"
import React from 'react';
import Image from 'next/image';
import Button from './Button';
import Heading from './Heading';

interface VpnBannerProps {
    title?: string;
    description?: string;
    buttonText?: string;
    buttonHref?: string;
    className?: string;
}

const VpnBanner: React.FC<VpnBannerProps> = ({
    title = "Protect your privacy with a VPN",
    description = "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices — unlimited",
    buttonText = "Get Dodge VPN",
    buttonHref = "/pricing",
    className = ""
}) => {

    return (
        <div
            className={`relative w-full max-w-350 mx-auto h-full min-h-[300px] md:min-h-[500px] flex flex-col md:flex-row items-center px-4 py-6 sm:py-12 md:px-10 lg:px-16 ${className}`}
        >
            {/* Background Image/Shape */}
            <div
                className="absolute inset-0 sm:rounded-lg lg:rounded-2xl"
            >
                <Image
                    src="/global/rainbowshape.png"
                    alt="Background Shape"
                    fill
                    className="object-cover w-full h-full  sm:rounded-2xl"
                    priority
                />
            </div>

            {/* Content Section */}
            <div className="relative z-10 w-full md:w-1/2 flex flex-col gap-6 text-white text-center md:text-left">
                <div>
                    <Heading
                        sectionTitle={title}
                        titleBreaks={[2]}
                        description={description}
                        titleColor='text-white'
                        descColor='text-gray-300'
                        titleLeading="leading-[1.3]"
                    />
                </div>
                <div className="mt-4 flex justify-center md:justify-start">
                    <Button
                        href={buttonHref}
                        size="lg"
                        icon="topright"
                        className="w-fit"
                    >
                        {buttonText}
                    </Button>
                </div>
            </div>

            {/* Image Section */}
            <div
                className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] md:w-1/2 mt-8 md:mt-0"
            >
                <div className="absolute inset-0 md:-top-10 md:-right-10 md:scale-120 2xl:125">
                    <Image
                        src="/global/two-iphones.png"
                        alt="Mobile App Preview"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
        </div>
    );
};

export default VpnBanner;
