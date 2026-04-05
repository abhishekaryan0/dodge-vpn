
"use client"
import { useRef } from 'react';
import { Icon } from '@iconify/react';
import Heading from '@/components/global/Heading';
import Image from 'next/image';
import { countriesList } from '@/lib/constants';
import Button from './Button';
import ServerCarousel from './ServerCarousel';
import { autoConnectServer1, autoConnectServer2 } from '@/const/const';

interface FeatureItem {
    id: string;
    colSpan: string;
    bgClass: string;
    borderClass?: string;
    renderContent: () => React.ReactNode;
}

export default function OurKeyFeatures({ 
    title, 
    description,
    featureOverrides,
    except = [], 
    buttonVarient = "default",
    showAutokillswitch
}: { 
    title?: string, 
    description?: string,
    featureOverrides?: Record<string, {title?: string, description?: string}>,
    except?: string[], 
    buttonVarient?: string,
    showAutokillswitch?: boolean
}) {
    const containerRef = useRef<HTMLElement>(null);

    const features: FeatureItem[] = [
        // 1. Streaming & Gaming (Orbital)
        {
            id: 'streaming',
            colSpan: 'lg:col-span-2',
            bgClass: 'bg-white',
            borderClass: 'border border-gray-100',
            renderContent: () => {
                interface OrbitIcon {
                    type: 'icon' | 'image';
                    source: string;
                    alt?: string;
                    className: string;
                    containerClass: string;
                }

                const orbitIcons: OrbitIcon[] = [
                    {
                        type: 'icon',
                        source: 'logos:netflix-icon',
                        className: 'w-6 h-6 sm:w-10 sm:h-10 rounded-sm rotate-10',
                        containerClass: 'bottom-[50px] right-[280px] sm:bottom-[90px] sm:right-[490px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/sonyliv@2x.png',
                        alt: 'Sony',
                        className: 'w-7 h-7 sm:w-11 sm:h-11 rotate-12',
                        containerClass: 'bottom-[180px] right-[300px] sm:bottom-[180px] sm:left-[400px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/sonyliv@2x.png',
                        alt: 'Sony',
                        className: 'w-7 h-7 sm:w-11 sm:h-11 rotate-12',
                        containerClass: 'bottom-[90px] right-[60px] sm:bottom-[250px] sm:right-[70px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/disney-icon@2x.png',
                        alt: 'Disney',
                        className: 'w-14 h-14 sm:w-20 sm:h-20  rounded-lg',
                        containerClass: 'bottom-[130px] right-[200px] sm:bottom-[220px] sm:right-[350px] z-10'
                    },
                    {
                        type: 'icon',
                        source: 'skill-icons:instagram',
                        className: 'w-4 h-4 sm:w-6 sm:h-6',
                        containerClass: 'bottom-[190px] right-[100px] sm:bottom-[280px] sm:right-[250px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/mobile-legends@2x.png',
                        alt: 'MLBB',
                        className: 'w-9 h-9 sm:w-14 sm:h-14 -rotate-6 rounded-xl',
                        containerClass: 'bottom-[250px] right-[250px] sm:bottom-[400px] sm:right-[400px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/pubg@2x.png',
                        alt: 'PUBG',
                        className: 'w-7 h-7 sm:w-14 sm:h-14 rotate-[8deg] rounded-xl',
                        containerClass: 'top-24 right-32  sm:top-[2px] sm:right-[230px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/hotstart@2x.png',
                        alt: 'Hotstar',
                        className: 'w-8 h-8 sm:w-14 sm:h-14 object-contain',
                        containerClass: 'bottom-[100px] left-[5px] sm:bottom-[150px] sm:left-[200px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/ea-fc@2x.png',
                        alt: 'FC',
                        className: 'w-8 h-8 sm:w-16 sm:h-16 rotate-15 rounded-sm sm:rounded-xl bg-black',
                        containerClass: 'bottom-[250px] right-[70px] sm:bottom-[380px] sm:right-[100px]'
                    },
                    {
                        type: 'icon',
                        source: 'skill-icons:gmail-light',
                        className: 'w-5 h-5 sm:w-8 sm:h-8',
                        containerClass: 'bottom-[220px] right-[180px] sm:bottom-[340px] sm:right-[320px] rotate-20'
                    },
                    {
                        type: 'image',
                        source: '/key-section/jiotv@2x.png',
                        alt: 'JioTV',
                        className: 'w-7 h-7 sm:w-12 sm:h-12 object-contain',
                        containerClass: 'bottom-[70px] right-[130px] sm:bottom-[170px] sm:right-[180px]'
                    },
                    {
                        type: 'image',
                        source: '/key-section/free-fire_v2@2x.png',
                        alt: 'Free Fire',
                        className: 'w-24 h-24 sm:w-36 sm:h-36 object-contain',
                        containerClass: 'bottom-[5px] right-[160px] sm:bottom-[15px] sm:right-[270px]'
                    }
                ];

                // Variants for the background rings reveal
                const ringVariants = {
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: (i: number) => ({
                        opacity: 1,
                        scale: 1,
                        transition: {
                            delay: i * 0.1,
                            duration: 1,
                            ease: "easeOut" as const
                        }
                    })
                };




                return (
                    <>
                        <div className="relative z-20 max-w-[320px]">
                            <Heading
                                cardTitle={featureOverrides?.streaming?.title || "Non-stop streaming and Gaming"}
                                description={featureOverrides?.streaming?.description || "Never miss a game or an episode again! Securely access sports, entertainment & apps from around the world - no matter where you are."}
                                descHighlights={[6, 10]}
                                highlightColor="text-[#9F54FF]"
                                descSize='text-xs'
                            />
                        </div>
                        {/* Orbital Background */}
                        <div className="absolute top-0 right-0 w-full h-full pointer-events-none select-none overflow-hidden rounded-sm">
                            <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-[linear-gradient(to_bottom_left,#FFBCE6_0%,#FFBCE6_3%,#FFBCE600_60%)] from-[#ffebf5] to-transparent blur-2xl " />

                            {/* Orbits Container - centered roughly bottom-right but responsive */}
                            <div className="absolute bottom-[-40px] right-[-40px] sm:bottom-[-60px] sm:right-[-60px] w-full h-full">

                                {/* Common Orbit Style */}
                                {/* Orbit 1 */}
                                <div className="absolute bottom-0 right-0 border border-black  rounded-full w-[160px] h-[160px] sm:w-[280px] sm:h-[280px] translate-x-1/2 translate-y-1/2 -rotate-12 ">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full" />
                                </div>

                                {/* Orbit 2 */}
                                <div className="absolute bottom-0 right-0 border border-black  rounded-full w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] translate-x-1/2 translate-y-1/2 rotate-12">
                                    <div className="absolute top-45 left-1 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full" />
                                </div>

                                {/* Orbit 3 */}
                                <div className="absolute bottom-0 right-0 border border-black  rounded-full w-[360px] h-[360px] sm:w-[620px] sm:h-[620px] translate-x-1/2 translate-y-1/2 -rotate-45">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full" />
                                </div>

                                {/* Orbit 4 */}
                                <div className="absolute bottom-0 right-0 border border-black  rounded-full w-[460px] h-[460px] sm:w-[790px] sm:h-[790px] translate-x-1/2 translate-y-1/2 rotate-6">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full" />
                                </div>

                                {/* Orbit 5 */}
                                <div className="absolute bottom-0 right-0 border border-black  rounded-full w-[560px] h-[560px] sm:w-[960px] sm:h-[960px] translate-x-1/2 translate-y-1/2 -rotate-3 ">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full" />
                                </div>

                                <div className="contents">
                                    {orbitIcons.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`absolute ${item.containerClass} transition-shadow hover:drop-shadow-lg`}
                                        >
                                            {item.type === 'icon' ? (
                                                <Icon icon={item.source} className={item.className} />
                                            ) : (
                                                <Image src={item.source} width={100} height={100} alt={item.alt || ""} className={item.className} />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                );
            }
        },
        // 2. Killswitch
        {
            id: 'killswitch',
            colSpan: 'lg:col-span-1',
            bgClass: 'bg-white  sm:mb-0',
            borderClass: 'border border-gray-100',
            renderContent: () => (
                <>
                    <div className="relative z-10">
                        <Heading
                            cardTitle={featureOverrides?.killswitch?.title || "Firewall that can Kill the Killswitch"}
                            description={featureOverrides?.killswitch?.description || "Dodge VPN Firewall blocks all types of leaks, including (but not limited to): traffic leaks, DNS leaks and IPv6 leaks."}
                            descSize='text-xs'
                        />
                    </div>
                    <div className="absolute bottom-0 right-0 w-full translate-y-4">
                        <div className="relative w-full h-full flex items-end justify-center">
                            <Image src="/FIREWALL/FIREWALL.png" alt="Killswitch" width={400} height={280} className="object-contain" />
                        </div>
                    </div>
                </>
            )
        },
        // 3. No Logs
        {
            id: 'nologs',
            colSpan: 'lg:col-span-1',
            bgClass: 'bg-[linear-gradient(to_bottom_left,#FFBCE6_0%,#FFBCE6_3%,#FFBCE600_40%)] bg-[#FAFAFC]  sm:mb-0',
            borderClass: 'border border-gray-100',
            renderContent: () => (
                <div className="flex flex-col h-full justify-between items-center text-center">
                    <div className="w-full text-left">
                        <Heading
                            cardTitle={featureOverrides?.nologs?.title || "No-logs policy"}
                            description={featureOverrides?.nologs?.description || "You have the right to remain private. We don't track, collect or share your private data."}
                            align="left"
                            descSize='text-xs'
                        />
                    </div>
                    <div className="relative w-full flex justify-center">
                        <Image src="/features/no-log-policy.png" alt="No Logs" width={260} height={160} className="object-contain hover:scale-101 rounded-2xl transition-transform" />
                    </div>
                </div>
            )
        },
        // 4. Auto Connect
        {
            id: 'autoconnect',
            colSpan: 'lg:col-span-1',
            bgClass: 'bg-[linear-gradient(to_bottom_left,#FFBCE6_0%,#FFBCE6_3%,#FFBCE600_40%)] bg-[#FAFAFC]',
            borderClass: 'border border-gray-100',
            renderContent: () => {
                return (
                    <div className="flex flex-col h-full">
                        <div className="flex flex-col gap-4 relative">
                            <ServerCarousel servers={autoConnectServer1} className='absolute sm:top-24 top-16 w-fit -right-6' />
                            <ServerCarousel servers={autoConnectServer2} />
                        </div>
                        <div className="mt-auto">
                            <Heading
                                cardTitle={featureOverrides?.autoconnect?.title || "Auto Connect & Easy Switching"}
                                titleBreaks={[2]}
                                descSize='text-xs'
                                description={featureOverrides?.autoconnect?.description || "Access content from anywhere with our vast network of servers around the world."}
                            />
                        </div>
                    </div>
                );
            }
        },
        // 5. Specially Categorized
        {
            id: 'categorized',
            colSpan: 'lg:col-span-1',
            bgClass: 'bg-[linear-gradient(to_top_left,#FFBCE6_0%,#FFBCE6_3%,#FFBCE600_40%)] bg-[#FAFAFC]',
            borderClass: 'border border-gray-100',
            renderContent: () => {
                const serverCategories = [
                    {
                        id: 'fastest',
                        icon: 'carbon:rocket',
                        label: 'Fastest',
                        count: '57',
                        iconColor: 'text-[#00D200]',
                        textColor: 'text-[#00D200]',
                        isActive: false,
                    },
                    {
                        id: 'stream',
                        icon: 'carbon:play-filled',
                        label: 'Streaming',
                        count: '19',
                        iconColor: 'text-[#FF3B3B]',
                        textColor: 'text-[#FF3B3B]',
                        isActive: false,
                        glowColor: 'hover:shadow-[0_0_15px_rgba(255,59,59,0.2)]'
                    },
                    {
                        id: 'gaming',
                        icon: 'carbon:game-console',
                        label: 'Gaming',
                        count: '19',
                        iconColor: 'text-[#BE71FF]',
                        textColor: 'text-[#BE71FF]',
                        isActive: false,
                        glowColor: 'hover:shadow-[0_0_15px_rgba(190,113,255,0.2)]'
                    },
                    {
                        id: 'adblock',
                        icon: 'carbon:no-ticket',
                        label: 'Ad Blocker',
                        count: '08',
                        iconColor: 'text-[#FF9718]',
                        textColor: 'text-[#FF9718]',
                        isActive: false,
                        glowColor: 'hover:shadow-[0_0_15px_rgba(255,151,24,0.2)]'
                    }
                ];

                return (
                    <div className="flex flex-col h-full ">
                        <div>
                            <Heading
                                cardTitle={featureOverrides?.categorized?.title || "Specially Categorized"}
                                titleBreaks={[2]}
                                descSize='text-xs'
                                description={featureOverrides?.categorized?.description || "Access content from anywhere with our vast network of servers around the world."}
                            />
                        </div>
                        <div className=" bg-black opacity-70 backdrop-blur-sm p-4 rounded-2xl text-white shadow-2xl border border-white/5 mt-auto">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">Server List</span>
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,0,0.6)]" />
                            </div>
                            <div className="bg-linear-to-r from-black/10 via-black/20 to-black/10 rounded-lg p-2.5 mb-2 flex items-center gap-2 border border-white/10 transition-all hover:border-white/20">
                                <Icon icon="carbon:search" className="text-white w-4 h-4" />
                                <span className="text-xs text-white">Search servers...</span>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {serverCategories.map((category) => (
                                    <div
                                        key={category.id}
                                        className={`
                                            ${category.isActive ? category.glowColor : `opacity-100 ${category.glowColor}`}
                                            p-2 rounded-xl flex flex-col items-center justify-center gap-1.5
                                            cursor-pointer border bg-white/30 border-white/10
                                            transition-all duration-300 ease-out
                                            hover:opacity-100 hover:scale-105 hover:border-white/20
                                            ${category.isActive ? 'ring-2 ring-[#00D200]/30' : ''}
                                            group
                                        `}
                                    >
                                        <Icon
                                            icon={category.icon}
                                            className={`${category.iconColor} w-5 h-5 transition-transform group-hover:scale-110`}
                                        />
                                        <span className={`text-[8px] text-white sm:text-[10px] ${category.textColor} font-medium transition-all`}>
                                            {category.label}
                                        </span>
                                        <span className="text-[9px] text-white">
                                            {category.count}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            }
        },
        // 6. Military-Grade Encryption (Refined visual)
        {
            id: 'encryption',
            colSpan: 'lg:col-span-1',
            bgClass: 'bg-[#FFF5FA]',
            borderClass: 'border border-gray-50',
            renderContent: () => (
                <div className="relative h-full flex flex-col justify-end overflow-hidden">
                    {/* Updated soft gradient */}
                    <div className="absolute inset-0   opacity-100" />

                    {/* Visual: Lock in circles - more subtle/safe colors */}
                    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 scale-110 sm:scale-125">
                        {/* Soft Pink Concentric Rings */}
                        {/* Outer Ring */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] border-30 shadow-xs border-[#FFBCE6]/20 rounded-full" />
                        {/* Middle Ring */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border-30 shadow-sm border-[#FFBCE6]/30 rounded-full" />
                        {/* Inner Ring */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] border-40 shadow-sm border-[#FFBCE6]/30 rounded-full" />

                        {/* Lock Icon - White container with shadow, Purple icon */}
                        <div className="relative  rounded-[2.5rem] shadow-xs flex items-center justify-center z-10">
                            <Icon icon="mingcute:safe-lock-line" className="text-[#8000ED] font-thin w-12 h-12 sm:w-14 sm:h-14 text-xs" fontSize={20} />
                        </div>
                    </div>

                    <div className="relative z-10 mt-auto">
                        <Heading
                            cardTitle={featureOverrides?.encryption?.title || "Military-Grade Encryption"}
                            description={featureOverrides?.encryption?.description || "Your privacy, our priority protected by the strongest encryption available."}
                            descSize='text-xs'
                            descHighlights={[8]}
                            descBreaks={[6]}
                        />
                    </div>
                </div>
            )
        },
        // 7. Countries (Global Flags)
        {
            id: 'countries',
            colSpan: 'lg:col-span-2',
            bgClass: 'bg-white',
            borderClass: 'border border-gray-100',
            renderContent: () => {
                return (
                    <div className="relative h-full flex flex-col  justify-end overflow-hidden">
                        {/* Flags grid/cloud - Full width, mapped from data */}
                        <div className="absolute  right-0 w-full h-full z-0 p-1 sm:p-4 pointer-events-none">
                            <div className="grid grid-cols-2 sm:grid-cols-4 content-start justify-end gap-2 sm:gap-4 h-full ">
                                {countriesList.map((country) => (
                                    <div
                                        key={country.code}
                                        className={` bg-[#666] text-white px-2 sm:px-3 py-2 sm:py-4 rounded-lg flex items-center gap-2 sm:gap-3 shadow-sm text-xs sm:text-sm ${country.highlight ? 'shadow-xl scale-110' : 'border border-gray-100/50'}`}
                                    >
                                        <Icon icon={`circle-flags:${country.code}`} width="20" className='shrink-0' />
                                        <span className="whitespace-nowrap text-xs sm:text-base">{country.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Text Area */}
                        <div className='relative
    bg-[linear-gradient(to_top_right,#ffffff_0%,#ffffff_20%,#ffffff00_55%),linear-gradient(to_top_left,#ffffff_10%,#ffffff_0%,#ffffff00_30%)]
    h-full
    flex
    items-end'>
                            <Heading
                                cardTitle={featureOverrides?.countries?.title || "Present over 64+ Countries"}
                                descSize="text-xs"
                                description={featureOverrides?.countries?.description || "Your privacy, our priority protected by the strongest encryption available."}
                                descBreaks={[6]}
                                descHighlights={[3]}
                            />
                        </div>
                    </div>
                );
            }
        }
    ];

    if (showAutokillswitch) {
        features.push({
            id: 'autokillswitch',
            colSpan: 'lg:col-span-2',
            bgClass: 'bg-white',
            borderClass: 'border border-gray-100',
            renderContent: () => (
                <div className="flex flex-col h-full items-start justify-between">
                    <div className="relative z-10 w-full mb-4">
                        <Heading
                            cardTitle={featureOverrides?.autokillswitch?.title || "Automatic Kill Switch"}
                            description={featureOverrides?.autokillswitch?.description || "Should your VPN connection drop off unexpectedly, the kill switch will immediately terminate internet access (to avoid revealing your real IP address)."}
                            descSize='text-xs'
                            align="left"
                        />
                    </div>
                    <div className="flex-1 flex items-center justify-center w-full mt-auto">
                        <Image src="/features/kill-switch.png" alt="Auto Killswitch" width={180} height={180} className="object-contain" />
                    </div>
                </div>
            )
        });
    }

    // Higher-level variants for the grid to handle staggering
    // Filter features based on the `except` prop
    const visibleFeatures = features.filter(feature => !except.includes(feature.id));

    return (
        <section className=" overflow-hidden">
            <div className="mx-auto max-w-350 px-4 2xl:px-0">
                {/* Section Header */}
                <div className="sm:mb-12 mb-3 text-left flex sm:flex-row flex-col items-start sm:items-center justify-between">
                    <Heading
                        sectionTitle={title || "Our Features"}
                        titleHighlights={[1]}
                        description={description || "One account gives complete protection and unlimited privacy across all your devices.\n"}
                        align="left"
                    />
                    <div className="mt-4">
                        {buttonVarient === "primary" ? (
                            <Button
                                size="lg"
                                className="w-full"
                                variant='primary'
                                href="/features"
                            >
                                View All
                            </Button>
                        ) : <Button
                            size="lg"
                            className="w-full"
                            variant='outline'
                        >
                            Stay Safe with Dodge VPN
                        </Button>}


                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
                    {visibleFeatures.map((feature) => (
                        <div
                            key={feature.id}
                            className={`${feature.colSpan} rounded-xl  p-4 sm:p-6 ${feature.bgClass} ${feature.borderClass || ''} relative overflow-hidden h-[380px] sm:h-[450px] flex flex-col`}
                        >
                            {feature.renderContent()}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
