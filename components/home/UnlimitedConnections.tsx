"use client"
import React from "react";
import Image from "next/image";
import Heading from "@/components/global/Heading";

type PlatformItem = {
  name: string;
  icon: string;
  textTop?: boolean;
  textBottom?: boolean;
};

export const UnlimitedConnections = ({ title, description }: { title?: string, description?: string }) => {
  const platforms: PlatformItem[] = [
    // WINDOWS
    {
      name: "Windows",
      icon: "/Logo/windows-light.png"
    },
    // APPLE  
    {
      name: "Apple",
      icon: "/Logo/apple-light.png"
    },
    // ANDROID — TEXT ABOVE
    {
      name: "Android",
      icon: "/Logo/android-light.png"
    },
    // macOS — TEXT BELOW
    {
      name: "macOS",
      icon: "/Logo/macos.png",
      textBottom: true,
    }
  ];

  return (
    <section className="relative w-full  mx-auto  overflow-hidden min-h-[400px] md:min-h-[478px]">
      {/* Banner Image Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/banner/unlimitedconnectionbanner.png"
          alt="Unlimited Connections Banner"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center py-12 md:py-20 px-4">
        <div>
          <Heading
            sectionTitle={title || "Unlimited Connections Across All Your Devices"}
            titleHighlights={[0]}
            titleColor="text-white"
            titleBreaks={[1]}
            highlightColor="text-[#E0BCFF]"
            align="center"
            description={description || "Windscribe offers apps and browser extensions across all platforms and devices."}
            descColor="text-white/80"
            descSize="text-xs md:text-[20px]"
            className="mb-8 md:mb-10"
          />
        </div>

        {/* Platform Icons */}
        <div
          className="flex flex-wrap justify-center gap-4 md:gap-16 mt-8 md:mt-12"
        >
          {platforms.map((d, i) => (
            <div key={i} className="text-center">
              <div className="w-[18vw] h-[18vw] max-w-[120px] max-h-[120px] rounded-full
                bg-white/0 border border-white/25 backdrop-blur-lg
                shadow-[0_0_60px_rgba(255,255,255,0.15)]
                 flex flex-col items-center justify-center p-4">

                {d.textTop && (
                  <p className="text-white text-[2.5vw] md:text-[18px] font-medium mb-1 md:mb-2">
                    {d.name}
                  </p>
                )}

                <div className="relative w-full h-full flex items-center justify-center rounded-full">
                  <Image
                    src={d.icon}
                    alt={d.name}
                    width={150}
                    height={150}
                    className="object-contain w-auto h-auto max-w-full "
                  />
                </div>

                {d.textBottom && (
                  <p className="text-white text-[2.5vw] md:text-[18px] font-medium mt-1 md:mt-2">
                    {d.name}
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
