"use client"
import Image from "next/image";
import Button from "../global/Button";

export default function BottomCTA({ title, description }: { title?: string, description?: string }) {
  return (
    <section
      className="relative mx-auto w-full max-w-[1440px] h-[497px] overflow-hidden sm:rounded-[14px] bg-black font-sans"
    >
      {/* ===== BANNER BACKGROUND ===== */}
      <div className="absolute inset-0 z-0 opacity-90">
        <Image
          src="/global/rainbowshape.png"
          alt="VPN Banner"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* ===== CONTENT ===== */}
      <div
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6"
      >
        {title ? (
          <h2 className="xl:text-[64px] lg:text-[48px] md:text-[40px] text-4xl leading-[1.05] font-bold text-white tracking-tight font-poppins">
            {title}
          </h2>
        ) : (
          <h2 className="xl:text-[64px] lg:text-[48px] md:text-[40px] text-4xl leading-[1.05] font-bold text-white tracking-tight font-poppins">
            Begin <span className="text-[#DBB0FF]">organizing</span>
            <br />
            your day, your way
          </h2>
        )}

        {description ? (
          <p className="sm:mt-8 mt-6 max-w-350 text-white/80 sm:text-base sm:leading-[1.4] font-normal">
            {description}
          </p>
        ) : (
          <p className="sm:mt-8 mt-6 max-w-350 text-white/80 sm:text-base sm:leading-[1.4] font-normal">
            One account protects all your devices — unlimited{" "}
            <span className="text-[#DBB0FF]">privacy</span>, anywhere you go.
            <br />
            <span className="text-[#DBB0FF]">privacy</span>, anywhere you go. One
            account protects
          </p>
        )}
        <Button href="/pricing" size="lg" variant="primary" withArrow icon="topright" className="mt-10 rounded-2xl">
          Try for Free
        </Button>
      </div>
    </section>
  );
}
