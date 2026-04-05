"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNDisneyHero = () => {
    return (
        <section className=" bg-black relative min-h-[500px] lg:min-h-[750px] flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/banner/vpnfordisneyheroblurbgimage.png"
                    alt="Disney+ Hotstar Background"
                    fill
                    className="object-cover opacity-70 scale-105 blur-[2px]"
                    priority
                />
                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-linear-to-r to-transparent" />
            </div>

            <div className="mx-auto px-4 relative z-10 max-w-350 w-full py-12 lg:py-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                    {/* Left Content */}
                    <div
                        className="flex flex-col gap-8 lg:gap-10"
                    >
                        <div className="flex flex-col gap-4">
                            <Heading
                                pageTitle="Get The Best VPN For Disney+ Hotstar"
                                titleBreaks={[5]}
                                titleHighlights={[4, 5, 6]}
                                highlightColor="text-[#00B2FF]"
                                titleColor="text-white"

                            />

                            <ul className="list-disc text-white sm:text-sm text-xs ml-5 mt-4 space-y-2">
                                <li>Change your IP address with 1-click on Windows so that you can access Disney+ Hotstar safely.</li>
                                <li>A fast and encrypted VPN will allow you to stream at high speed and protect your data.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-white text-xs sm:text-sm font-normal">
                                Keep your data safe from being exposed.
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
                            {/* Main TV Mockup */}
                            <div className="relative w-full h-full z-10 transform  transition-transform duration-500">
                                <Image
                                    src="/banner/vpnfordisneyheroimage.png"
                                    alt="Disney+ Interface"
                                    fill
                                    quality={90}
                                    className="object-contain"
                                />
                            </div>

                            {/* Server List Small Overlay - Positioned Bottom Left */}
                            <div
                                className="absolute -bottom-10 -left-30 z-20 w-[30%] aspect-square hidden sm:block drop-shadow-2xl"
                            >
                                <Image
                                    src="/banner/vpnfordisneyserverlist.svg"
                                    alt="Server List"
                                    fill
                                    quality={90}
                                    className="object-contain"
                                />
                            </div>

                            {/* All Servers List Overlay - Positioned Right */}
                            <div
                                className="absolute top-0 -right-10 z-20 h-full w-[35%] hidden lg:block backdrop-blur-xs rounded-xl"
                            >
                                <Image
                                    src="/banner/vpnfordisneyallserver.svg"
                                    alt="All Servers"
                                    fill
                                    quality={90}
                                    className="object-contain rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VPNDisneyHero;
