"use client";

import { useRef, useState, useEffect } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-24">
      <h1 className="text-center text-4xl font-bold">
        Frequently Asked Questions
      </h1>

      <p className="text-center text-gray-500 mt-3">
        One account protects all your devices — unlimited{" "}
        <span className="text-purple-600 font-medium">privacy</span>, anywhere
        you go.
      </p>

      <div className="flex justify-center gap-4 mt-10 flex-wrap">
        <button className="px-8 py-3 rounded-full bg-purple-600 text-white text-sm font-medium">
          Accounts & Billing
        </button>
        <button className="px-8 py-3 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
          Technical Issues
        </button>
        <button className="px-8 py-3 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
          About
        </button>
        <button className="px-8 py-3 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
          Guides
        </button>
      </div>

      <div className="mt-12 mx-auto w-[991px] flex flex-col gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <FAQItem
            key={i}
            isOpen={openIndex === i}
            onOpen={() => setOpenIndex(i)}
            onClose={() => setOpenIndex(null)}
          />
        ))}
      </div>
    </main>
  );
}

type FAQItemProps = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

function FAQItem({ isOpen, onOpen, onClose }: FAQItemProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className="flex flex-col items-center">
      {/* CLOSED STATE */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="
            flex items-center justify-between
            h-[75px]
            w-[771px]
            px-[24px]
            rounded-[12px]
            bg-white text-black
            border-4 border-dashed border-[#C887FF]
            mx-auto
          "
        >
          <div className="flex items-center gap-[10px]">
            <span className="w-3 h-3 rounded-full border-2 border-[#FFB218]" />
            <span className="font-medium">
              What we secure and how we secure your data ?
            </span>
          </div>
          <span className="text-xl">+</span>
        </button>
      )}

      {/* OPEN STATE — WIDTH + HEIGHT */}
      <div
        style={{
          height,
          width: isOpen ? 991 : 638,
        }}
        className="
          overflow-hidden
          transition-[height,width]
          duration-[900ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]
          mx-auto
        "
      >
        <div
          ref={contentRef}
          className="
            rounded-2xl
            bg-gradient-to-r from-[#120021] to-[#2a003f]
            px-5 py-5
            text-white
          "
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="font-medium">
                What we secure and how we secure your data ?
              </span>
            </div>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 text-sm"
            >
              ✕
            </button>
          </div>

          <div className="my-6 border-t border-dashed border-white/60" />

          <p className="text-sm text-gray-200 leading-relaxed">
            One account protects all your devices — unlimited privacy,
            anywhere you go. One account protects all your devices unlimited.
            One account protects all your devices unlimited.
          </p>
        </div>
      </div>
    </div>
  );
}
