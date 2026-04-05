import HowVPNWorks from '@/components/what-is-vpn/HowVPNWorks';
import WhatIsVPNHero from '@/components/what-is-vpn/WhatIsVPNHero';
import VpnBanner from '@/components/global/VpnBanner';
import { FAQSection } from '@/components/global/FAQSection';
import { SECTION_GAP } from '@/const/const';


import { FAQS } from '@/lib/constants';

const WhatIsVPNPage = () => {
    const whatIsVpnFaqs = [
        {
            question: "Is DodgeVPN Safe?",
            answer: "DodgeVPN is safe to use because DodgeVPN uses industry-standard encryption and has a strict no-log policy, which means that your data or online activity is never saved by DodgeVPN and will remain private and secure at all times while being protected.",
            category: "General"
        },
        {
            question: "How Many Devices Can I Use With One Account?",
            answer: "With one DodgeVPN account, you can use DodgeVPN with as many devices as you want (to stay safe on your phone, laptop, tablet, etc., anywhere you go).",
            category: "General"
        },
        {
            question: "Does DodgeVPN Work On Public Wi-Fi?",
            answer: "Yes, DodgeVPN will encrypt your connection so that your data is safe and secure whether you are using a public or private Wi-Fi network. This protects against hackers, trackers, and unprotected networks.",
            category: "General"
        }
    ];

    return (
        <main className={`mx-auto w-full`}>
            <WhatIsVPNHero />
            <section id="how-vpn-works" className={`${SECTION_GAP}`}>
                <HowVPNWorks />
            </section>
            <section className={SECTION_GAP}>
                <VpnBanner 
                    title="Protecting Your Privacy With A VPN"
                    description="By using a VPN, you are able to maintain your online privacy through encrypted connections and seamless security for all of your devices at all times, no matter where you are located."
                />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection 
                    title="Common Questions(FAQs)"
                    description="Find answers to some common questions regarding DodgeVPN, such as security and privacy, how many devices you can connect to with one subscription, and how to use DodgeVPN with public wi-fi networks."
                    faqsOverride={whatIsVpnFaqs}
                />
            </section>
        </main>
    )
}

export default WhatIsVPNPage;