import { FeaturesGrid } from "../global/FeaturesGrid"
import Heading from "../global/Heading"

export const AdvanceFeatures = ({
    title,
    description,
    featureOverrides,
    except
}: {
    title?: string;
    description?: string;
    featureOverrides?: Record<string, { title?: string; description?: string }>;
    except?: string[];
}) => {
    return (
        <>
            <Heading
                sectionTitle={title || "Advance Features"}
                description={description}
                align="center"
                titleColor="text-black"
                className="mb-4 sm:mb-10 text-center"
            />
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 gap-4 mx-auto px-4  max-w-350">
                <FeaturesGrid featureOverrides={featureOverrides} except={except} />
            </section>

        </>

    )
}

