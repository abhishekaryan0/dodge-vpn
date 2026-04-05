"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const VPNMessagingHero = () => {
    return (
        <section className="relative min-h-[500px] lg:min-h-[750px]  flex items-center overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0 bg-[#F5F5F5]">
                <Image
                    src="/banner/vpnformessagingheroblurbgimage.png"
                    alt="Messaging Background"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
            </div>

            <div className="mx-auto px-4 relative z-10 max-w-350 w-full py-12 sm:py-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center sm:gap-12 gap-8">
                    {/* Left Content */}
                    <div
                        className="flex flex-col gap-8 lg:gap-10"
                    >
                        <div className="flex flex-col gap-4">
                            <Heading
                                pageTitle="Get the Best VPN to Use on WhatsApp"
                                titleBreaks={[3]}
                                titleHighlights={[7]}
                                highlightColor="text-[#25D366]"
                                titleColor="text-black"
                            />

                            <ul className="list-disc text-black sm:text-sm text-xs ml-5 mt-4 space-y-2">
                                <li>Change Your Computer (Windows) IP Address With One Click</li>
                                <li>Using Dodge VPN, you can securely access your WhatsApp account from anywhere in the world using one of the fastest VPN apps on the market (Windows). When logging into your Dual layer Secure VPN, you will get a secure internet connection regardless of who or where you are.</li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-black text-xs sm:text-sm font-normal">
                                When using a public or private network, your personal information is never at risk of being discovered.
                            </p>
                            <AvailableOn
                                iconSize={20}
                                variant="simple"
                                showTitle={false}
                                bgColor="bg-white"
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
                            {/* Main Messaging Image */}
                            <div className="relative w-full h-full z-10 transform translate-x-10 ">
                                <Image
                                    src="/banner/vpnformessagingheroimage.png"
                                    alt="Messaging App"
                                    fill
                                    quality={90}
                                    className="object-contain"
                                />
                            </div>

                            {/* Server List Small Overlay - Positioned Bottom Left */}
                            <div
                                className="absolute -bottom-10 right-20 sm:-left-10 z-20 w-[35%] h-[35%] hidden sm:block drop-shadow-xl "
                            >
                                <Image
                                    src="/banner/vpnformusicserverlist.svg"
                                    alt="Server List"
                                    fill
                                    quality={100}
                                    className="object-contain"
                                />
                            </div>

                            {/* All Servers List Overlay - Positioned Right */}
                            <div
                                className="absolute top-50 -right-15 z-20 h-[50%] w-[35%] hidden lg:block backdrop-blur-xs rounded-sm"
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

export default VPNMessagingHero;
