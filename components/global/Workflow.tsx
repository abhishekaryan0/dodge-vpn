"use client"
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';

const Workflow = ({ sectionTitle, description, titleHighlights, titleBreaks, workflowBackground = "default" }: { sectionTitle?: string, description?: string, titleHighlights?: number[], descriptionHighlights?: number[], titleBreaks?: number[], highlightColor?: string, workflowBackground?: "default" | "home" }) => {
    const workflowIcons = [
        { src: '/workflow/pubg@2x.png', top: '20%', left: '-10%', size: 65, rotate: 5 },
        { src: '/workflow/pokemon.png', top: '1%', left: '25%', size: 40, rotate: 10 },
        { src: '/workflow/mobile-legends.png', top: '1%', left: '50%', size: 56, rotate: -5 },
        { src: '/workflow/pubg@2x.png', top: '10%', left: '70%', size: 44, rotate: 12 },
        { src: '/workflow/Instagram.png', top: '40%', left: '60%', size: 28, rotate: -10 },
        { src: '/workflow/ea-fc@2x.png', top: '18%', left: '80%', size: 60, rotate: 15 },
        { src: '/workflow/disney.png', top: '35%', left: '30%', size: 80, rotate: 5 },
        { src: '/workflow/netflix@2x.png', top: '80%', left: '30%', size: 48, rotate: -12 },
        { src: '/workflow/Gmail.png', top: '30%', left: '50%', size: 24, rotate: 0 },
        { src: '/workflow/free-fire.png', top: '75%', left: '45%', size: 100, rotate: 10 },
        { src: '/workflow/sonyliv@2x.png', top: '55%', left: '20%', size: 32, rotate: 8 },
        { src: '/workflow/hotstar.png', top: '40%', left: '5%', size: 36, rotate: -15 },
        { src: '/workflow/Everlook.png', top: '70%', left: '10%', size: 40, rotate: -5 },
        { src: '/workflow/Airbrush.png', top: '15%', left: '10%', size: 32, rotate: 12 },
        { src: '/workflow/jiotv@2x.png', top: '55%', left: '65%', size: 44, rotate: 0 },
    ];

    return (
        <section className="">
            <div className="relative overflow-hidden sm:min-h-[550px] xl:min-h-[550px] min-h-[500px] flex items-center ">
                {/* Figma Background SVG */}
                {workflowBackground === "home" ? (
                    <Image
                        src="/banner/workflowbg.png"
                        alt="Workflow Background"
                        className="absolute inset-0 w-full h-full -z-10"
                        fill
                    />
                ) : (
                    <svg
                        className="absolute inset-0 w-full h-full -z-10"
                        viewBox="0 0 1440 500"
                        preserveAspectRatio="none"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g filter="url(#filter0_n_408_4349)">
                            <rect width="1440" height="500" rx="50" fill="#FFB218" fillOpacity="0.06" />
                        </g>
                        <defs>
                            <filter
                                id="filter0_n_408_4349"
                                x="0"
                                y="0"
                                width="1440"
                                height="500"
                                filterUnits="userSpaceOnUse"
                                colorInterpolationFilters="sRGB"
                            >
                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                <feTurbulence
                                    type="fractalNoise"
                                    baseFrequency="0.0666667 0.0666667"
                                    stitchTiles="stitch"
                                    numOctaves="3"
                                    result="noise"
                                    seed="3926"
                                />
                                <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
                                <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                                    <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" />
                                </feComponentTransfer>
                                <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
                                <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
                                <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
                                <feMerge>
                                    <feMergeNode in="shape" />
                                    <feMergeNode in="color1" />
                                </feMerge>
                            </filter>
                        </defs>
                    </svg>
                )}

                {/* Wavy Lines Background (Decorative) */}
                <div
                    className="absolute inset-0 pointer-events-none"
                >
                    <svg
                        className="absolute inset-0 z-0 h-full sm:w-full sm:h-full"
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
                        <div>
                            <Heading
                                sectionTitle={`${sectionTitle ? sectionTitle : "Make it a part of your daily workflow"} `}
                                titleHighlights={titleHighlights ? titleHighlights : [7]}
                                titleBreaks={titleBreaks ? titleBreaks : [4]}
                                highlightColor="text-[#8000ED]"
                                description={`${description ? description : "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited."}`}
                                descHighlights={[8]}
                                descBreaks={[6, 12, 17]}
                                className="mb-8"
                            />
                            <Button variant="none" size="lg" className="bg-[#1A1A1A] hover:bg-black text-white  rounded-md" href='/vpn-for-streaming'>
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
                                        transform: `rotate(${icon.rotate}deg)`,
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
                        <div
                            className="relative h-[250px] w-full md:hidden mt-8"
                        >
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
                                        transform: `rotate(${icon.rotate}deg)`,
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
    );
};

export default Workflow;
