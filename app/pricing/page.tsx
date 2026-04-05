import VpnBanner from '@/components/global/VpnBanner';
import { AdvanceFeatures } from '@/components/pricing/AdvanceFeatures';
import PricingPlans from '@/components/pricing/PricingPlans';
import GlobalServerList from '@/components/global/GlobalServerList';
import { FAQSection } from '@/components/global/FAQSection';
import { SECTION_GAP } from "@/const/const";

const pricingFaqs = [
    {
        question: "Does using DodgeVPN affect your Internet speed?",
        answer: "DodgeVPN optimizes performance, and has high-speed servers in every country, through which to establish a quick and stable connection and has very little effect on internet speed when browsing, streaming or downloading.",
        category: "General"
    },
    {
        question: "Can you choose which server to use?",
        answer: "Yes. With DodgeVPN, you can select server locations from around the world which allows you to change the way you see the internet and allows you to access content that you wouldn't normally be able to view.",
        category: "General"
    },
    {
        question: "What will happen if my VPN drops?",
        answer: "If your VPN connection drops, DodgeVPN automatically activates the Kill-Switch feature that blocks all internet traffic to keep your real IP address and data secure.",
        category: "General"
    }
];

const page = () => {
    return (
        <main className=" min-h-screen">

            <section className={`sm:bg-[#F2F2F266] fade-up ${SECTION_GAP}`}>
                <PricingPlans />
            </section>

            <section className={SECTION_GAP}>
                <AdvanceFeatures 
                    title="Advanced Features"
                    description="Tools made to maximize your privacy, security and control over your internet connection."
                    except={['One Account, All Devices']}
                    featureOverrides={{
                        'No-Logs Policy': { description: "Your online activities are not being tracked, stored or shared. The policy at DodgeVPN is to keep your privacy intact at all times." },
                        'Kill Switch': { description: "This feature blocks access to the internet if the VPN connection is dropped so that your data will never be exposed." },
                        'No Borders': { description: "Bypass geographic restrictions on the internet and access any website or service freely and without restriction, via global server access." },
                        'Dedicated Wi-Fi Protection': { description: "You will be protected on both public and private Wi-Fi networks due to automatic encryption performed by the VPN to protect your data." },
                        'Static IP': { description: "A consistent IP address is assigned to you to consistently provide the same services on the internet that require a consistent IP connection." },
                        'Dedicated Servers': { description: "The DodgeVPN network is dedicated to providing you with improved speed, reliability, and privacy by providing you with servers that provide the highest available performance and provide maximum security." },
                        'Split Tunneling': { description: "You are able to select which applications will be tunneled via the VPN and which applications will connect directly to the internet, allowing you better speed and flexibility while using the DodgeVPN." },
                        'Categorized by Use': { description: "You may easily identify which DodgeVPN servers have been optimized for streaming, browsing, gaming or providing enhanced security based on your needs." }
                    }}
                />
            </section>

            <section className={`${SECTION_GAP} px-4 fade-up`}>
                <VpnBanner />
            </section>

            <section id="server-location" className={`bg-[#F2F2F266] ${SECTION_GAP}`}>
                <GlobalServerList 
                    title="Virtual Worldwide Server Network"
                    description="DodgeVPN provides you with access to a huge selection of high-speed Virtual Servers across the globe to provide you with a secure and private connection to the Internet."
                />
            </section>

            <section className={`${SECTION_GAP}`}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    description="Need some more information? Check out our Frequently Asked Questions page for more information about how DodgeVPN protects your data and privacy."
                    faqsOverride={pricingFaqs}
                />
            </section>

        </main>
    );
};

export default page;
