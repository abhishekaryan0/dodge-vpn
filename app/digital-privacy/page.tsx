import DigitalPrivacyHero from '@/components/digital-privacy/DigitalPrivacyHero'
import AvailablePlatforms from '@/components/global/AvailablePlatforms';
import DigitalPrivacyFeatures from '@/components/digital-privacy/DigitalPrivacyFeatures';
import VpnBanner from '@/components/global/VpnBanner';
import GlobalServerList from '@/components/global/GlobalServerList';
import { FAQSection } from '@/components/global/FAQSection';
import { SECTION_GAP } from "@/const/const";

const privacyFaqs = [
    {
        question: "How does Dodge VPN Make My Privacy Safe?",
        answer: "Your internet connection is totally encrypted (meaning no one can read your data over the network), and your actual IP Address is hidden untraceably. As a result, no one will be able to monitor your online actions or take advantage of or gain access to any of your private information.",
        category: "General"
    },
    {
        question: "Can I use one Dodge VPN User Account for Multiple Devices?",
        answer: "Yes. With a single Dodge VPN User Account, you can secure multiple devices including Windows PC, Mac, Android Tablet, and/or iOS (iPhone/iPad), so your Privacy Protection is always assured.",
        category: "General"
    },
    {
        question: "Will Using A VPN Increase My Internet Speed Limits?",
        answer: "Dodge VPN has been specially designed to provide excellent speed and performance. You may safely use Dodge VPN to stream, surf, or play games while benefiting from ultra-high speed, secure server connections around the world.",
        category: "General"
    }
];

const page = () => {
    return (
        <main >
            <section className={`sm:bg-[#F2F2F266] ${SECTION_GAP}`}>
                <DigitalPrivacyHero />
            </section>
            <section className={` ${SECTION_GAP}`}>
                <DigitalPrivacyFeatures 
                    featuresOverride={{
                        'Data Encryption': {
                            title: "Advanced Encryption Technology",
                            description: "Digital privacy has become increasingly important in the world we live in. With advanced encryption technology provided by Dodge VPN, you can ensure that your Internet connection is secure and that your personal data is protected against hackers, trackers, and third-party surveillance.\n\nWhether you are browsing the Internet, streaming video, playing games, or working remotely, you can rest assured that Dodge VPN will keep your data protected from unwanted access and that your Internet activity will remain anonymous."
                        },
                        'Hidden IP Address': {
                            title: "Masked IP Address",
                            description: "Your IP address represents your geographical location and your online identity; however, by using Dodge VPN, you will prevent others from knowing your IP address. Dodge VPN will mask your real IP address with a secure virtual one, giving you the ability to remain anonymous while browsing the Internet, and allowing you to access the Internet without restrictions.\n\nYou can use public Wi-Fi without fear of your data being stolen and have full security online with no decrease in performance or speed."
                        }
                    }}
                />
            </section>
            <section className={`border-t-2 border-gray-200 sm:mt-10 pt-8 sm:mb-10 mb-8 border-b-2 max-w-350 mx-auto ${SECTION_GAP}`}>
                <h2 className="text-center lg:text-2xl px-4 sm:text-xl text-sm font-normal italic text-gray-500 mb-4 sm:mb-8 ">Choose Dodge VPN for trusted digital privacy protection, anonymous browsing, and a safer online experience—anytime, anywhere.</h2>
                <AvailablePlatforms showTitle={false} />
            </section>
            <section className={`${SECTION_GAP}`}>
                <VpnBanner 
                    title="Keep Your Identity Safe With DodgeVPN"
                    description="One user account secures all your domestic and international devices though protecting you with an unrestricted level of encryption along with ensuring that your internet connection and your real IP Address are both fully concealed. Thus your online behaviour is kept entirely confidential."
                />
            </section>
            <section className={`bg-[#F2F2F266] ${SECTION_GAP}`}>
                <GlobalServerList 
                    title="Virtual Servers All Over the World"
                    description="With one account, you can experience fast, secure access to unrestricted browsing, streaming and gaming, no matter where you are located."
                />
            </section>
            <section className={`${SECTION_GAP}`}>
                <FAQSection 
                    title="Frequently Asked Questions"
                    faqsOverride={privacyFaqs}
                />
            </section>

        </main>
    )
}

export default page