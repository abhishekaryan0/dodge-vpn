"use client"
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import { Icon } from '@iconify/react';

const Counter = ({ value }: { value: string }) => {
    return <span>{value}</span>;
};

const WhatClientsSays = ({ title, description, testimonialOverrides }: { title?: string, description?: string, testimonialOverrides?: { title?: string, description?: string } }) => {
    const testimonial = {
        icon: 'mdi:star-four-points',
        title: testimonialOverrides?.title || 'Amazing VPN I\'ve ever used',
        rating: '4.3/5',
        description: testimonialOverrides?.description || '"Nicolas incredible to One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited work. Anywhere you go. One account protects all your devices unlimited work. anywhere you go. One account protects!"',
        author: 'Courtney Henry D.',
        role: 'Senior Analyst, Security, Deloitte',
        date: '12 th September, 2026',
        videoImage: '/hero/firstw.png'
    };

    const stats = [
        { value: '99.9%', label: 'Protect your data, hide your identity' },
        { value: '24+', label: 'Protect your data, hide your identity' },
        { value: '152+', label: 'Protect your data, hide your identity' }
    ];

    return (
        <section className="mx-auto max-w-350 px-4 2xl:px-0 overflow-hidden">
            {/* Section Header */}
            <div
                className="text-center mb-4 lg:mb-12"
            >
                <Heading
                    sectionTitle={title || "What Client Says"}
                    titleHighlights={[1]}
                    align='center'
                    description={description || "One account protects all your devices — unlimited privacy, anywhere you go."}
                />
            </div>

            {/* Content Container - Two Separate Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-5 lg:mb-10">

                {/* Left Card: Testimonial */}
                <div
                    className="sm:bg-[#FBFAFF] col-span-2 rounded-[20px] sm:px-4 py-4 flex flex-col justify-between h-full sm:min-h-[400px]"
                >
                    <div className="sm:space-y-6 space-y-4">
                        {/* Header: Icon + Title + Rating */}
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                            <div className="flex items-center gap-3">
                                <Icon icon={testimonial.icon} className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                                <Heading cardTitle={testimonial.title} />

                            </div>
                            <div className="flex items-center gap-1">
                                <span className="text-sm sm:text-xl font-medium text-black">
                                    {testimonial.rating}
                                </span>
                                <Icon icon="mdi:star" className="w-4 h-4 sm:w-6 sm:h-6 text-[#00A20B]" />
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-[#090907] text-xs lg:text-xl leading-relaxed font-normal">
                            {testimonial.description}
                        </p>
                    </div>

                    {/* Footer: Author Info + Pagination */}
                    <div className="flex items-end justify-between mt-auto sm:pt-8 pt-4">
                        <div>
                            <p className="font-semibold text-black sm:text-base text-sm ">
                                {testimonial.author}
                            </p>
                            <p className="text-xs text-black mt-1">
                                {testimonial.role}
                            </p>
                            <div className="sm:h-3 h-2 border-l border-gray-300 sm:mx-3 mx-4 hidden sm:inline-block md:inline-block"></div>
                            <span className="text-xs text-black/70 sm:hidden block mt-1">
                                {testimonial.date}
                            </span>
                            <span className="text-xs text-black/70 hidden sm:inline-block">
                                {testimonial.date}
                            </span>

                        </div>

                        {/* Pagination Dots */}
                        <div className="flex gap-2 mb-1">
                            <div className="w-8 h-1 bg-black rounded-full" />
                            <div className="w-8 h-1 bg-gray-200 rounded-full" />
                            <div className="w-8 h-1 bg-gray-200 rounded-full" />
                            <div className="w-8 h-1 bg-gray-200 rounded-full" />
                            <div className="w-8 h-1 bg-gray-200 rounded-full" />
                        </div>
                    </div>
                </div>

                {/* Right Card: Video Thumbnail */}
                <div
                    className="relative h-full overflow-hidden group cursor-pointer"
                >
                    <Image
                        src={testimonial.videoImage}
                        alt="Testimonial Video"
                        width={800}
                        height={800}
                        className="object-cover h-full w-full rounded-2xl transition-transform duration-700 group-hover:scale-101"
                    />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                        <div
                            className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        >
                            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <Icon icon="mdi:play" className="w-6 h-6 lg:w-8 lg:h-8 text-black ml-1" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12  mx-auto pt-4">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="text-center sm:text-left"
                    >
                        <h4 className="text-3xl sm:text-5xl lg:text-[64px] font-normal text-black mb-3 tracking-tighter leading-none">
                            <Counter value={stat.value} />
                        </h4>
                        <p className="text-sm lg:text-base text-black font-light whitespace-nowrap">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhatClientsSays;
