import Image from 'next/image';
import Heading from '@/components/global/Heading';

const privacyFeatures = [
    {
        title: "Data Encryption",
        description: "In today's connected world, digital privacy is more important than ever. Dodge VPN helps you stay safe online by encrypting your internet connection and protecting your personal data from hackers, trackers, and third-party surveillance. Whether you're browsing, streaming, or working remotely, Dodge VPN ensures your online privacy remains secure at all times.",
        image: "/global/data-encryption.png",
        alt: "Data Encryption Lock"
    },
    {
        title: "Hidden IP Address",
        description: "With Dodge VPN, your IP address stays hidden, your data stays private, and your freedom online stays intact. Our fast and secure VPN servers allow you to access the internet safely on public Wi-Fi, avoid data theft, and maintain complete internet security without slowing down your connection.",
        image: "/global/hidden-ip-address.png",
        alt: "Hidden IP Address Hacker"
    }
];

const DigitalPrivacyFeatures = ({ 
    featuresOverride 
}: { 
    featuresOverride?: Record<string, { title?: string, description?: string }> 
}) => {
    return (
        <>
            {privacyFeatures.map((feature, index) => {
                const isEven = index % 2 === 0;
                return (
                    <section key={feature.title} className={`relative overflow-hidden bg-white ${index === 0 ? "" : ""}`}>
                        <div className="mx-auto max-w-350 px-4 2xl:p-0">
                            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                                {/* Image Content */}
                                <div className={`relative ${isEven ? "order-2 lg:order-1" : "order-2"}`}>
                                    <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[550px] lg:max-h-[550px] h-full">
                                        <Image
                                            src={feature.image}
                                            alt={feature.alt}
                                            width={550}
                                            height={550}
                                            className="h-auto w-full object-contain lg:object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Text Content */}
                                <div className={`${isEven ? "order-1 lg:order-2" : "order-1"}`}>
                                    <Heading
                                        sectionTitle={featuresOverride?.[feature.title]?.title || feature.title}
                                        description={featuresOverride?.[feature.title]?.description || feature.description}
                                        className='mb-6'
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                );
            })}
        </>
    );
};

export default DigitalPrivacyFeatures;
