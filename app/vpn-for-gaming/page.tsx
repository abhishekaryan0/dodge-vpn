import VPNGameHero from "@/components/vpn-for-gaming/VPNGameHero";
import AvailablePlatforms from "@/components/global/AvailablePlatforms";
import ProtectedApps from "@/components/global/ProtectedApps";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import DownloadSteps from "@/components/global/DownloadSteps";
import GlobalServerList from "@/components/global/GlobalServerList";
import Workflow from "@/components/global/Workflow";
import { FAQSection } from "@/components/global/FAQSection";

import { SECTION_GAP } from "@/const/const";

const gamingFaqs = [
    {
        question: "Can I connect multiple devices to one Dodge VPN Account at once?",
        answer: "Yes, any device that connects to the Internet from your Dodge VPN Account (Windows, mobile phone, etc) is protected by all of your devices simultaneously.",
        category: "General"
    },
    {
        question: "Will using the Dodge VPN Slow Down My Internet?",
        answer: "No, you won’t notice a significant difference in speed while browsing, streaming and playing games via our High-Speed Optimized Servers.",
        category: "General"
    },
    {
        question: "Is it safe to use Dodge VPN over a public Wi-Fi connection?*",
        answer: "Yes, Dodge VPN will encrypt your data and prevent your device from leaking data over a public Wi-Fi connection.",
        category: "General"
    }
];

const page = () => {
    return (
        <main>
            <VPNGameHero />
            <section className={SECTION_GAP}>
                <AvailablePlatforms title="Available on" />
            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps 
                    title="Dodge VPN - 3 Steps to Download"
                    description="One account to protect your device from unwanted, unlimited privacy everywhere."
                    stepsOverride={[
                        { id: 1, title: "Create an Account", description: "It's quick and easy to create a free account so you can have access to surf, stream, and game securely from anywhere you want in the world." },
                        { id: 2, title: "Download Dodge VPN and login", description: "Download the application onto your chosen device, then use the simple login process to connect and have access to fast, reliable and secure internet through the click of a button." },
                        { id: 3, title: "Connect to a VPN Server", description: "You can choose from our list of global VPN Servers and once you find a server you like, you can connect in seconds to protect your data and to have access to things without limits." }
                    ]}
                />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps title="Check Other Protected Apps for you" titleHighlights={[3]} />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures 
                    title="Our Features"
                    description="• With one account for all devices, you get unlimited privacy, no matter where you go."
                    except={['countries']}
                    showAutokillswitch={true}
                    featureOverrides={{
                        'streaming': { title: "Non-Stop Streaming and Gaming", description: "Watching TV or playing games without any buffering or latency is great. Get secure access to sports, entertainment, and applications while you're travelling the world (i.e. access without restrictions)." },
                        'killswitch': { title: "Firewall That Exceeds the Kill Switch", description: "Our intelligent firewall prevents traffic leaks and DNS/IPv6 leaks, providing complete security for your connection." },
                        'autokillswitch': { title: "Automatic Kill Switch", description: "Should your VPN connection drop off unexpectedly, the kill switch will immediately terminate internet access (to avoid revealing your real IP address)." },
                        'nologs': { title: "Strict No-Log Policy", description: "We'll put your privacy first—no tracking, storage or sharing of your online activities, period." },
                        'autoconnect': { title: "Auto Connecting and Easy Switching", description: "Connect automatically and switch between multiple servers on our global network with ease." },
                        'categorized': { title: "Specially Categorised Servers", description: "Select the best performing server for your needs based on your criteria (i.e. Fastest, Streaming, Gaming, Ad-blocking, etc.)." },
                        'encryption': { title: "Military Grade Encryption", description: "Secures your data with the best available encryption technology for maximum security and privacy." }
                    }}
                />
            </section>

            <section className={`bg-[#F2F2F266] ${SECTION_GAP}`}>
                <GlobalServerList 
                    title="Global Server Network"
                    description="You can connect to virtual Servers worldwide in over 64 countries, including the USA, the United Kingdom, Germany, France, India, Japan, Australia, the United Arab Emirates, and so forth. Worldwide use of virtual Servers. One account provides unlimited privacy for each device all day, every day."
                />
            </section>
            <section className={SECTION_GAP}>
                <Workflow 
                    sectionTitle="Adding Dodge VPN to your everyday routine"
                    description="With one account, you can have unlimited privacy across all devices and anywhere you work or use the Internet (home, work, while on-the-go). Whenever you connect to the Internet, your connection is secured, and your current work habits will not change."
                    titleHighlights={[]}
                />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={gamingFaqs}
                />
            </section>
        </main>
    );
};

export default page;