
import Heading from '@/components/global/Heading';
import { FeaturesGrid } from '../global/FeaturesGrid';

export const Features = () => {
    return (
        <section className="bg-white">
            <div className="mx-auto max-w-350 px-4  2xl:0">

                <div className="grid grid-cols-1 gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">

                    <div
                        className="flex flex-col justify-start text-left"
                    >
                        <Heading
                            pageTitle="Our Features"
                            titleHighlights={[1]}
                            description="Every device is protected by a single dedicated DodgeVPN account with tools for fast, secure, safe internet access for anything you do online while travelling."
                            descSize="lg:text-[32px] sm:text-xl text-base"
                        />
                    </div>
                    <FeaturesGrid />
                </div>
            </div>
        </section>
    );
};

