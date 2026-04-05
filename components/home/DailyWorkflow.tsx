import Image from "next/image";

export default function DailyWorkflow() {
  return (
    <section className="mx-auto max-w-[1240px] px-1 sm:px-6 lg:px-8 py-10 bg-white">
      <div className="max-w-7xl">

        {/* -------- TOP HEADER -------- */}
        <h2 className="text-center text-4xl font-semibold mb-2">
          What <span className="text-purple-500">Client</span> Says
        </h2>
        <p className="text-center text-gray-500 mb-12">
          One account protects all your devices — unlimited <span className="text-purple-500">privacy</span>, anywhere you go.
        </p>

        {/* -------- MAIN GRID -------- */}
        <div className="grid lg:grid-cols-2 gap-10   items-center">

          {/* ---------- LEFT CARD ---------- */}
          <div className="w-full min-h-[350px] bg-[#FAFAFC]   rounded-2xl p-6 md:p-8 shadow-sm">

            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl flex items-center">
                  <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.8353 0.296161C10.9633 -0.0987846 11.6022 -0.0987848 11.7302 0.296161C12.35 2.20911 13.5952 5.46339 15.3486 7.21685C17.1021 8.97031 20.3564 10.2155 22.2693 10.8353C22.6643 10.9633 22.6643 11.6022 22.2693 11.7301C20.3564 12.35 17.1021 13.5951 15.3486 15.3486C13.5952 17.102 12.35 20.3563 11.7302 22.2693C11.6022 22.6642 10.9633 22.6642 10.8353 22.2693C10.2155 20.3563 8.97036 17.102 7.2169 15.3486C5.46343 13.5951 2.20916 12.35 0.296207 11.7301C-0.0987388 11.6022 -0.098739 10.9633 0.296207 10.8353C2.20916 10.2155 5.46343 8.97032 7.2169 7.21685C8.97036 5.46339 10.2155 2.20911 10.8353 0.296161Z" fill="url(#paint0_radial_1_10319)" />
                    <defs>
                      <radialGradient id="paint0_radial_1_10319" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(11.2828 11.2827) rotate(90) scale(12.5)">
                        <stop stopColor="#C47FFF" />
                        <stop offset="1" stopColor="#8000ED" />
                      </radialGradient>
                    </defs>
                  </svg>
                </span>
                <p className=" text-lg md:text-[24px] font-medium leading-tight">
                  Amazing VPN I’ve ever used
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <p className="font-semibold text-xl">4.3/5</p>
                <span className="">
                  <svg width="30" height="28" viewBox="0 0 36 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.6995 0.604422C17.0465 -0.201541 18.1893 -0.201541 18.5364 0.604422L22.7907 10.4834C22.9355 10.8195 23.2523 11.0498 23.6168 11.0836L34.3269 12.0769C35.2006 12.1579 35.5538 13.2447 34.8945 13.8239L26.8137 20.9227C26.5387 21.1643 26.4177 21.5368 26.4982 21.8939L28.8631 32.3867C29.056 33.2428 28.1315 33.9145 27.377 33.4664L18.1285 27.9748C17.8138 27.788 17.4221 27.788 17.1074 27.9748L7.85885 33.4664C7.10432 33.9145 6.17983 33.2428 6.37276 32.3867L8.73765 21.8939C8.81812 21.5368 8.69709 21.1643 8.4221 20.9227L0.341331 13.8239C-0.317931 13.2447 0.0351954 12.1579 0.908967 12.0769L11.6191 11.0836C11.9835 11.0498 12.3004 10.8195 12.4452 10.4834L16.6995 0.604422Z" fill="#00A20B" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Quote */}
            <p className="max-w-[641px] font-regular leading-relaxed mb-6 text-sm md:text-[16px]">
              “Nicolas incredible to One account protects all your devices —
              unlimited privacy, anywhere you go. One account protects all your
              devices unlimited work. Anywhere you go. One account protects all
              your devices unlimited work. anywhere you go. One account protects!”
            </p>

            {/* Footer */}
            <div className="flex items-center border-t pt-6">

              {/* Left Section */}
              <div className="flex items-center gap-6">

                <div className="mt-5">
                  <p className="font-semibold text-[16px]">Courtney Henry D.</p>
                  <p className="text-[12px] font-regular">
                    Senior Analyst, Security, Delloitte
                  </p>
                </div>

                <div className="w-px h-10 bg-gray-300" />

                <p className="text-[12px] mt-10  ">
                  12 th September, 2026
                </p>
              </div>

              {/* Pagination Line */}
              <div className="  flex items-center gap-3  mt-15 ml-15  ">
                <div className="w-8 h-[3px] bg-black rounded-full" />
                <div className="w-4 h-[2px] bg-gray-300 rounded-full" />
                <div className="w-4 h-[2px] bg-gray-300 rounded-full" />
                <div className="w-4 h-[2px] bg-gray-300 rounded-full" />
              </div>

            </div>
          </div>

          {/* ---------- RIGHT VIDEO CARD ---------- */}
          <div className="w-full aspect-[411/350] relative rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/client/Client1.png"
              width={800}
              height={600}
              alt="Client"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[20%] aspect-square bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center">
                <div className="w-[60%] aspect-square rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[1.5vw] md:border-t-[12px] border-b-[1.5vw] md:border-b-[12px] border-l-[2.5vw] md:border-l-[20px] border-transparent border-l-white ml-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- STATS SECTION ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center mt-20">

          <div>
            <p className="text-4xl md:text-[64px] font-bold">99.9%</p>
            <p className="text-base md:text-[20px] font-light mt-2">
              Protect your data, hide your identity
            </p>
          </div>

          <div>
            <p className="text-4xl md:text-[64px] font-bold">24+</p>
            <p className="text-base md:text-[20px] font-light mt-2">
              Protect your data, hide your identity
            </p>
          </div>

          <div>
            <p className="text-4xl md:text-[64px] font-bold">152+</p>
            <p className="text-base md:text-[20px] font-light mt-2">
              Protect your data, hide your identity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
