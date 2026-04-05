export default function VirtualServers() {
  const ROW1 = [
    { code: "AT", name: "Austria" },
    { code: "GB", name: "United Kingdom" },
    { code: "BE", name: "Belgium" },
    { code: "BR", name: "Brazil" },
    { code: "CA", name: "Canada" },
    { code: "BR", name: "Sao Paulo" },
    { code: "CN", name: "China" },
    { code: "DK", name: "Denmark" },
    { code: "FI", name: "Finland" },
    { code: "FR", name: "France" },
    { code: "DE", name: "Germany" },
    { code: "IN", name: "India" },
    { code: "IT", name: "Italy" },
    { code: "JP", name: "Japan" },
    { code: "MX", name: "Mexico" },
  ];

  const ROW2 = [
    { code: "FI", name: "Finland" },
    { code: "FR", name: "France" },
    { code: "DE", name: "Germany" },
    { code: "IN", name: "India" },
    { code: "IT", name: "Italy" },
    { code: "JP", name: "Japan" },
    { code: "MX", name: "Mexico" },
    { code: "AT", name: "Austria" },
    { code: "GB", name: "United Kingdom" },
    { code: "BE", name: "Belgium" },
    { code: "BR", name: "Brazil" },
    { code: "CA", name: "Canada" },
    { code: "BR", name: "Sao Paulo" },
    { code: "CN", name: "China" },
    { code: "DK", name: "Denmark" },
  ];

  const Flag = ({ code }: { code: string }) => {
    const cls = "h-8 w-6 rounded-sm mx-auto";
    switch (code) {
      case "AT":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#ed2939" />
            <rect y="0.66" width="3" height="0.66" fill="#fff" />
          </svg>
        );
      case "GB":
        return (
          <svg viewBox="0 0 60 30" className={cls}>
            <rect width="60" height="30" fill="#012169" />
            <path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" strokeWidth="6" />
            <path
              d="M0 0 L60 30 M60 0 L0 30"
              stroke="#c8102e"
              strokeWidth="3"
            />
          </svg>
        );
      case "BE":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="1" height="2" fill="#000" />
            <rect x="1" width="1" height="2" fill="#FFD90C" />
            <rect x="2" width="1" height="2" fill="#EF3340" />
          </svg>
        );
      case "BR":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#009b3a" />
            <polygon points="1.5,0.3 2.7,1 1.5,1.7 0.3,1" fill="#ffdf00" />
          </svg>
        );
      case "CA":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#fff" />
            <rect width="0.6" height="2" fill="#d52b1e" />
            <rect x="2.4" width="0.6" height="2" fill="#d52b1e" />
          </svg>
        );
      case "CN":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#de2910" />
            <circle cx="0.6" cy="0.6" r="0.25" fill="#ffde00" />
          </svg>
        );
      case "DK":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#c60c30" />
            <rect x="1.1" width="0.3" height="2" fill="#fff" />
            <rect y="0.85" width="3" height="0.3" fill="#fff" />
          </svg>
        );
      case "FI":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#fff" />
            <rect x="1" width="0.4" height="2" fill="#003580" />
            <rect y="0.8" width="3" height="0.4" fill="#003580" />
          </svg>
        );
      case "FR":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="1" height="2" fill="#0055a4" />
            <rect x="1" width="1" height="2" fill="#fff" />
            <rect x="2" width="1" height="2" fill="#ef4135" />
          </svg>
        );
      case "DE":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="0.66" fill="#000" />
            <rect y="0.66" width="3" height="0.66" fill="#dd0000" />
            <rect y="1.32" width="3" height="0.66" fill="#ffce00" />
          </svg>
        );
      case "IN":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="0.66" fill="#ff9933" />
            <rect y="0.66" width="3" height="0.66" fill="#fff" />
            <rect y="1.32" width="3" height="0.66" fill="#138808" />
          </svg>
        );
      case "IT":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="1" height="2" fill="#009246" />
            <rect x="1" width="1" height="2" fill="#fff" />
            <rect x="2" width="1" height="2" fill="#ce2b37" />
          </svg>
        );
      case "JP":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="3" height="2" fill="#fff" />
            <circle cx="1.5" cy="1" r="0.6" fill="#bc002d" />
          </svg>
        );
      case "MX":
        return (
          <svg viewBox="0 0 3 2" className={cls}>
            <rect width="1" height="2" fill="#006847" />
            <rect x="1" width="1" height="2" fill="#fff" />
            <rect x="2" width="1" height="2" fill="#ce1126" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="bg-white  w-full mt-15  ">
      <div className="w-full  ">
        <div className="ml-[118px] w-[945px] text-left">
          <h2 className="text-[36px] font-semibold leading-[44px] text-black">
            Virtual <span className="text-[#B359FF]">Servers</span> All Over
            World
          </h2>

          <p className="mt-4 max-w-[945px] text-[16px] leading-[24px] text-[#00000080]">
            One account protects all your devices — unlimited{" "}
            <span className="text-[#B359FF]">privacy</span>. One account
            protects all your devices — unlimited{" "}
            <span className="text-[#B359FF]">privacy</span>, anywhere you go.
          </p>
        </div>

        <div className="mt-10 mx-auto relative md:w-[1440px] space-y-6 overflow-x-hidden overflow-y-hidden">
          {/* LEFT BLUR — FIGMA EXACT */}
          <div
            className="
            pointer-events-none
            absolute
            left-[5.5px]
            top-1/2
            -translate-y-1/2
            w-[118px]
            h-[215px]
            bg-gradient-to-l
            from-white/60
            to-white/0
            backdrop-blur-[12px]
        
            z-10
          "
          />

          <div
            className="
            pointer-events-none
            absolute
            right-[-13.5px]
            top-1/2
            -translate-y-1/2
            w-[118px]
            h-[215px]
            bg-gradient-to-l
            from-white/60
            to-white/0
            backdrop-blur-[12px]
            z-10
          "
          />

          {[
            { row: ROW1, cls: "scroll-left" },
            { row: ROW2, cls: "scroll-right" },
          ].map((r, i) => (
            <div key={i} className="whitespace-nowrap   flex">
              <div className={`flex  gap-4 ${r.cls}`}>
                {[...r.row, ...r.row].map((c, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-3 rounded-md bg-[#5f5f5f] px-4 py-2"
                  >
                    <Flag code={c.code} />
                    <span className="text-sm font-medium text-white whitespace-nowrap">
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
