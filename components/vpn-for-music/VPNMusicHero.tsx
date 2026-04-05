"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNMusicHero = () => {
    return (
        <section className="relative min-h-[500px] lg:min-h-[750px]  flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0 bg-[#000000]">
                <Image
                    src="/banner/vpnformusicheroblurbgimage.png"
                    alt="Music Background"
                    fill
                    className="object-cover opacity-70 scale-105 blur-[2px]"
                    priority
                />
                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-linear-to-r to-transparent" />
            </div>

            <div className="mx-auto px-4 relative z-10 max-w-350 w-full py-12 sm:py-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center sm:gap-12 gap-8">
                    {/* Left Content */}
                    <div
                        className="flex flex-col gap-8 lg:gap-10"
                    >
                        <div className="flex flex-col gap-4">
                            <Heading
                                pageTitle="Get the Best VPN for Music Downloads"
                                titleBreaks={[3]}
                                titleHighlights={[5, 6]}
                                titleColor="text-white"
                                highlightColor="text-[#1ED760]"
                            />

                            <ul className="list-disc text-white sm:text-sm text-xs ml-5 mt-4 space-y-2">
                                <li>One click to change your IP address on Windows.</li>
                                <li>Access your favourite music streaming services, safely and securely, using one of the fastest VPN applications for Windows.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-white text-xs sm:text-sm font-normal">
                                Keep your listening history and private information safe from online disclosure or tracking.
                            </p>
                            <AvailableOn
                                iconSize={20}
                                variant="simple"
                                showTitle={false}
                                bgColor="bg-[#F0F0F0]"
                                rounded="rounded-full"
                            />

                            <div className="pt-2 sm:pt-4">
                                <Button size="md" variant="primary" className="bg-[#8000ED]" href='/download'>
                                    Download Now
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Visuals */}
                    <div
                        className="relative flex items-center justify-center lg:justify-end"
                    >
                        <div className="relative w-full max-w-[700px] aspect-16/10">
                            {/* Main Music Image */}
                            <div className="relative w-full h-full z-10 transform transition-transform duration-500 rounded-2xl overflow-hidden ">
                                <Image
                                    src="/banner/vpnformusicheroimage.png"
                                    alt="Music Streaming"
                                    fill
                                    quality={90}
                                    className="object-cover"
                                />
                            </div>

                            {/* Server List Small Overlay - Positioned Bottom Left */}
                            <div
                                className="absolute -bottom-10 -left-10 rounded-xl md:-left-40 z-20 w-[35%] h-[35%] hidden sm:block drop-shadow-xl "
                            >
                                <Image
                                    src="/banner/vpnformusicserverlist.svg"
                                    alt="Server List"
                                    fill
                                    quality={90}
                                    className="object-contain"
                                />
                            </div>

                            {/* All Servers List Overlay - Positioned Right */}
                            <div
                                className="absolute -top-10 -right-10 z-20 h-[50%] w-[35%] hidden lg:block backdrop-blur-xs rounded-sm"
                            >
                                <Image
                                    src="/banner/vpnformusicallserver.svg"
                                    alt="All Servers"
                                    fill
                                    quality={90}
                                    className="object-contain rounded-sm bg-[#0A0A0A9E]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VPNMusicHero;
