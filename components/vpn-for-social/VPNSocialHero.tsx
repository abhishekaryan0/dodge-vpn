"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNSocialHero = () => {
    return (
        <section className="relative min-h-[500px] lg:min-h-[750px]  flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0 bg-black/80">
                <Image
                    src="/banner/vpnforsocialheroblurbgimage.png"
                    alt="Social Background"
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
                                pageTitle="Download the Best VPN for Social Media"
                                titleBreaks={[3]}
                                titleHighlights={[5, 6]}
                                titleColor="text-white"
                                highlightColor="text-[#FEA31A]"
                            />

                            <div className="text-white sm:text-sm text-xs mt-4 space-y-4">
                                <p>Connect securely to your social media sites from anywhere - avoiding location-based restrictions and censorship is simple with Dodge VPN. Easily change your IP address with one click and be anonymous while browsing.</p>
                                <p>Change your IP Address on Windows in just one click.</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-white text-xs sm:text-sm font-normal">
                                Dodge VPN is one of the fastest and most reliable VPN applications for Windows and will enable you to securely connect to social media using a VPN.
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
                            {/* Main Social Image */}
                            <div className="relative w-full h-full z-10 transform transition-transform duration-500 rounded-2xl overflow-hidden ">
                                <Image
                                    src="/banner/vpnforsocialheroimage.png"
                                    alt="Social Networking"
                                    fill
                                    quality={90}
                                    className="object-contain relative z-10"
                                />
                                {/* Decorative Shape Image */}
                                <div
                                    className="absolute top-0 right-0 h-full w-full z-10"
                                >
                                    <Image
                                        src="/banner/vpnforsocialheroimageshape.png"
                                        alt="Decorative Shape"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Server List Small Overlay - Positioned Bottom Left */}
                            <div
                                className="absolute -bottom-10 -left-10 rounded-xl md:-left-40 z-20 w-[35%] h-[35%] hidden sm:block drop-shadow-xl "
                            >
                                <Image
                                    src="/banner/vpnforsocialserverlist.svg"
                                    alt="Server List"
                                    fill
                                    quality={90}
                                    className="object-contain"
                                />
                            </div>

                            {/* All Servers List Overlay - Positioned Right */}
                            <div
                                className="absolute -top-10 -right-10 z-20 h-[120%] w-[35%] hidden lg:block backdrop-blur-xs rounded-sm"
                            >
                                <Image
                                    src="/banner/vpnfordisneyallserver.svg"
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

export default VPNSocialHero;
