"use client"
import Image from "next/image";
import Button from "../global/Button"
import Heading from "../global/Heading"
import { workflowIcons } from "@/const/const";

export const VPNUseCasesHero = () => {

    return (
        <section className="relative overflow-hidden pt-16 -mt-24 sm:pt-32 xl:pt-20 min-h-[500px] lg:min-h-[750px]">
            {/* Background Shape */}
            <div className="absolute  w-full h-full -z-20 pointer-events-none opacity-50">
                <Image
                    src="/download/download_hero_horizontal_shape.png"
                    alt="Background Shape"
                    fill
                    className="object-contain opacity-50"
                    priority
                />
            </div>
            <div className=" relative overflow-hidden min-h-[500px] lg:min-h-[750px] flex items-center pt-20 -mt-16 sm:pt-32 xl:pt-20">
                {/* Figma Background SVG */}
                <svg
                    className="absolute inset-0 w-full h-full -z-10"
                    viewBox="0 0 1440 673"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <g filter="url(#filter0_n_1122_189461)">
                        <rect width="1440" height="673" fill="url(#paint0_radial_1122_189461)" fillOpacity="0.1" />
                    </g>
                    <defs>
                        <filter id="filter0_n_1122_189461" x="0" y="0" width="1440" height="673" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feTurbulence type="fractalNoise" baseFrequency="0.066666670143604279 0.066666670143604279" stitchTiles="stitch" numOctaves="3" result="noise" seed="3926" />
                            <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
                            <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                                <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
                            </feComponentTransfer>
                            <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
                            <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
                            <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
                            <feMerge result="effect1_noise_1122_189461">
                                <feMergeNode in="shape" />
                                <feMergeNode in="color1" />
                            </feMerge>
                        </filter>
                        <radialGradient id="paint0_radial_1122_189461" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 336.5) rotate(90) scale(405 866.568)">
                            <stop stopColor="#8000ED" />
                            <stop offset="0.75209" stopColor="white" />
                            <stop offset="1" stopColor="#FF9718" />
                        </radialGradient>
                    </defs>
                </svg>

                {/* Wavy Lines Background (Decorative) */}
                <div className="absolute inset-0 pointer-events-none opacity-30">

                    <svg
                        className="absolute inset-0 -z-0 h-full sm:w-full sm:h-full"
                        viewBox="0 0 1468 420"
                        preserveAspectRatio="none"
                        fill="none"
                    >
                        <path d="M0 260C120 340 660 480 784 210C960 0 1240 20 1468 140" stroke="#8000ED" strokeOpacity="0.3" />
                        <path d="M0 220C140 320 620 460 784 210C950 20 1230 50 1468 160" stroke="#8000ED" strokeOpacity="0.3" />
                        <path d="M0 180C180 300 560 440 784 210C948 40 1220 80 1468 180" stroke="#8000ED" strokeOpacity="0.3" />
                        <path d="M0 140C220 280 500 420 784 210C938 60 1210 110 1468 200" stroke="#8000ED" strokeOpacity="0.3" />
                        <path d="M0 100C280 260 460 400 784 210C928 80 1200 130 1468 220" stroke="#8000ED" strokeOpacity="0.3" />
                    </svg>


                </div>

                <div className="max-w-350 w-full mx-auto px-4 2xl:px-0 sm:py-2 py-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-1 items-center justify-start  w-full ">
                        {/* Left Side Content */}
                        <div
                            className=""
                        >
                            <Heading
                                pageTitle="Make it a part of your daily workflow"
                                titleHighlights={[7]}
                                titleBreaks={[4]}
                                highlightColor="text-[#8000ED]"
                                description="One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited."
                                descHighlights={[8]}
                                descBreaks={[6, 12, 17]}
                                className="mb-8"
                            />
                            <Button variant="none" size="lg" className="bg-[#1A1A1A] hover:bg-black text-white  rounded-md" href='/download'>
                                Start Enjoying Now
                            </Button>
                        </div>

                        {/* Right Side - Floating Icons */}
                        <div className="relative h-[300px] sm:h-[400px] hidden md:block ">
                            {workflowIcons.map((icon, index) => (
                                <div
                                    key={index}
                                    className="absolute transition-transform duration-500 hover:scale-110"
                                    style={{
                                        top: icon.top,
                                        left: icon.left,
                                        width: icon.size,
                                        height: icon.size,
                                        transform: `rotate(${icon.rotate}deg)`
                                    }}
                                >
                                    <Image
                                        src={icon.src}
                                        alt="Workflow icon"
                                        width={icon.size}
                                        height={icon.size}
                                        className="rounded-xl object-contain"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Mobile view for icons */}
                        <div className="relative h-[250px] w-full md:hidden mt-8">
                            {[
                                { src: '/workflow/pubg@2x.png', top: '10%', left: '5%', size: 45, rotate: 5 },
                                { src: '/workflow/disney.png', top: '5%', left: '35%', size: 55, rotate: 10 },
                                { src: '/workflow/mobile-legends.png', top: '15%', left: '70%', size: 45, rotate: -5 },
                                { src: '/workflow/Instagram.png', top: '45%', left: '80%', size: 24, rotate: -10 },
                                { src: '/workflow/netflix@2x.png', top: '60%', left: '45%', size: 35, rotate: -12 },
                                { src: '/workflow/free-fire.png', top: '40%', left: '10%', size: 60, rotate: 10 },
                                { src: '/workflow/hotstar.png', top: '80%', left: '15%', size: 30, rotate: -15 },
                                { src: '/workflow/ea-fc@2x.png', top: '75%', left: '75%', size: 45, rotate: 15 },
                            ].map((icon, index) => (
                                <div
                                    key={index}
                                    className="absolute transition-transform duration-500"
                                    style={{
                                        top: icon.top,
                                        left: icon.left,
                                        width: icon.size,
                                        height: icon.size,
                                        transform: `rotate(${icon.rotate}deg)`
                                    }}
                                >
                                    <Image
                                        src={icon.src}
                                        alt="Workflow icon"
                                        width={icon.size}
                                        height={icon.size}
                                        className="rounded-lg object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
