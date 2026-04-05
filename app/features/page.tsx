import FeaturesHero from "@/components/features/FeaturesHero";
import HowItWorks from "@/components/features/HowItWorks";
import { Features } from "@/components/features/OurFeatures";
import OurKeyFeatures from "@/components/global/OurKeyFeatures";

import { SECTION_GAP } from "@/const/const";

export default function page() {
    return (
        <main className={`flex flex-col `}>
            <section >
                <FeaturesHero />
            </section>

            <section className={` ${SECTION_GAP}`}>
                <Features />
            </section>

            <section className={`bg-[#F2F2F266] ${SECTION_GAP}`}>
                <HowItWorks 
                    title="How it works"
                    description="Within seconds of signing up, you'll have a secure and private way to browse with all your devices!"
                    itemOverrides={{
                        'block-content': {
                            title: "Block All Unwanted Content",
                            description: "By blocking unwanted Ads, Trackers, and Malicious Websites, you will make your internet experience safe, quick, and free of distractions."
                        }
                    }}
                />
            </section>

            <section className={` ${SECTION_GAP}`}>
                <OurKeyFeatures />
            </section>
        </main>
    );
}
