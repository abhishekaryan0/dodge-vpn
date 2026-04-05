"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNGmailHero = () => {
    return (
        <section className="relative min-h-[500px] lg:min-h-[750px] flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0 bg-white">
                <Image
                    src="/banner/vpnforgmailheroblurbgimage.png"
                    alt="Gmail Background"
                    fill
                    className="object-cover opacity-100"
                    priority
                />
            </div>

            <div className="mx-auto px-4 relative z-10 max-w-350 w-full py-12 sm:py-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center sm:gap-12 gap-8">
                    {/* Left Content */}
                    <div
                        className="flex flex-col gap-8 lg:gap-10"
                    >
                        <div className="flex flex-col">
                            <Heading
                                pageTitle="Download the best VPN for GMAIL_LOGO Gmail"
                                titleBreaks={[2]}
                                titleHighlights={[]}
                                titleColor="text-black"
                                titleLeading='leading-7'
                                replacements={{
                                    "GMAIL_LOGO": (
                                        <div className="relative h-8 w-8 sm:h-10 sm:w-10  lg:h-16  lg:w-16  inline-flex items-center justify-start align-middle transform translate-y-2 ml-2">
                                            <Image
                                                src="/Logo/gmail.png"
                                                alt="Gmail"
                                                fill
                                                className="object-contain lg:mt-3  w-full"
                                            />
                                        </div>
                                    )
                                }}
                            />

                            <ul className="list-disc text-black/80 sm:text-sm text-xs ml-5 mt-4 sm:mt-8 space-y-2 font-medium">
                                <li>Change your IP address on Windows with a click.</li>
                                <li>Access content securely with one of the fastest VPN apps for Windows.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-black/80 text-xs sm:text-sm font-normal">
                                Protect your data from being discovered
                            </p>
                            <AvailableOn
                                iconSize={20}
                                variant="simple"
                                showTitle={false}
                                rounded="rounded-full"
                            />

                            <div className="pt-2 sm:pt-4">
                                <Button size="md" variant="primary" className="bg-[#AA47FF] hover:bg-[#8000ED] text-white" href='/download'>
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
                            {/* Main Gmail Image */}
                            <div className="relative w-full h-full z-10 transform scale-110">
                                <Image
                                    src="/banner/vpnforgmailheroimage.png"
                                    alt="Gmail Security"
                                    fill
                                    quality={100}
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VPNGmailHero;
