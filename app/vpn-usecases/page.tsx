import { VPNUseCasesHero } from "@/components/vpn-usecases/VPNUseCasesHero"
import VPNUsageByCategories from "@/components/vpn-usecases/VPNUsageByCategories"
import DownloadSteps from "@/components/global/DownloadSteps";
import AvailableDevices from "@/components/download/AvailableDevices";
import { FAQSection } from "@/components/global/FAQSection";
import { SECTION_GAP } from "@/const/const";

const page = () => {
    return (
        <main>
            <VPNUseCasesHero />
            <section className={SECTION_GAP}>
                <VPNUsageByCategories />
            </section>
            <section className={SECTION_GAP}>
                <DownloadSteps />
            </section>
            <section className={SECTION_GAP}>
                <AvailableDevices />
            </section>
            <section className={SECTION_GAP}>
                <FAQSection />
            </section>
        </main>
    )
}

export default page