import AvailablePlatforms from '@/components/global/AvailablePlatforms';
import DownloadSteps from '@/components/global/DownloadSteps';
import { FAQSection } from '@/components/global/FAQSection';
import OurKeyFeatures from '@/components/global/OurKeyFeatures';
import ProtectedApps from '@/components/global/ProtectedApps';
import VirtualServers from '@/components/global/VirtualServers';
import Workflow from '@/components/global/Workflow';
import VPNGmailHero from '@/components/vpn-for-gmail/VPNGmailHero';
import { SECTION_GAP } from '@/const/const';

const VPNForGmailPage = () => {
    return (
        <main>
            <VPNGmailHero />
            <section className={SECTION_GAP}>
                <AvailablePlatforms />
            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps title="Check Other Protected Apps for you" titleHighlights={[3]} />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures />
            </section>
            <section className={SECTION_GAP}>
                <VirtualServers />
            </section>
            <section className={SECTION_GAP}>
                <Workflow titleHighlights={[0, 1, 2, 3, 4, 5, 6, 7]} />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection />
            </section>        </main>
    )
}

export default VPNForGmailPage;