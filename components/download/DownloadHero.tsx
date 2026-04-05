"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import AvailableOn from '../global/AvailableOn';

const DownloadHero = () => {
    return (
        <section className="relative sm:py-10 py-4 overflow-hidden">
            {/* Background Shape */}
            <div
                className="absolute top-0 left-0 w-full h-full -z-10  pointer-events-none"
            >
                <Image
                    src="/download/download_hero_horizontal_shape.png"
                    alt="Background Shape"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            <div className="mx-auto px-4 relative z-10 max-w-350">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-10 lg:justify-center">
                    {/* Left Content */}
                    <div
                        className="flex flex-col sm:gap-10 gap-6"
                    >
                        <div className="flex flex-col gap-4">
                            <Heading pageTitle="Download DodgeVPN" />

                            <ul className='list-disc text-gray-500  sm:text-base text-sm ml-5 sm:mt-4'>
                                <li >
                                    change your IP address on Windows with a click.
                                </li>
                                <li>
                                    Access content securely with one of the fastest VPN apps for Windows.
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-col sm:gap-6 gap-4">
                            <p className="text-gray-500 text-sm sm:text-base font-normal">
                                Protect your data from being discovered
                            </p>
                            <AvailableOn
                                iconSize={24}
                                variant='simple'
                                showTitle={false}
                            />

                            <div className="sm:pt-4 pt-0 ">
                                <Button size="lg" variant="primary">
                                    Download Now
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Visuals */}
                    <div
                        className="relative flex items-center justify-center lg:justify-center "
                    >
                        <div className="relative w-full aspect-square flex items-center justify-center justify-self-auto">
                            {/* Shield Outline */}
                            <div className="absolute inset-0">
                                <Image
                                    src="/download/download_hero_shield_shape.png"
                                    alt="Shield"
                                    fill
                                    className="object-contain"
                                />
                                <div className="absolute inset-0 z-1 w-[110%] h-[110%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <Image
                                        src="/download/download_hero_shield-cover.png"
                                        alt="Shield Cover"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>

                            {/* Main Multi-Device Image */}
                            <div
                                className="absolute z-10 w-full h-full sm:w-[120%] sm:h-[90%] right-5 sm:right-0 "
                            >
                                <Image
                                    src="/download/download_hero_image.png"
                                    alt="DodgeVPN on Multi-Devices"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Center "Available on" section as per design */}
                <div
                    className="mt-12 sm:mt-0"
                >
                    <AvailableOn
                        title="Available on"
                        className="items-center text-center"
                        variant="card"
                    />
                </div>
            </div>
        </section >
    );
};

export default DownloadHero;
