"use client"
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import HeroGraphicsSection from "./HeroGraphicsSection";
const ACTION_BUTTONS = [
  {
    label: "Learn More",
    href: "/features",
    icon: "mdi:arrow-right",
    buttonClass:
      "inline-flex cursor-pointer items-center justify-between gap-6 sm:gap-12 rounded-full bg-[#8000ED] sm:pr-2 sm:pl-6 pr-1 pl-4 sm:py-[5px] py-[3px] text-white text-xs sm:text-[16px] font-normal",
    iconWrapperClass:
      "flex items-center justify-center rounded-full bg-white sm:p-[9px] p-[8px] text-purple-600",
  },
  {
    label: "Download App",
    icon: "icons8:download",
    href: "/download",
    buttonClass:
      "inline-flex cursor-pointer items-center justify-between gap-6 sm:gap-10 rounded-full border border-[rgba(170,71,255,0.46)] bg-white/25 sm:pr-2 sm:pl-6 pr-1 pl-4 sm:py-[5px] py-[3px]  text-black text-xs sm:text-[16px] font-normal",
    iconWrapperClass:
      "flex items-center justify-center rounded-full bg-[#AA47FF]/20 sm:p-[9px] p-[8px] text-[#8000ED]",
  },
];


export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative mb-36 sm:mb-45 overflow-x-clip overflow-y-visible bg-white pt-4 sm:pt-8 pb-8">
      <div className="mx-auto max-w-6xl px-4 2xl:px-0">
        {/* hero */}
        <div
          className="md:left-[267px] md:top-[145px] gap-[20px] md-w-[899px] mx-auto flex flex-col items-center justify-center text-center w-full overflow-x-hidden"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 rounded-full py-1 border border-[#8000ED] bg-[#F1E1FF] px-2">
            <div className="flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#8000ED]">

              <Icon icon="stash:shield-duotone" color="white" width={14} height={14} className="h-3 w-3 sm:h-4 sm:w-4" />
            </div>

            <span className="font-poppins font-normal text-[10px]  sm:text-xs leading-[14px] text-[#8000ED] whitespace-nowrap">
              Secure your connection
            </span>
          </div>

          {/* Avatars + text */}
          <div className="flex items-center justify-center flex-wrap">
            <h2
              className="
              font-poppins font-semibold
              text-base
              sm:text-5xl
              lg:text-[64px]
              lg:leading-[75px]
              tracking-[-0.04em]
              text-black
            "
            >
              Secure, High-Speed & Private Internet Access
            </h2>

            <div className="flex items-center -space-x-4 sm:ml-4 ml-2">
              <Image
                src="/hero/firstw.png"
                alt="User avatar"
                width={72}
                height={72}
                className="rounded-full h-8 w-8 md:h-16 md:w-16 border-2 sm:border-4 border-white"
              />

              <Image
                src="/hero/first2.png"
                alt="User avatar"
                width={72}
                height={72}
                className="rounded-full h-8 w-8 md:h-16 md:w-16 border-2 sm:border-4 border-white"
              />

              <Image
                src="/hero/first3.png"
                alt="User avatar"
                width={72}
                height={72}
                className="rounded-full h-8 w-8 md:h-16 md:w-16 border-2 sm:border-4 border-white"
              />

              <h2
                className="
                font-poppins font-semibold
                text-base
                sm:text-5xl
                lg:text-[64px]
                lg:leading-[75px]
                tracking-[-0.04em]
                text-black
                ml-4
              "
              >
                — Anytime, Anywhere
              </h2>
            </div>
          </div>

          {/* Paragraph */}
          <p className="text-sm sm:text-base py-2 text-gray-700 max-w-2xl tracking-normal ">
            Protect your data, stay anonymous, and enjoy unlimited internet access with our next-generation VPN.

          </p>

          {/* Buttons */}
          <div className="flex items-center justify-between gap-2 sm:gap-6 z-10">
            {ACTION_BUTTONS.map(({ label, icon, buttonClass, iconWrapperClass, href }) => (
              <button key={label} type="button" className={buttonClass} onClick={() => router.push(href)}>
                <span className="font-poppins">{label}</span>

                <span className={iconWrapperClass}>
                  <Icon icon={icon} />
                </span>
              </button>
            ))}
          </div>

        </div>

        {/* GRAPHIC SECTION */}
        <HeroGraphicsSection />
      </div>
    </section>
  );
}
