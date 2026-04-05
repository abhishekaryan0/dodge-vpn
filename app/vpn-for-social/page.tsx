import AvailablePlatforms from "@/components/global/AvailablePlatforms";
import DownloadSteps from "@/components/global/DownloadSteps";
import { FAQSection } from "@/components/global/FAQSection";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import ProtectedApps from "@/components/global/ProtectedApps";
import VirtualServers from "@/components/global/VirtualServers";
import Workflow from "@/components/global/Workflow";
import VPNSocialHero from "@/components/vpn-for-social/VPNSocialHero"
import { SECTION_GAP } from "@/const/const";

const socialFaqs = [
    {
        question: "How will virtual servers enhance my online experience?",
        answer: "Virtual servers will allow you to connect instantaneously with other countries, giving you access to all the content on the web worldwide; provide better stability for your connection; and help you browse the web securely from anywhere.",
        category: "General"
    },
    {
        question: "Can I use 1 Dodge VPN account to protect multiple devices?",
        answer: "Yes, you can use a single Dodge VPN account to protect an unlimited number of devices, including Windows, macOS, Android and iOS. You will be able to enjoy complete privacy while using all of those devices with your 1 subscription.",
        category: "General"
    },
    {
        question: "Will my internet speed decrease while connecting to international servers?",
        answer: "Dodge VPN has optimised high-speed servers in every country that we serve. All of our servers use proprietary smart server technology that ensures you have a fast and stable connection when using the internet for web browsing, streaming video and using social media.",
        category: "General"
    }
];

const page = () => {
    return (
        <main>
            <VPNSocialHero />
            <section className={SECTION_GAP}>
                <AvailablePlatforms />

            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps 
                    title="3 Easy Steps To Get a Dodge VPN For Your Social Media Accounts"
                    description="Protect all your devices with one single account — unlimited private browsing on the go."
                    stepsOverride={[
                        { id: 1, title: "Create an account", description: "Easily create your Dodge VPN account in less than a minute. Purchase a single subscription and have access to the VPN service for the entire term for all your devices while browsing social networks from anywhere." },
                        { id: 2, title: "Download and Sign In", description: "Download the Dodge VPN App onto your device (Windows, Android, iPhone or Mac). Enter your credentials and immediately enter the Dodge VPN service and start using our fast VPN server locations worldwide." },
                        { id: 3, title: "Connect to a Server", description: "Select a server and connect with only one click. Instantly change your IP address and have secure access to your favourite social media sites without restrictions." }
                    ]}
                />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps title="Check Other Protected Apps for you" titleHighlights={[3]} />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures 
                    title="Why choose the best Dodge VPN for Social Media?"
                    description="Protect Yourself While You browse and share online\nYou can share and browse the web knowing that Dodge VPN will encrypt your connection, protecting it from hackers and keeping your personal information private from third-party tracking."
                    except={['countries']}
                    featureOverrides={{
                        'streaming': { title: "Smooth Streaming and Live Content", description: "Experience seamless viewing of live videos, reels and streams without buffering. High-speed servers provide a seamless experience on social media, anywhere in the world." },
                        'killswitch': { title: "Built-in Firewall and Kill Switch", description: "The built-in firewall will block traffic leaks, DNS and IPV6 leaks. If you lose connection, the kill switch will automatically secure your data against unsecured exposure." },
                        'nologs': { title: "No Logging Policy", description: "We do not track, log or share your web and social media behaviours; your activity remains private." },
                        'autoconnect': { title: "Automatically Connect, and Easily Switch", description: "Whether you want to automatically connect to a fast server or switch to a different location in seconds, change your IP address for fast, safe and unrestricted access." },
                        'categorized': { title: "Smart Server Types", description: "Choose a server that meets your requirements for speed, streaming, gaming or blocking ads." },
                        'encryption': { title: "Bank-grade Encryption", description: "Advanced encryption technology secures all your confidential information and keeps your identity secret while online, even when using a public Wi-Fi connection." }
                    }}
                />
            </section>
            <section className={SECTION_GAP}>
                <VirtualServers 
                    title="Virtual Servers Around the Globe"
                    description="Dodge VPN offers a worldwide network of fast virtual servers in over 60 countries. You will be able to connect to your desired virtual location for secure and unrestricted access to the internet from anywhere."
                />
            </section>
            <section className={SECTION_GAP}>
                <Workflow titleHighlights={[0, 1, 2, 3, 4, 5, 6, 7]} />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={socialFaqs}
                />
            </section>
        </main>
    )
}

export default page