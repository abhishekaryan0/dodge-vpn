"use client";
import Image from 'next/image';
import Button from '@/components/global/Button';
import Heading from '@/components/global/Heading';
import ServerCarousel from '@/components/global/ServerCarousel';
import { autoConnectServer1, autoConnectServer2 } from '@/const/const';
import Lock from '../global/Lock';

const WhatIsVPNHero = () => {
    return (
        <section className="relative overflow-hidden bg-white py-4">
            <div className="mx-auto max-w-350 px-4 2xl:px-0">
                <div className="grid grid-cols-1 items-center gap-4 sm:gap-10 lg:grid-cols-2">
                    {/* Text Content */}
                    <div
                        className="z-10 flex flex-col justify-evenly h-full"
                    >
                        <Heading
                            pageTitle="DodgeVPN Overview"
                            description="DodgeVPN provides an ultra-secure and private connection for surfing the web, which allows complete control over how and when you use the Internet. When you use DodgeVPN, your connection is encrypted and your original IP address will be hidden from prying eyes (hackers, trackers and surveillance). When you're online at home, working from home, or just accessing the Internet over public Wi-Fi, DodgeVPN will keep your Internet activities anonymous and unrestricted."
                            className="mb-10"
                            align="left"
                            descSize="text-base sm:text-lg"
                        />
                        <Button withArrow size="lg" className="w-fit" variant="primary" href="/pricing">
                            Get Dodge VPN
                        </Button>
                    </div>

                    {/* Graphic Content */}
                    <div className="relative flex justify-center lg:justify-end">
                        <div className="relative w-full">
                            {/* Background Glow */}
                            <div
                                className="absolute top-10 w-[85%] h-[90%] rounded-md sm:rounded-xl bg-[#EFE5FF]/80 z-0 translate-x-4"
                            />
                            {/* Main Phone Image container */}
                            <div
                                className="relative z-10 scale-101 xl:scale-102"
                            >
                                <Image
                                    src="/what-is-vpn/what-is-vpn-hero.png"
                                    alt="DodgeVPN App Mockup"
                                    width={400}
                                    height={600}
                                    className="sm:h-[600px] h-[400px] w-full object-contain"
                                    priority
                                />
                                {/* Floating Server Carousels */}
                                <div
                                    className="absolute right-2 sm:right-6 top-16 sm:top-20 z-20 w-[180px] sm:w-[260px]"
                                >
                                    <ServerCarousel servers={autoConnectServer2} className="w-full" />
                                </div>
                                <div
                                    className="absolute right-2 sm:-right-8 top-30 sm:top-48 z-20 w-[180px] sm:w-[260px]"
                                >
                                    <ServerCarousel servers={autoConnectServer1} className="w-full" />
                                </div>

                                {/* Floating Composite Lock Icon */}
                                <div
                                    className="absolute left-2 sm:-left-12 bottom-14"
                                >
                                    <Lock />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default WhatIsVPNHero;
