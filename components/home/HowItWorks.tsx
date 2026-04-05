import Image from "next/image";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white">
      {/* ================= HEADER ================= */}
      <div className="mx-auto  px-6 pt-20 text-center">
        <h2 className="text-[36px] font-semibold text-purple-600">
          How it Works
        </h2>
        <p className="mt-2 text-[16px] text-gray-500">
          One account protects all your devices — unlimited privacy, anywhere
          you go.
        </p>
      </div>

      {/* ================= BLOCK CONTENT ================= */}
      <div className="mx-auto   px-6 py-20 space-y-8">
        {/* -------- Block 1 -------- */}
        <div className="mx-auto max-w-[1204px] h-[318px] grid grid-cols-2 items-center gap-[167px]">
          {/* Text Section */}
          <div className="w-[410px] flex flex-col">
            {/* Title + Description (gap 16) */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[24px] font-bold text-gray-900 leading-tight">
                Block all the <br /> Unwanted Content
              </h3>

              <p className="text-gray-600">
                One account protects all your devices — unlimited privacy,
                anywhere you go. One account protects all your devices
                unlimited.
              </p>
            </div>

            {/* Button (gap 64 from text group) */}
            <button
              className="
              mt-[64px]
              inline-flex items-center justify-center gap-[10px]
              w-[207px] h-[50px]
              px-[24px] py-[10px]
              rounded-[33px]
              bg-[#8000ED]/[0.06]
              text-[#8000ED] text-[14px] font-medium
              transition
              hover:bg-[#8000ED]/[0.1]
            "
            >
              <span className="font-poppins text-[20px] font-medium leading-[30px] text-[#8000ED]">
                Learn More
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-[15px]"
              >
                <path
                  d="M8.45475 2.76519C8.38709 2.69359 8.33419 2.60936 8.29908 2.51731C8.26397 2.42527 8.24733 2.32721 8.25011 2.22873C8.2529 2.13025 8.27505 2.03329 8.31531 1.94337C8.35557 1.85346 8.41315 1.77236 8.48475 1.70469C8.55635 1.63703 8.64058 1.58413 8.73263 1.54902C8.82468 1.51391 8.92274 1.49727 9.02121 1.50006C9.11969 1.50284 9.21665 1.525 9.30657 1.56526C9.39648 1.60551 9.47759 1.66309 9.54525 1.73469L15.9203 8.48469C16.0519 8.62394 16.1253 8.80831 16.1253 8.99994C16.1253 9.19158 16.0519 9.37594 15.9203 9.51519L9.54525 16.2659C9.47803 16.3391 9.39695 16.3982 9.3067 16.4398C9.21646 16.4813 9.11885 16.5046 9.01956 16.5081C8.92026 16.5116 8.82125 16.4954 8.72829 16.4603C8.63532 16.4253 8.55024 16.3721 8.478 16.3039C8.40576 16.2356 8.3478 16.1538 8.30747 16.0629C8.26715 15.9721 8.24527 15.8742 8.2431 15.7749C8.24094 15.6756 8.25854 15.5768 8.29487 15.4843C8.3312 15.3918 8.38555 15.3075 8.45475 15.2362L14.3438 8.99994L8.45475 2.76519Z"
                  fill="#8000ED"
                  stroke="#8000ED"
                />
              </svg>
            </button>
          </div>

          {/* Illustration */}
          <div className="flex justify-center">
            <div className="relative w-[627px] h-[318px]">
              <img
                src="/FIREWALL/blocked-banned.png"
                alt="Blocked Firewall Illustration"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* -------- Block 2 -------- */}
        <div className="mx-auto grid w-[1046px] grid-cols-[626px_410px]   overflow-hidden">
          {/* Left Image */}
          <div className="relative flex h-[441px] w-[626px] items-center justify-center overflow-hidden">
            <img
              src="/FIREWALL/Wifi-protection.png"
              alt="Wi-Fi Protection"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="flex w-[410px] flex-col items-start gap-[86px] pt-[24px]">
            <div className="flex w-[410px] flex-col items-start gap-[24px]">
              <h3 className="w-[410px] font-poppins text-[36px] font-semibold leading-[25px] tracking-[-0.04em] text-black">
                Wi-Fi Protection
              </h3>

              <p className="w-[410px] font-poppins text-[16px] font-normal leading-[30px] tracking-[0] text-[#4B4B4B]">
                One account protects all your devices — unlimited
                <span className="text-[#B359FF]"> privacy, </span>
                anywhere you go. One account protects all your devices
                unlimited.
              </p>
            </div>

            <button
              className="
              flex h-[50px] w-[207px] items-center justify-center gap-[10px]
              rounded-[33px]
              bg-[rgba(128,0,237,0.06)]
              px-[24px] py-[10px]
              font-poppins text-[16px] font-medium
              text-[#8000ED]
              transition
            "
            >
              Learn More
              <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
                <path
                  d="M0.711817 1.76544L6.60082 8.00019L0.711817 14.2364"
                  stroke="#8000ED"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* -------- Block 3 -------- */}
        <div className="mx-auto w-[1107px] h-[454px] grid grid-cols-2 items-center gap-[103px]">
          {/* Text – Left */}
          <div>
            <h3 className="text-[32px] font-bold text-gray-900">
              Smart Location Selection
            </h3>

            <p className="mt-4 max-w-[420px] text-gray-600 leading-relaxed">
              One account protects all your devices — unlimited privacy,
              anywhere you go. One account protects all your devices unlimited.
            </p>

            <button className="mt-8 inline-flex items-center gap-3 rounded-full bg-purple-100 px-6 py-3 text-sm font-medium text-purple-700 hover:bg-purple-200 transition">
              Learn More
              <svg
                width="9"
                height="16"
                viewBox="0 0 9 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.711817 1.76544L6.60082 8.00019L0.711817 14.2364"
                  stroke="#8000ED"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </button>
          </div>

          {/* Illustration – Right */}
          <div className="relative w-[420px] h-[454px]">
            {/* Back Card – Server List */}
            <div className="absolute right-0 top-0 w-[420px] h-[454px] rounded-3xl">
              <img
                src="/FIREWALL/server.png"
                alt="Server List"
                className="w-full h-full object-contain rounded-3xl"
              />
            </div>

            {/* Front Card – Speed Meter */}
            <div className="absolute left-[-42px] top-[70px] w-[360px] h-[330px] rounded-3xl shadow-2xl">
              <img
                src="/FIREWALL/speedo-meter.png"
                alt="Speed Meter"
                className="w-full h-full object-contain rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= WORKFLOW SECTION ================= */}
      <div className="w-full max-w-[1440px] aspect-[1440/500] min-h-[400px] relative overflow-hidden bg-gradient-to-br from-[#fff4dc] via-[#f3d9ff] to-[#e3f0ff] py-12 md:py-24 mx-auto">
        {/* FULL WIDTH FLOW CURVES */}
        {/* <svg
          className="absolute inset-0 -z-0 w-full h-full"
          viewBox="0 0 1468 420"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 260 C120 340 660 460 784 210 C908 -40 1188 20 1468 130"
            stroke="#8000ED"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          <path
            d="M0 220 C140 320 620 440 784 210 C904 -20 1184 50 1468 150"
            stroke="#8000ED"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          <path
            d="M0 180 C180 300 560 420 784 210 C900 0 1180 80 1468 170"
            stroke="#8000ED"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          <path
            d="M0 140 C220 280 500 400 784 210 C896 20 1176 110 1468 190"
            stroke="#8000ED"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          <path
            d="M0 90 C280 260 460 380 784 210 C892 40 1172 130 1468 210"
            stroke="#8000ED"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        </svg>

        {/* ===== IMAGE HERE ===== */}
        <img
          src="\workflow\Airbrush.png"
          alt="Airbrush"
          className="absolute left-[745.32px] top-[125px] max-w-[31px] max-h-[31px] object-contain drop-shadow-xl"
        />

        <img
          src="workflow\disney.png"
          alt="Disney"
          className="absolute left-[964.93px] top-[174px] max-w-[85.84px] max-h-[85.84px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\ea-fc@2x.png"
          alt="EA-FC"
          className="absolute left-[1212px] top-[66.88px] max-w-[62px] max-h-[62px] object-contain drop-shadow-xl"
        />

        <img
          src="/workflow/Everlook.png"
          alt="Everlook"
          className="absolute left-[814.26] top-[284] max-w-[36px] max-h-[36px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\free-fire.png"
          alt="Free-fire"
          className="absolute left-[1015.05px] top-[337px] max-w-[113.58px] max-h-[113.58px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\Gmail.png"
          alt="Gmail"
          className="absolute left-[1027.07px] top-[103px] max-w-[29px] max-h-[29px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\hotstar.png"
          alt="Hot-star"
          className="absolute left-[715px] top-[217.1px] max-w-[36.3px] max-h-[36.3px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\Instagram.png"
          alt="Instagram"
          className="absolute left-[1139px] top-[159.94px] max-w-[25px] max-h-[25px] object-contain drop-shadow-xl"
        />
        <img
          src="\workflow\jiotv@2x.png"
          alt="JIO-tv"
          className="absolute left-[1151.47px] top-[264px]  max-w-[54.01px] max-h-[54.01px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\mobile-legends.png"
          alt="mobile-legends"
          className="absolute left-[914px] top-[40.66px] max-w-[54.04px] max-h-[54.04px] object-contain drop-shadow-xl"
        />

        <img
          src="/workflow/netflix@2x.png"
          alt="netflix"
          className="absolute left-[897.67px] top-[334px] max-w-[46.43px] max-h-[46.43px] object-contain drop-shadow-xl"
        />

        <img
          src="/workflow/pokemon.png"
          alt="Pokomon"
          className="absolute left-[767.8px] top-[21px] w-[33.64px]  h-[33.64px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\pubg@2x.png"
          alt="pubg1"
          className="absolute  left-[615px] top-[114px]  max-w-[51.73px] max-h-[51.73px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\pubg@2x.png"
          alt="pubg2"
          className="absolute left-[1093.77px] top-[45px] max-w-[51.73px] max-h-[51.73px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\youtube.png"
          alt="pubg2"
          className="absolute left-[835px] top-[149px] max-w-[19.28px] max-h-[19.28px] object-contain drop-shadow-xl"
        />

        <img
          src="\workflow\sonyliv@2x.png"
          alt="Sony-live1"
          className="absolute left-[885.15px] top-[224px] max-w-[29.3px] max-h-[29.3px] object-contain drop-shadow-xl rotate-[20deg]"
        />

        <img
          src="\workflow\sonyliv@2x.png"
          alt="Sony-live2"
          className="absolute left-[1300px] top-[206.14px] max-w-[29.3px] max-h-[29.3px] object-contain drop-shadow-xl"
        />

        {/* CONTENT */}
        <div className="relative mx-auto max-w-7xl px-6">
          <h3 className="text-3xl font-bold text-gray-900 leading-tight">
            Make it a part of <br />
            your daily <span className="text-purple-600">workflow</span>
          </h3>

          <p className="mt-4 max-w-md text-gray-600">
            One account protects all your devices — unlimited privacy, anywhere
            you go. One account protects all your devices unlimited.
          </p>

          <button className="mt-6 rounded-xl bg-black px-8 py-3 text-sm font-medium text-white">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
