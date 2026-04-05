import Image from "next/image"
import Heading from "./Heading"

const advanceFeatures = [
    {
        title: "One Account, All Devices",
        icon: "/features/digital-privacy.png",
        description: "With just one DodgeVPN account, you’ll be able to secure multiple devices with complete, seamless privacy throughout your digital world."
    },
    {
        title: "No-Logs Policy",
        icon: "/features/no-log-policy.png",
        description: "DodgeVPN keeps your online activities private. You’ll never have to worry about your activity being tracked, logged, or stored with DodgeVPN."
    },
    {
        title: "Kill Switch",
        icon: "/features/kill-switch.png",
        description: "If your connection drops, the DodgeVPN Kill Switch feature will immediately kill your internet connection, so your data will stay private."
    },
    {
        title: "No Borders",
        icon: "/features/no-borders.png",
        description: "With our global server network, you’ll have the ability to access the internet from anywhere in the world without having to deal with restrictive sourcing or out-of-date regional content."
    },
    {
        title: "Dedicated Wi-Fi Protection",
        icon: "/features/wifi-protection.png",
        description: "Securing your connection on any of the public or private Wi-Fi networks you access automatically gives you peace of mind that your data is protected from potential threats."
    },
    {
        title: "Static IP",
        icon: "/features/static-ip.png",
        description: "If your services or applications need to connect to the internet with a constant IP address, DodgeVPN provides that for you."
    },
    {
        title: "Dedicated Servers",
        icon: "/features/dedicated-server.png",
        description: "When you have a server reserved solely for your use, your data protection comes with the added benefits of increased performance, reliability, and privacy."
    },
    {
        title: "Split Tunneling",
        icon: "/features/split-tunneling.png",
        description: "Choose which apps you want running through DodgeVPN and which you want to access directly over the internet to get more speed and control."
    },
    {
        title: "Categorized by Use",
        icon: "/features/firewall.svg",
        description: "With DodgeVPN, you have the convenience of selecting the optimal server for your needs and preferences, including streaming, browsing, gaming, and safety."
    }
];

export const FeaturesGrid = ({
    featureOverrides,
    except = []
}: {
    featureOverrides?: Record<string, { title?: string; description?: string }>;
    except?: string[];
}) => {
    const filteredFeatures = advanceFeatures.filter(f => !except.includes(f.title));
    return (
        <>
            {filteredFeatures.map((feature, index) => {
                const override = featureOverrides?.[feature.title];
                return (
                <div
                    key={index}

                    className="group relative flex flex-col items-center rounded-xl shadow-sm border border-gray-100 bg-white p-4 sm:p-6 text-center transition-all hover:shadow-md"
                >
                    <div className=" flex h-24  sm:h-28  lg:h-32 w-full mb-2 sm:mb-4  items-center justify-center">
                        <Image
                            src={feature.icon}
                            alt={feature.title}
                            width={1000}
                            height={1000}
                            quality={90}
                            className="h-full w-full object-contain"
                        />
                    </div>

                    <Heading
                        cardTitle={override?.title || feature.title}
                        description={override?.description || feature.description}
                        align="left"
                    />
                </div>
                );
            })}
        </>
    )
}
