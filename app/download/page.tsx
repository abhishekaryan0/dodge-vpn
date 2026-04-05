import DownloadHero from "@/components/download/DownloadHero";
import AvailableDevices from "@/components/download/AvailableDevices";
import DownloadSteps from "@/components/global/DownloadSteps";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";
import ProtectedApps from "@/components/global/ProtectedApps";
import Workflow from "@/components/global/Workflow";
import { FAQSection } from "@/components/global/FAQSection";
import { SECTION_GAP } from "@/const/const";

const DownloadPage = () => {
    return (
        <main>
            <DownloadHero />

            <section className={SECTION_GAP}>
                <DownloadSteps />
            </section>
            <section className={SECTION_GAP}>
                <ProtectedApps />
            </section>
            <section className={SECTION_GAP}>
                <OurKeyFeatures />
            </section>
            <section className={SECTION_GAP}>
                <AvailableDevices />
            </section>
            <section className={`${SECTION_GAP}`}>
                <Workflow />
            </section>
            <section className={`${SECTION_GAP}`}>
                <FAQSection />
            </section>

        </main>
    );
};

export default DownloadPage;