"use client";
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import ServerCarousel from '@/components/global/ServerCarousel';
import { Icon } from '@iconify/react';
import { downloadSteps, autoConnectServer1, autoConnectServer2 } from '@/const/const';
import { useEffect, useState } from "react";

const DownloadSteps = ({ 
    title, 
    description,
    stepsOverride 
}: { 
    title?: string, 
    description?: string,
    stepsOverride?: { id: number, title?: string, description?: string }[]
}) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Custom Visual Renders for each step
    const renderStepVisual = (id: number) => {
        switch (id) {
            case 1:
                return (
                    <div className="absolute inset-0 bg-[#150533] flex items-center justify-center overflow-hidden" style={{
                        backgroundImage: 'url(/download/download_hero_shield_shape_gradient.png)',
                        backgroundSize: 'contain',
                        backgroundPosition: 'center',
                    }}>
                        {/* Background Stars/Dots */}
                        <div className="absolute inset-0 opacity-90">
                            {mounted && [...Array(10)].map((_, i) => (
                                <div key={i} className="absolute rounded-full bg-white"
                                    style={{
                                        width: Math.random() * 3 + 'px',
                                        height: Math.random() * 3 + 'px',
                                        top: Math.random() * 100 + '%',
                                        left: Math.random() * 100 + '%',
                                    }}
                                />
                            ))}
                        </div>

                        {/* Shield */}
                        <div className="relative w-[30%] h-[40%]">
                            <Image
                                src="/download/download_hero_shield_logo.png"
                                alt="Shield"
                                fill
                                className="object-contain absolute top-0 left-0 w-full h-full"
                            />

                        </div>

                    </div>
                );
            case 2:
                const orbitIcons = [
                    { icon: 'logos:microsoft-windows-icon', top: '15%', left: '15%' },
                    { icon: 'logos:apple', top: '25%', left: '40%' },
                    { icon: 'bi:playstation', top: '40%', right: '20%', color: 'text-blue-700' },
                    { icon: 'logos:raspberry-pi', bottom: '15%', left: '50%', transform: 'translateX(-50%)' },
                    { icon: 'logos:finder', bottom: '25%', right: '15%' },
                    { icon: 'logos:chrome', bottom: '25%', left: '15%' },
                    { icon: 'ri:xbox-fill', bottom: '70%', right: '15%', color: 'text-green-700' },
                    { icon: 'catppuccin:macos', bottom: '10%', right: '15%', color: 'text-green-700' },
                ];
                return (
                    <div className="absolute inset-0 bg-linear-to-br from-white to-[#FFBCE6]/50 overflow-hidden">
                        {/* Orbit Icons */}
                        {orbitIcons.map((item, idx) => (
                            <div key={idx} className="absolute " style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom, transform: item.transform }}>
                                <Icon icon={item.icon} width={24} height={24} className={`opacity-80 ${item.color}`} />
                            </div>
                        ))}

                        {/* Centeral Download Button with Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:w-16 sm:h-16 w-14 h-14 rounded-full bg-[#8000ED] flex items-center justify-center shadow-[0_0_40px_rgba(128,0,237,0.4)] z-10">
                            <div className="w-[120%] h-[120%] absolute rounded-full bg-[#8000ED] opacity-5 animate-pulse"></div>
                            <Icon icon="lucide:arrow-down" className="text-white text-2xl" />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="absolute inset-0 bg-[#0A0118] overflow-hidden flex items-end justify-center">
                        {/* Background Rings */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square rounded-full border border-gray-800/50"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full border border-gray-800/50"></div>

                        {/* Floating Server Carousels (Background) */}
                        <div className="absolute left-[5%] top-[10%] z-0 opacity-60">
                            <ServerCarousel servers={autoConnectServer1} className="w-full" />
                        </div>
                        <div className="absolute right-[2%] bottom-[20%] z-0 opacity-60">
                            <ServerCarousel servers={autoConnectServer2} className="w-full" />
                        </div>

                        {/* Phone Image Part (Cropped) */}
                        <div className="relative w-[50%] h-[70%] z-10 translate-y-[10%]">
                            <Image
                                src="/download/download_hero_image.png"
                                alt="Phone"
                                fill
                                className="object-cover object-right"
                            />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section className=" bg-white">
            <div className="container mx-auto px-4 max-w-[1440px]">
                {/* Section Header */}
                <div className="text-center mb-8 lg:mb-16 space-y-4">
                    <Heading
                        sectionTitle={title || "3 Steps to Download Dodge VPN"}
                        align="center"
                        titleColor="text-black"
                        className="mb-2"
                        titleHighlights={[0, 1]}
                        description={description || 'One account protects all your devices — unlimited privacy, anywhere you go.'}
                    />
                </div>

                {/* Steps Grid */}
                <div className="relative">
                    {/* Dashed line */}
                    <div className="hidden lg:block absolute top-[40px] left-[16%] right-[16%] h-[2px] border-t-2 border-dashed border-gray-400 "></div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
                        {downloadSteps.map((step, index) => (
                            <div key={step.id} className="flex flex-col items-center">
                                {/* Step Number */}
                                <div className={`lg:w-18 lg:h-18 sm:w-16 sm:h-16 w-12 h-12 shrink-0 rounded-full  flex items-center justify-center lg:text-2xl sm:text-xl text-lg font-semibold sm:mb-8 mb-6 shadow-sm border-6 border-[#F0F0F0] ${step.id === 1 ? 'bg-[#8000ED] text-white ' : 'bg-white text-black'}`}>
                                    {step.id}
                                </div>

                                {/* Card Content */}
                                <div className="bg-white rounded-2xl  overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.05)] w-full flex flex-col items-start text-left h-full border border-gray-100 hover:shadow-[0_15px_50px_rgba(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1">
                                    <div className="relative w-full aspect-[3/2] sm:aspect-[4/3] bg-gray-50">
                                        {renderStepVisual(step.id)}
                                    </div>

                                    {/* Text Content */}
                                    <div className="sm:p-6 p-4 mt-auto w-full">
                                        <div className="inline-block px-3 py-1 text-[#8000ED] bg-[#F1E0FF]  text-xs font-normal rounded-sm mb-3">
                                            {step.stepLabel}
                                        </div>
                                        <h3 className="text-base font-normal text-black mb-3">
                                            {stepsOverride?.find(s => s.id === step.id)?.title || step.title}
                                        </h3>
                                        <p className="text-gray-600 text-xs leading-relaxed">
                                            {stepsOverride?.find(s => s.id === step.id)?.description || step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DownloadSteps;
