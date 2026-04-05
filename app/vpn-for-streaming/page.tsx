import VPNDisneyHero from "@/components/vpn-for-disney/VPNDisneyHero"
import AvailablePlatforms from "@/components/global/AvailablePlatforms"
import ProtectedApps from "@/components/global/ProtectedApps";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import VirtualServers from "@/components/global/VirtualServers";
import Workflow from "@/components/global/Workflow";
import { FAQSection } from "@/components/global/FAQSection";
import { SECTION_GAP } from "@/const/const";

const streamingFaqs = [
    {
        question: "Can I use Dodge VPN at work all day long without interruption?",
        answer: "Absolutely; Dodge VPN is the only application that allows continuous use with the stability of both automatic reconnections and the ability to continue without interruption as long as you abide by the rules.",
        category: "General"
    },
    {
        question: "Will I be able to utilize virtual servers for both business and pleasure?",
        answer: "Dodge VPN's virtual servers are all tuned for various uses, including browsing the Internet, remote offices, streaming video, and playing video games, providing you with consistent and reliable performance regardless of your usage.",
        category: "General"
    },
    {
        question: "Will Dodge VPN protect all applications running on my device while I am connected?",
        answer: "Yes. When connected to Dodge VPN, all of your device's services and applications are encrypted until you disable this feature by using the split tunnelling feature on your device and are therefore secured from all malicious sources.",
        category: "General"
    }
];

const page = () => {
    return (
        <div>
            <VPNDisneyHero />
            <section className={` ${SECTION_GAP}`}>
                <AvailablePlatforms title="Available on" />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps title="Check Other Protected Apps for you" titleHighlights={[3]} />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures 
                    title="Here Are Our Features"
                    description="A single powerful account will protect all of your devices and allow you to have unlimited privacy and secure access from anywhere."
                    except={['categorized']}
                    featureOverrides={{
                        'streaming': {
                            title: "Enjoy A Safe Experience With Dodge VPN",
                            description: "No matter what type of activity you do with Dodge VPN, whether it be streaming, playing games, or using apps, you will enjoy an uninterrupted experience, while also having access to either sporting events or entertainment from anywhere globally."
                        },
                        'killswitch': {
                            title: "Advanced Firewall Protection",
                            description: "Dodge VPN has a built-in firewall that will protect all of your connections on all of your devices from leaks in your connections, DNS, and IP address, all while keeping your real identity as private as possible."
                        },
                        'encryption': {
                            title: "Kill Switch",
                            description: "If your connection drops, Dodge VPN will block your internet connection to ensure that your data is never exposed to the outside world."
                        },
                        'nologs': {
                            title: "No Logging Policy",
                            description: "Dodge VPN puts your privacy first. Dodge VPN does not log, store, or share any records of your internet activity at any time."
                        },
                        'countries': {
                            title: "Global Server Access",
                            description: "You can connect to secure and private servers all over the world with Dodge VPN and have the ability to browse the internet from virtually every country in the world using your virtual IP address."
                        },
                        'autoconnect': {
                            title: "Auto Connect and Switch Connection Locations Automatically",
                            description: "Dodge VPN automatically provides you with the fastest and most reliable connection to the server of your choice upon connecting, as well as gives you the ability to switch your connection from one country to another almost instantly."
                        }
                    }}
                />
            </section>
            <section className={SECTION_GAP}>
                <VirtualServers 
                    title="Virtual Servers Across the Globe"
                    description="Join the network of high-speed virtual servers around the world, keeping you secure and private while you surf, no matter where you are."
                />
            </section>
            <section className={SECTION_GAP}>
                <Workflow 
                    sectionTitle="Incorporate It into Your Daily Routine"
                    description="Effortlessly secure everything you do online with just one account, from any device, without losing privacy, security, and/or access to your work throughout the entire day."
                    titleHighlights={[]}
                />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={streamingFaqs}
                />
            </section>
        </div>
    )
}

export default page