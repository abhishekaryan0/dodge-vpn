import AvailablePlatforms from "@/components/global/AvailablePlatforms";
import DownloadSteps from "@/components/global/DownloadSteps";
import { FAQSection } from "@/components/global/FAQSection";
import GlobalServerList from "@/components/global/GlobalServerList";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import ProtectedApps from "@/components/global/ProtectedApps";
import VirtualServers from "@/components/global/VirtualServers";
import Workflow from "@/components/global/Workflow";
import VPNSportsHero from "@/components/vpn-for-sports/VPNSportsHero"
import { SECTION_GAP } from "@/const/const";

const sportsFaqs = [
    {
        question: "Are VPNs allowed to be used in my country?",
        answer: "Most nations permit the utilize of VPNs, yet regional laws will affect the rules and regulations in place. Always verify the applicable local laws before utilizing a VPN service.",
        category: "General"
    },
    {
        question: "Can a VPN improve my download speed?",
        answer: "Although a VPN cannot enhance or repair your base Internet speed, it may terminate Internet Service Provider (ISP) throttling and may result in a speedier and smoother streaming or an improved gaming experience.",
        category: "General"
    },
    {
        question: "Does a VPN make my IP address untraceable?",
        answer: "Yes, a VPN does conceal your IP address by masking it and providing you with the IP address of the server you connect to, helping you to secure your privacy and maintain confidentiality of your identity and location on the Internet.",
        category: "General"
    }
];

const page = () => {
    return (
        <main>
            <section>
                <VPNSportsHero />
            </section>
            <section className={SECTION_GAP}>
                <AvailablePlatforms />

            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps 
                    title="Quick Steps to Download Dodge VPN"
                    description="Dodge VPN offers all-device protection and unlimited privacy anywhere you go. Getting started with Dodge is extremely easy."
                    stepsOverride={[
                        { id: 1, title: "Set up Account", description: "Use your email address to sign up for an account in just seconds. Pick the package that fits you best and get instant access to secure, private internet." },
                        { id: 2, title: "Download and Sign in", description: "Simply download the Dodge VPN app to your device (or computers) - Windows, Mac, Android, or IOS - to connect to your account and have a secure connection." },
                        { id: 3, title: "Connect to Secure Server", description: "Select from a variety of global locations for your server (USA, UK, Germany, France, etc.) and tap to connect to change your IP address and browse, stream or game safely on the internet." }
                    ]}
                />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps title="Discover Additional Protected Applications for Yourself" titleHighlights={[]} />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures 
                    title="Features for Your Privacy"
                    description="Dodge VPN can protect all the apps you use - whether they are games, streaming services or web browsers - through one account for all your devices, offering unlimited privacy no matter where you go."
                    except={['countries']}
                    featureOverrides={{
                        'streaming': { title: "Unlimited Streaming & Gaming", description: "Enjoy uninterrupted online gaming and rapid streaming of videos with high-speed VPN servers. Access worldwide content sources for entertainment (movies/shows) and live sporting events anywhere in the world securely." },
                        'killswitch': { title: "Advanced Security Features", description: "Dodge VPN provides advanced security protection from data breaches such as traffic fingerprints, DNS leaks, and IPv6 leaks. When you lose a connection using a VPN, the kill switch will automatically shut off your Internet connection until the VPN is reestablished, keeping your data safe at all times." },
                        'nologs': { title: "No Logs Policy", description: "Your privacy matters at Dodge VPN; we never log, retain or share any of your browsing history or activity." },
                        'autoconnect': { title: "Automatic Connection / Quick Switching", description: "Automatically connect to the fastest available VPN server or switch between locations with a single click; it’s that easy to do." },
                        'categorized': { title: "Smart Connection Categories", description: "Filter servers by whether they are optimal for gaming, streaming video or browsing at high speed." },
                        'encryption': { title: "Military Grade Encryption", description: "Using state-of-the-art encryption technologies, your data will be protected from hackers, advertisers, and your ISP when using public Wi-Fi services." }
                    }}
                />
            </section>
            <section className={SECTION_GAP}>
                <VirtualServers />
            </section>
            <section className={SECTION_GAP}>
                <Workflow titleHighlights={[0, 1, 2, 3, 4, 5, 6, 7]} />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={sportsFaqs}
                />
            </section>
        </main>
    )
}

export default page