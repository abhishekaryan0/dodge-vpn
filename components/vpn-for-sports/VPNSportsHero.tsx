"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNSportsHero = () => {
    return (
        <section className="relative min-h-[500px] lg:min-h-[750px]  flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0 bg-black">
                <Image
                    src="/banner/vpnforsportsheroblurbgimage.png"
                    alt="Sports Background"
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
                                pageTitle="Download the #1 VPN for the IPL"
                                titleBreaks={[3]}
                                titleHighlights={[4, 5, 6, 7]}
                                highlightColor="text-[#00B2FF]"
                                titleColor="text-white"
                            />

                            <ul className="list-disc text-white sm:text-sm text-xs ml-5 mt-4 space-y-2">
                                <li>Watch all IPL games live, securely, and without interruption. Change your IP to any location and get fast, secure access to streams from anywhere.</li>
                                <li>Stream IPL content live with confidence and speed from the same super-fast global servers.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-white text-xs sm:text-sm font-normal">
                                Safeguard your information and remain anonymous while watching every game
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
                            {/* Main Sports Image */}
                            <div className="relative w-full h-full z-10 transform transition-transform duration-500 rounded-2xl overflow-hidden ">
                                <Image
                                    src="/banner/vpnforsportsheroimage.png"
                                    alt="Sports Gameplay"
                                    fill
                                    quality={90}
                                    className="object-cover"
                                />
                            </div>

                            {/* Server List Small Overlay - Positioned Bottom Left */}
                            <div
                                className="absolute -bottom-10 -left-10 rounded-xl md:-left-40 z-20 w-[35%] h-[35%]  hidden sm:block drop-shadow-xl "
                            >
                                <Image
                                    src="/banner/vpnforsportsserverlist.svg"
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

export default VPNSportsHero;
