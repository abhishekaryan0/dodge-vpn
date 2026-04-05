
'use client';
import Image from 'next/image';
import Button from '@/components/global/Button';
import Heading from '@/components/global/Heading';

const FeaturesHero = () => {
    return (
        <section className="relative overflow-hidden bg-white py-4 sm:py-16">
            <div className="mx-auto max-w-350 px-4 2xl:p-0">
                <div className="grid grid-cols-1 items-center gap-6 sm:gap-12 lg:grid-cols-2">
                    {/* Text Content */}
                    <div
                        className="z-10 flex flex-col justify-evenly h-full"
                    >
                        <Heading
                            pageTitle="DodgeVPN Features"
                            description="Secure all types of usage, such as devices/connections while online, with DodgeVPN's privacy, safety, and unlimited usage across all your devices at all times."
                            className='mb-10'
                        />
                        <Button withArrow size="lg" className="w-fit" variant='primary' href='/pricing' >
                            Get Dodge VPN
                        </Button>
                    </div>

                    {/* Image Content */}
                    <div
                        className="relative"
                    >
                        <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
                            <Image
                                src="/features/feature-hero.png"
                                alt="DodgeVPN Features Mockup"
                                width={700}
                                height={600}
                                className="h-auto w-full object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesHero;
