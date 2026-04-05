
import Image from 'next/image';
import Heading from './Heading';
import { Icon } from '@iconify/react';
import { countriesList } from '@/lib/constants';

const GlobalServerList = ({ title, description }: { title?: string, description?: string }) => {
    const displayCountries = countriesList.slice(0, 20);
    return (
        <section className="relative w-full max-w-350 mx-auto flex flex-col px-4 overflow-hidden">
            <div className="relative z-20 mb-5 sm:mb-10 text-center">
                <Heading
                    sectionTitle={title || "Virtual Servers All Over World"}
                    description={description || "One account gives complete protection and unlimited privacy across all your devices.\n"}
                    align="center"
                    titleHighlights={[1]}
                    highlightColor="text-[#8000ED]"
                />
            </div>

            <div className="flex-1 relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center  pointer-events-none z-0">
                    <div className="relative w-full h-full">
                        <Image
                            src="/global/worldmap.png"
                            alt="World Map Background"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 2xl:px-20 ">
                    <div className="grid grid-cols-3 lg:grid-cols-4 gap-y-6 sm:gap-y-10 md:gap-y-12 lg:gap-y-18 ">
                        {displayCountries.map((country) => (
                            <div
                                key={country.code}
                                className="flex items-center gap-3 sm:gap-6 group cursor-pointer"
                            >
                                <div className="w-4 h-3 sm:w-6 sm:h-6 lg:w-10 lg:h-8 relative overflow-hidden shadow-sm  shrink-0">
                                    <Icon
                                        icon={`flagpack:${country.code}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className="text-xs font-normal sm:text-base sm:font-medium text-black  transition-colors whitespace-nowrap">
                                    {country.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GlobalServerList;
