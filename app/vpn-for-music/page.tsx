import AvailablePlatforms from "@/components/global/AvailablePlatforms";
import DownloadSteps from "@/components/global/DownloadSteps";
import { FAQSection } from "@/components/global/FAQSection";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import ProtectedApps from "@/components/global/ProtectedApps";
import VirtualServers from "@/components/global/VirtualServers";
import Workflow from "@/components/global/Workflow";
import VPNMusicHero from "@/components/vpn-for-music/VPNMusicHero";

import { SECTION_GAP } from "@/const/const";

const musicFaqs = [
    {
        question: "Will a VPN help me Access Music that is Not Available In My Country?",
        answer: "Yes. If you want to listen to music that is not available in your geographical region, you can connect to a server in another geographical region and have access to that country's music on its streaming service.",
        category: "General"
    },
    {
        question: "Will My Music Service Be Slow When I Use VPN?",
        answer: "Dodge is a privacy-VPN capable of streaming music fast and with minimal interruptions, using very fast servers.",
        category: "General"
    },
    {
        question: "Are My Music Listening Activities Private Using a VPN?",
        answer: "Yes. Using a Dodge Privacy-VPN, your traffic will be encrypted using an Advanced Encryption Standard to protect you from tracking your browsing history or having access to any of your personal data.",
        category: "General"
    }
];

const page = () => {
    return (
        <main>
            <VPNMusicHero />
            <section className={SECTION_GAP}>
                <AvailablePlatforms />
            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps 
                    title="3 Easy Steps to Download and Use Dodge VPN"
                    description="One account provides unlimited privacy, from anywhere you are, for all of your devices."
                    stepsOverride={[
                        { id: 1, title: "Create Your Account", description: "In a matter of minutes, you can create an account and secure your online music experience. A single account protects your entire range of devices through one subscription." },
                        { id: 2, title: "Download & Log In", description: "To activate secure access, simply install the Dodge VPN app on your device and log into your account." },
                        { id: 3, title: "Connect to a Server", description: "Select a server from our extensive network and connect to it immediately. Start streaming music in the comfort and privacy of your own home, with no restrictions." }
                    ]}
                />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps 
                    title="Discover the Benefits of Using Other Protected Apps for Your Device"
                    description="The Dodge VPN will protect all your devices with one account — offering limitless privacy while you're on the go."
                    titleHighlights={[]}
                />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures 
                    title="Core Features of the Dodge VPN"
                    description=""
                    except={['countries']}
                    featureOverrides={{
                        'streaming': { title: "Unrestricted Listening", description: "Listen to music without lag or region restrictions." },
                        'killswitch': { title: "Protection Against Leaks and Kill Switch", description: "Your connection is protected by a firewall, so no illegal traffic can leak, and your real IP address is hidden." },
                        'nologs': { title: "No Tracking Policy", description: "Your music preferences and listening history are never monitored, saved, or shared." },
                        'autoconnect': { title: "Auto Connect and Switch Location Easily", description: "Within seconds, you can automatically connect to the fastest VPN server and switch locations seamlessly." },
                        'categorized': { title: "Smart Server Categories", description: "Select a server from one of four categories: streaming, social media, gaming, or music." },
                        'encryption': { title: "Encryption Strong Enough for the Military", description: "Your privacy is protected with the strongest encryption available on any network." }
                    }}
                />
            </section>
            <section className={SECTION_GAP}>
                <VirtualServers 
                    title="Worldwide Virtual Servers"
                    description="Connect to Fast and Secure Global Servers in Over 60+ Countries for Access to the World's Largest Music Library."
                />
            </section>
            <section className={SECTION_GAP}>
                <Workflow 
                    sectionTitle="Including in Your Daily Music Routine"
                    titleHighlights={[]}
                    description="Dodge will keep your connection safe and secure no matter how many hours per day you stream, browse playlists or discover new music."
                />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={musicFaqs}
                />
            </section>
        </main>
    )
}

export default page