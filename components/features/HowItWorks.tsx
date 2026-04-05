"use client"
import Image from "next/image";
import Heading from "@/components/global/Heading";
import Button from "@/components/global/Button";

interface HowItWorksItem {
    id: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    reverse?: boolean;
    additionalImage?: string;
    additionalImageAlt?: string;
}

interface HowItWorksProps {
    except?: string[];
    title?: string;
    description?: string;
    itemOverrides?: Record<string, { title?: string, description?: string }>;
}

const howItWorksData: HowItWorksItem[] = [
    {
        id: "block-content",
        title: "Block all the Unwanted Content",
        description:
            "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited.",
        image: "/FIREWALL/blocked-banned.png",
        imageAlt: "Block Content",
    },
    {
        id: "wifi-protection",
        title: "Wi-fi Protection",
        description:
            "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited.",
        image: "/FIREWALL/Wifi-protection.png",
        imageAlt: "Wi-fi Protection",
        reverse: true,
    },
    {
        id: "smart-location",
        title: "Smart Location Selection",
        description:
            "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited.",
        image: "/FIREWALL/server.png",
        imageAlt: "Server Selection",
        additionalImage: "/FIREWALL/speedo-meter.png",
        additionalImageAlt: "Speed Meter",
    },
    {
        id: "digital-privacy",
        title: "Digital Privacy",
        description:
            "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited.",
        image: "/features/digital-privacy.png",
        imageAlt: "Digital Privacy",
        reverse: true,
    },
];

const HowItWorks = ({ except = [], title, description, itemOverrides }: HowItWorksProps) => {
    const filteredData = howItWorksData.filter(
        (item) => !except.includes(item.id)
    );

    return (
        <section className="overflow-hidden">
            <div className="mx-auto max-w-350 px-4 2xl:px-0">

                {/* Header */}
                <div className="mb-8 sm:mb-16 text-center">
                    <Heading
                        sectionTitle={title || "How it Works"}
                        titleHighlights={[2]}
                        description={description || "One account protects all your devices — unlimited privacy, anywhere you go."}
                        align="center"
                        descHighlights={[8]}
                    />
                </div>

                {/* Cards */}
                <div className="space-y-4 sm:space-y-8">
                    {filteredData.map((item) => (
                        <div
                            key={item.id}
                            className={`flex flex-col items-center h-full gap-6 sm:gap-6 lg:flex-row ${item.reverse ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Text */}
                            <div
                                className="flex-1 w-full flex flex-col items-start justify-between text-center lg:text-left"
                            >
                                <Heading
                                    cardTitle={itemOverrides?.[item.id]?.title || item.title}
                                    titleBreaks={[2]}
                                    description={itemOverrides?.[item.id]?.description || item.description}
                                    className="mb-8"
                                    descHighlights={[8]}
                                />

                                <Button
                                    variant="secondary"
                                    size="lg"
                                    withArrow
                                    href="/what-is-vpn#features"
                                    className="sm:mt-12"
                                >
                                    Learn More
                                </Button>
                            </div>

                            {/* Image */}
                            <div
                                className="flex-1 w-full relative"
                            >
                                {item.additionalImage ? (
                                    <div className="relative mx-auto max-w-[250px] sm:max-w-[500px] flex items-center justify-center">
                                        <div className="relative z-0 translate-x-12 translate-y-4">
                                            <Image
                                                src={item.image}
                                                alt={item.imageAlt}
                                                width={350}
                                                height={550}
                                                className="h-auto w-full object-contain"
                                            />
                                        </div>

                                        <div className="absolute -left-4 sm:-left-24 top-1/2 -translate-y-1/2 z-10 w-2/3 max-w-[120px] sm:max-w-[250px]">
                                            <Image
                                                src={item.additionalImage}
                                                alt={item.additionalImageAlt || ""}
                                                width={350}
                                                height={350}
                                                className="h-auto w-full object-contain drop-shadow-2xl"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mx-auto max-w-[600px]">
                                        <Image
                                            src={item.image}
                                            alt={item.imageAlt}
                                            width={600}
                                            height={450}
                                            className="h-auto w-full object-contain"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
