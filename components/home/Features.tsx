import Image from "next/image";

export default function Features() {
  return (
    <section className=" py-20">
      <div className="mx-auto md:max-w-[1240px] px-6">
        {/* ================= HEADER ================= */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold text-black">
              Key <span className="text-purple-600">Features</span> Section
            </h2>
            <p className="mt-2 max-w-2xl text-gray-500">
              One account protects all your devices — unlimited{" "}
              <span className="text-purple-600">privacy</span>, anywhere you go.
            </p>
          </div>

          <button className="md:w-[244px] md:h-[60px] rounded-[6px] bg-[#8000ED] text-[32px] text-white shadow-md tracking-[-0.04em] leading-normal  ">
            View All
          </button>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* ================= CARD 1 (BIG) ================= */}
          <div className=" h-[350px] lg:col-span-2 relative overflow-hidden rounded-[12px]  p-8 shadow-sm">
            <h3 className="text-[24px] md:w-[257px] h-[72px] font-semibold text-black">
              Non-stop streaming
              <br />
              and Gaming
            </h3>

            <p className="mt-3 md:w-[281px]  text-black/50 text-[12px]">
              Never miss a game or an{" "}
              <span className="text-purple-600">episode</span> again! Securely
              access <span className="text-purple-600">sports</span>,
              entertainment and apps from around the world – no matter where you
              are.
            </p>

            {/* VISUAL */}
            <div className="relative mt-10 ">
              {/* 1st circle */}
              <div className="absolute   left-[415px] top-[-190px]  h-[477px] w-[477px] rounded-full border border-black">
                <span className="absolute left-[50px] top-[87px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
              </div>
              {/* 2nd circle */}
              <div className="absolute left-[480px] top-[-130px] h-[405px] w-[405px] rounded-full border border-black">
                <span className="absolute left-[80px] top-[37px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
              </div>
              {/* 3rd circle */}
              <div className="absolute left-[530px] top-[-70px] h-[345px] w-[345px] rounded-full border border-black">
                <span className="absolute left-[0px] top-[150px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
              </div>
              {/* 4th circle */}
              <div className="absolute left-[580px] top-[-10px] h-[304px] w-[304px] rounded-full border border-black">
                <span className="absolute left-[70px] top-[20px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
              </div>
              {/* 5th circle */}
              <div className="absolute left-[650px] top-[40px] w-[235px] h-[235px]  rounded-full border border-black">
                <span className="absolute left-1/2 top-[-6px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
              </div>

              {/* colors */}
              {/* colors (radial only) */}
              <div
                className="
                  absolute
                  top-[-48px]
                  left-[550px]
                  h-[235px]
                  w-[235px]
                  blur-[10px]
                  rounded-full
                 rotate-[180deg]
                  
                "
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,188,230,0.52) 0%, rgba(255,188,230,0) 100%)",
                }}
              />

              <img
                src="/key-section/ea-fc@2x.png"
                width={62}
                height={62}
                className="absolute right-[50px] top-[-190px] h-20 w-20 rounded-xl  "
                alt="EA FC"
              />

              <img
                src="/key-section/Instagram.png"
                className="absolute right-[180px] bottom-[20] h-10 w-10"
                alt="Instagram"
              />

              <img
                src="/key-section/sonyliv@2x.png"
                className="absolute right-[-10px] bottom-[30] h-10 w-10"
                alt="Sony Live"
              />

              <img
                src="/key-section/netflix@2x.png"
                className="absolute bottom-[-126] right-[370px] h-14 w-14 rotate-[-1deg] "
                alt="Netflix"
              />

              <img
                src="/key-section/disney-icon@2x.png"
                className="absolute right-[250px] top-[-80] h-20 w-20"
                alt="Disney"
              />

              <img
                src="/key-section/free-fire_v2@2x.png"
                className="absolute right-[150px] top-[20px] h-42 w-32   object-contain"
                alt="Free Fire"
              />

              <img
                src="/key-section/Gmail.png"
                className="absolute right-[255px] bottom-[110] h-8 w-8"
                alt="Gmail"
              />

              <img
                src="/key-section/hotstart@2x.png"
                className="absolute left-[110px] bottom-[-10] h-14 w-14"
                alt="Hotstar"
              />

              <img
                src="\key-section\jiotv@2x.png"
                className="absolute right-[100px]  h-14 w-14"
                alt="JioTV"
              />

              <img
                src="/key-section/mobile-legends@2x.png"
                className="absolute right-[320px] bottom-[140px] h-24 w-24"
                alt="Mobile Legends"
              />

              <img
                src="/key-section/pubg@2x.png"
                className="absolute right-[140px] bottom-[158px] h-14 w-14"
                alt="PUBG"
              />

              <img
                src="/key-section/sonyliv@2x.png"
                className="absolute right-[380px] rotate-[25deg] bottom-[-20] h-10 w-10"
                alt="SonyLiv"
              />
            </div>
          </div>

          {/* ================= CARD 2 ================= */}
          <div className="h-[350px] relative overflow-hidden rounded-[12px] bg-white p-7 shadow-sm w-full">
            <h3 className="text-[24px] w-[250px] h-[72px] font-semibold leading-tight text-black">
              Firewall that can
              <br />
              Killed the Killswitch
            </h3>

            <p className="mt-5 w-[281px] h-[54px] text-[12px] leading-relaxed text-gray-500">
              Dodge VPN Firewall blocks all types of leaks, including (but not
              limited to):{" "}
              <span className="font-medium text-purple-600">traffic leaks</span>
              , DNS leaks and IPv6 leaks.
            </p>

            {/* IMAGE AREA */}
            <div className="pointer-events-none absolute bottom-[-20px] right-[-20px]">
              {/* Bigger + more visible gradient */}
              <div className="h-[188px] w-[312px] rounded-full" />

              {/* Image raised & scaled */}
              <div className="absolute bottom-8 right-4  ">
                <Image
                  src="/FIREWALL/FIREWALL.png"
                  alt="Firewall illustration"
                  width={312}
                  height={188}
                  className="w-full h-auto object-contain drop-shadow-xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* ================= CARD 3 ================= */}
          <div className="h-[350px] relative overflow-hidden rounded-[12px] bg-white p-8 shadow-sm w-full">
            {/* Soft gradient wash */}
            <div className=" pointer-events-none absolute inset-0 bg-gradient-to-br from-pink-100/40 to-purple-100/40" />

            <div className=" relative font-semibold text-[24px] z-10">
              <h3 className="  text-black">No-logs policy</h3>

              <p className="mt-3 w-[281px] text-[12px] text-gray-500">
                You have the right to remain{" "}
                <span className="text-purple-600">private</span>. We don’t
                track, <span className="text-purple-600">collect</span> or share
                your private data.
              </p>

              {/* Illustration */}
              <div className="mt-10 flex items-center justify-center">
                <div className="relative flex h-[184px] w-[243px] items-center justify-center rounded-full bg-white shadow-inner">
                  <Image
                    src="/FIREWALL/file-explorer.png"
                    alt="No logs illustration"
                    width={243}
                    height={184}
                    className="relative z-10 object-contain"
                    priority
                  />

                  <div className="absolute bottom-3 h-28 w-28 rounded-full bg-black/10 blur-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* ================= CARD 4 ================= */}
          <div className="h-[350px] relative overflow-hidden rounded-[12px] bg-white p-10 shadow-sm w-full">
            {/* Soft background glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-100/40 via-pink-100/30 to-transparent" />
            {/* Cards */}
            <div className="relative space-y-5">
              {/* ================= Austria Card ================= */}
              <div className="flex w-[269px] h-[70px] items-center justify-between rounded-xl bg-white ml-5 mr-5  px-3 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
                <div className="flex items-center gap-4">
                  {/* Austria Flag */}
                  <div className="h-7 w-11 overflow-hidden ">
                    <div className="h-1/3 bg-red-500" />
                    <div className="h-1/3 bg-white" />
                    <div className="h-1/3 bg-red-500" />
                  </div>

                  <div className="w-[135px] h-[38px] font-medium ">
                    <p className="text-[14px] text-black">Austria</p>
                    <p className="text-[10px] text-gray-400">
                      IP: 192.98.78.6789
                    </p>
                  </div>
                </div>

                {/* Toggle ON */}
                <div className="relative h-7 w-12 rounded-full bg-[#0A84FF]">
                  <span className="absolute right-[3px] top-[3px] h-5 w-5 rounded-full bg-white shadow-md" />
                </div>
              </div>

              {/* ================= Italy Card ================= */}
              <div className="flex items-center justify-between rounded-xl bg-[#4A4749] w-[269px] h-[70px] ml-20  px-3 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
                <div className="flex items-center gap-4">
                  {/* Italy Flag */}
                  <div className="flex h-7 w-8 overflow-hidden  ">
                    <div className="w-1/3 bg-green-600" />
                    <div className="w-1/3 bg-white" />
                    <div className="w-1/3 bg-red-600" />
                  </div>

                  <div>
                    <p className="text-[14px] font-medium text-white">Italy</p>
                    <p className="text-[10px] font-medium text-white/60">
                      IP: 192.98.78.6789
                    </p>
                  </div>
                </div>

                {/* Toggle OFF */}
                <div className="relative h-7 w-12 rounded-full bg-black/50">
                  <span className="absolute left-[3px] top-[3px] h-5 w-5 rounded-full bg-white shadow-md" />
                </div>
              </div>
            </div>
            {/* Content */}
            <div className="relative z-10 mt-5">
              <h3 className="text-[24px] w-[219px] h-[72px]] font-semibold  text-black">
                Auto Connect <br /> & Easy Switching
              </h3>

              <p className="max-w-[281px] text-[12px] leading-relaxed text-gray-500">
                Access <span className="text-purple-600">content</span> from
                anywhere with our vast network of servers around the world.
              </p>
            </div>
          </div>

          {/* ================= CARD 5 ================= */}
          <div className="h-[350px] relative overflow-hidden rounded-[12px] bg-white p-5 shadow-sm w-full">
            {/* Soft background glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-100/40 to-pink-100/40" />

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-[24px] font-semibold text-black">
                Specially Categorized
              </h3>

              <p className="mt-3 text-[12px]]   text-gray-500">
                Access <span className="text-purple-600">content</span> from
                anywhere with our vast network of servers around the world.
              </p>

              {/* Server List Panel */}
              <div className="mt-5 w-full rounded-2xl bg-[#6b6b6b] p-4 text-white shadow-lg">
                {/* Header */}
                <p className="mb-4 text-[16px] font-semibold">Server List</p>

                {/* Search */}
                <div className="mb-2 flex items-center gap-3 rounded-xl bg-[#5e5e5e] px-4 py-3">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <span className="text-[12px] text-white/80">Search</span>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-4 gap-2">
                  {/* Fastest */}
                  <div className="rounded-md bg-[#5a5a5a] p-2.5">
                    <div className="mb-1 flex items-center gap-1 text-green-400">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 2v4" />
                        <path d="M12 18v4" />
                        <path d="M4.93 4.93l2.83 2.83" />
                        <path d="M16.24 16.24l2.83 2.83" />
                        <circle cx="12" cy="12" r="4" />
                      </svg>
                      <span className="text-[11px] font-semibold">Fastest</span>
                    </div>
                    <p className="text-[11px] text-white/70">57</p>
                  </div>

                  {/* Streaming */}
                  <div className="rounded-md bg-[#5a5a5a] p-2.5">
                    <div className="mb-1 flex items-center gap-1 text-red-400">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="3" y="7" width="18" height="14" rx="2" />
                        <path d="M8 3h8" />
                      </svg>
                      <span className="text-[11px] font-semibold">
                        Streaming
                      </span>
                    </div>
                    <p className="text-[11px] text-white/70">19</p>
                  </div>

                  {/* Gaming */}
                  <div className="rounded-md bg-[#5a5a5a] p-2.5">
                    <div className="mb-1 flex items-center gap-1 text-purple-400">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M6 12h4" />
                        <path d="M8 10v4" />
                        <path d="M15 13h.01" />
                        <path d="M18 11h.01" />
                        <rect x="2" y="6" width="20" height="12" rx="2" />
                      </svg>
                      <span className="text-[11px] font-semibold">Gaming</span>
                    </div>
                    <p className="text-[11px] text-white/70">19</p>
                  </div>

                  {/* Ad Blocker */}
                  <div className="rounded-md bg-[#5a5a5a] p-2.5">
                    <div className="mb-1 flex items-center gap-1 text-orange-400">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <line x1="5" y1="5" x2="19" y2="19" />
                      </svg>
                      <span className="text-[11px] font-semibold">
                        Ad Blocker
                      </span>
                    </div>
                    <p className="text-[11px] text-white/70">08</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
