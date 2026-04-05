import Image from 'next/image';
import Button from '@/components/global/Button';
import Heading from '@/components/global/Heading';

const DigitalPrivacyHero = () => {
    return (
        <section className="relative overflow-hidden">
            <div className="mx-auto max-w-350 px-4 2xl:p-0">
                <div className="grid grid-cols-1 items-center gap-6  sm:gap-12 lg:grid-cols-2">
                    {/* Text Content */}
                    <div className="z-10 flex flex-col justify-evenly items-start h-full">
                        <Heading
                            pageTitle="Digital Privacy At Dodge VPN"
                            description="Dodge VPN provides anonymous browsing, privacy on the Internet, and security when accessing the Internet wherever you are, at any time, through a Reliable digital privacy solution."
                            descHighlights={[]}
                            titleBreaks={[2]}
                            className='mb-10 text-center lg:text-left'
                        />
                        <Button withArrow size="lg" className="w-fit  lg:mx-0" variant='primary' href='/pricing' >
                            Get Dodge VPN
                        </Button>
                    </div>

                    {/* Image Content */}
                    <div className="relative">
                        <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
                            <Image
                                src="/features/digital-privacy.png"
                                alt="Digital Privacy Shield"
                                width={600}
                                height={500}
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

export default DigitalPrivacyHero;
