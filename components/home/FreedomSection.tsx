"use client"

export default function FreedomSection({ title, description }: { title?: string, description?: string }) {
  return (
    <section className="relative w-full  overflow-hidden  -mt-4">
      {/* Background "Sun" element - Refined with Gradient and Movement */}
      <div

        className="absolute inset-0 z-0 origin-center rounded-full pointer-events-none opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-350 px-4 text-center">
        <h2
          className="mb-4 sm:mb-6 font-sans font-medium text-2xl sm:text-[48px] sm:leading-tight tracking-[-0.04em] text-text-primary"
        >
          {title || "Freedom without compromise"}
        </h2>

        <p
          className="font-sans font-light text-lg sm:text-[42px] sm:leading-snug tracking-[-0.04em] text-text-primary"
        >
          {description || "Dodge VPN is about taking back your privacy. With Dodge VPN, you browse with confidence knowing your internet connection is fully encrypted, your identity stays hidden from trackers and hackers, and your online world stays truly yours — no limits, no prying eyes."}
        </p>
      </div>
    </section>
  );
}
