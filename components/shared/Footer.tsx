import Link from "next/link";
import Image from "next/image";
import { FOOTER_LINKS, CONTACT_INFO } from "@/lib/constants";
import { Icon } from "@iconify/react";

export default function Footer() {
  return (
    <footer className="relative w-full px-4 2xl:px-0 mb-4 shadow-[0_-10px_30px_rgba(128,0,237,0.35),0_20px_40px_rgba(128,0,237,0.55)]">
      {/* Background Watermark */}
      <div className="absolute top-[140px] inset-x-0 flex justify-center pointer-events-none select-none z-0">
        <span className="sm:text-[14rem]  font-bold text-[#8000ED] opacity-[0.05] sm:block hidden">
          Dodge VPN
        </span>
      </div>

      <div
        className="relative z-10 mx-auto max-w-350 w-full rounded-sm sm:px-2 2xl:px-0 sm:py-10 py-6 "
      >
        {/* Top Section: Logo and Socials */}
        <div className="flex  sm:flex-row justify-between items-center sm:pb-4 pb-2 border-b border-[#8000ED]">
          {/* Logo + Name */}
          <div className="flex items-center sm:gap-3 gap-1">
            <Image
              src="/Logo/logo.png"
              alt="Dodge VPN Logo"
              width={56}
              height={56}
              className="object-contain"
            />
            <div className="flex flex-col">
              <Image src="/Logo/dodge-text-logo.svg" alt="Dodge VPN Logo" width={180} height={56} className="object-contain" />
              <span className="text-xs sm:text-base text-black font-normal">
                Dodge Technologies Ltd.
              </span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center sm:gap-4 gap-1">
            <Link
              href="#"
              aria-label="Facebook"
              className="sm:w-[38px] sm:h-[38px] w-[28px] h-[28px] flex items-center justify-center transition-transform hover:scale-110"
            >
              <Icon icon="logos:facebook" className="sm:h-10 sm:w-10 h-6 w-6  " />
            </Link>

            <Link
              href="#"
              aria-label="Instagram"
              className="sm:w-[38px] sm:h-[38px] w-[28px] h-[28px] flex items-center justify-center transition-transform hover:scale-110"
            >
              <Icon icon="skill-icons:instagram" className="sm:h-10 sm:w-10 h-6 w-6  " />
            </Link>

            <Link
              href="#"
              aria-label="X"
              className="sm:w-[38px] sm:h-[38px] w-[28px] h-[28px] flex items-center justify-center transition-transform hover:scale-110"
            >
              <Icon icon="pajamas:twitter" className="sm:h-10 sm:w-10 h-6 w-6  " />
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-12 py-6 sm:py-10">
          {/* Left: Branding & Newsletter */}
          <div className="xl:col-span-4 flex flex-col gap-6 mb-6">
            <div>
              <h3 className="text-base sm:text-2xl font-semibold text-black mb-2">
                Dodge Technologies Ltd.
              </h3>
              <p className="text-xs sm:text-[16px] sm:text-base text-[#8000ED] font-medium">
                Keep Up with Dodge VPN's Latest Features and Details
              </p>
            </div>

            <div className="relative w-full sm:max-w-[342px] h-[40px] sm:h-[50px]">
              <div className="flex items-center w-full h-full rounded-full bg-white border border-[#8000ED] sm:pl-5 pl-3 overflow-hidden focus-within:ring-2 ring-[#8000ED]/20 transition-all">
                <Icon icon="material-symbols:mail" className="sm:h-10 sm:w-10 h-5 w-5 text-[#8000ED]" />
                <input
                  type="email"
                  placeholder="Enter your Email"
                  className="flex-1 sm:ml-3 ml-2 text-xs sm:text-[14px] font-normal text-black placeholder:text-gray-400 outline-none bg-transparent"
                />
                <button className="h-full shrink-0 px-4 sm:px-8 bg-[#29004D] rounded-full text-white text-xs sm:text-base font-medium transition-colors">
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Right: Link Columns */}
          <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3 gap-2">
            {FOOTER_LINKS.map((section) => (
              <div key={section.title}>
                <h4 className="text-sm sm:text-xl font-semibold text-black sm:mb-6 mb-2">
                  {section.title}
                </h4>
                <ul className="sm:space-y-4 space-y-1">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="sm:text-sm text-xs text-black hover:text-[#8000ED] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="sm:text-xl text-base font-semibold text-black sm:mb-6 mb-2">
                Contact
              </h4>
              <ul className="sm:space-y-5 space-y-2">
                {CONTACT_INFO.map((info, index) => (
                  <li key={index} className="flex items-start sm:gap-3 gap-2">
                    <span className="shrink-0 mt-1">
                      {info.type === 'phone' && (
                        <svg className="sm:w-5 sm:h-5 w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.95 21C17.8667 21 15.8083 20.546 13.775 19.638C11.7417 18.73 9.89167 17.4423 8.225 15.775C6.55833 14.1077 5.271 12.2577 4.363 10.225C3.455 8.19233 3.00067 6.134 3 4.05C3 3.75 3.1 3.5 3.3 3.3C3.5 3.1 3.75 3 4.05 3H8.1C8.33333 3 8.54167 3.07933 8.725 3.238C8.90833 3.39667 9.01667 3.584 9.05 3.8L9.7 7.3C9.73333 7.56667 9.725 7.79167 9.675 7.975C9.625 8.15833 9.53333 8.31667 9.4 8.45L6.975 10.9C7.30833 11.5167 7.704 12.1123 8.162 12.687C8.62 13.2617 9.12433 13.816 9.675 14.35C10.1917 14.8667 10.7333 15.346 11.3 15.788C11.8667 16.23 12.4667 16.634 13.1 17L15.45 14.65C15.6 14.5 15.796 14.3877 16.038 14.313C16.28 14.2383 16.5173 14.2173 16.75 14.25L20.2 14.95C20.4333 15.0167 20.625 15.1377 20.775 15.313C20.925 15.4883 21 15.684 21 15.9V19.95C21 20.25 20.9 20.5 20.7 20.7C20.5 20.9 20.25 21 19.95 21Z" />
                        </svg>
                      )}
                      {info.type === 'email' && (
                        <svg className="sm:w-5 sm:h-5 w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
                        </svg>
                      )}
                      {info.type === 'address' && (
                        <svg className="sm:w-5 sm:h-5 w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM7 9C7 6.24 9.24 4 12 4C14.76 4 17 6.24 17 9C17 11.88 14.12 16.19 12 18.88C9.92 16.21 7 11.85 7 9Z" />
                          <circle cx="12" cy="9" r="2.5" />
                        </svg>
                      )}
                    </span>
                    <Link
                      href={info.href}
                      className={`text-xs sm:text-base font-normal leading-relaxed ${info.type === 'address' ? 'text-black' : 'text-black hover:text-black'}`}
                    >
                      {info.text}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="mt-4 inline-block px-8 py-3 bg-[#8000ED] text-white text-sm sm:text-base font-semibold rounded-full hover:bg-[#6b00c7] transition-all transform hover:scale-105 shadow-md"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Horizontal Line */}
        <div className="w-full h-px bg-[#8000ED] sm:mt-4 mt-2 sm:mb-4 mb-2 opacity-20" />

        {/* Bottom Bar: Copyright */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
          <p className="flex items-center gap-2 sm:text-[14px] text-[12px] text-gray-600 font-medium">
            <span className="sm:w-5 sm:h-5 w-4 h-4 border border-gray-500 rounded-full flex items-center justify-center sm:text-[10px] text-[8px]">C</span>
            {new Date().getFullYear()} Dodge Technologies Ltd. All Rights Reserved.
          </p>
          <Link
            href="/privacy-policy"
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#8000ED] text-white text-xs sm:text-sm font-semibold hover:bg-[#6b00c7] transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
