"use client"
import React from 'react';
import Image from 'next/image';
import { platforms } from '@/const/const';

interface AvailableOnProps {
    title?: string;
    showTitle?: boolean;
    className?: string; // Container className
    listClassName?: string; // UL/DIV className
    iconContainerClassName?: string; // Circle/Icon wrapper className
    iconSize?: number;
    showNames?: boolean;
    variant?: 'simple' | 'card';
    bgColor?: string;
    rounded?: string;
}

const AvailableOn: React.FC<AvailableOnProps> = ({
    title = "",
    showTitle = true,
    className = "",
    listClassName = "",
    iconContainerClassName = "",
    iconSize = 26,
    showNames = false,
    variant = 'card',
    bgColor,
    rounded
}) => {
    return (
        <div className={`flex flex-col lg:gap-6 sm:gap-4 gap-4 ${className}`}>
            {showTitle && (
                <div
                    className='flex items-center gap-4 w-full px-4 overflow-hidden'
                >
                    <span className='h-px grow bg-gray-200'></span>
                    <p className="text-black lg:text-base sm:text-sm text-xs font-medium whitespace-nowrap shrink-0">
                        {title}
                    </p>
                    <span className='h-px grow bg-gray-200'></span>
                </div>
            )}
            <div
                className={`flex items-center gap-4 ${listClassName}`}
            >
                {platforms.map((platform) => {
                    if (variant === 'simple') {
                        // Just the icon, with optional background and rounding
                        return (
                            <div
                                key={platform.name}
                                className={`relative flex items-center justify-center transition-all ${bgColor || 'bg-[#F4F2ED]/80'} ${rounded || 'rounded-lg'} ${iconContainerClassName}`}
                                style={{
                                    width: `${iconSize * 2}px`,
                                    height: `${iconSize * 2}px`,
                                    padding: `${iconSize * 0.4}px`
                                }}
                            >
                                <div className="relative w-full h-full">
                                    <Image
                                        src={platform.icon}
                                        alt={platform.name}
                                        fill
                                        quality={90}
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div
                            key={platform.name}
                            className="flex flex-col items-center gap-2 group cursor-pointer"
                        >
                            <div
                                className={`rounded-full flex items-center justify-center transition-all relative ${bgColor || 'bg-[#F0F0F0]'} ${rounded} ${iconContainerClassName}`}
                                style={{
                                    width: `${iconSize * 2.5}px`,
                                    height: `${iconSize * 2.5}px`,
                                    padding: `${iconSize * 0.6}px`
                                }}
                            >
                                <div className="relative w-full h-full">
                                    <Image
                                        src={platform.icon}
                                        alt={platform.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            {showNames && (
                                <span className="sm:text-sm text-xs font-medium text-[#333]  ">
                                    {platform.name}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AvailableOn;
