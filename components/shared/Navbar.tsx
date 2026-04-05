'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const pathname = usePathname();
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdownId(null);
  }, [pathname]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const navbarHeight = 100;
      const sections = document.querySelectorAll('section, main > div, main > section');
      let currentBgIsDark = false;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navbarHeight && rect.bottom >= 0) {
          const classList = section.className;
          if (classList.includes('bg-black') || classList.includes('bg-[#0') || classList.includes('bg-[#1')) {
            currentBgIsDark = true;
          }
        }
      });

      setIsDarkTheme(currentBgIsDark);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [pathname]);

  const toggleDropdown = (label: string) => {
    setOpenDropdownId(openDropdownId === label ? null : label);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-1 sm:pt-2 px-3 md:px-6">
      <div className="mx-auto max-w-350 w-full relative">
        {/* PILL NAVBAR */}
        <div className={`flex h-[56px] sm:h-[72px] items-center justify-between rounded-full backdrop-blur-md border border-black/10 px-4 shadow-xs transition-colors duration-300 ${isDarkTheme ? 'bg-black/80 text-white' : 'bg-white/70 text-black'}`}>

          {/* LOGO */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-8 w-8 sm:h-12 sm:w-12">
                <Image
                  src="/Logo/logo.png"
                  alt="DodgeVPN Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <Image
                src="/Logo/dodge-text-logo.svg"
                alt="DodgeVPN"
                width={120}
                height={20}
                className={`object-contain w-auto h-5 sm:h-6 ${isDarkTheme ? 'invert' : ''}`}
              />
            </Link>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden xl:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              const textColor = isDarkTheme ? 'text-white' : 'text-black';

              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={`relative flex items-center gap-1.5 text-[15px] font-medium transition-colors py-4
                    ${isActive ? 'text-[#8000ED]' : `${textColor} hover:text-[#8000ED]`}`}
                  >
                    {link.label}
                    {link.hasDropdown && (
                      <svg className="h-4 w-4 opacity-60 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {link.hasDropdown && link.dropdownItems && (
                    <div className="absolute top-full left-0 w-[240px] pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-2 overflow-hidden">
                        {link.dropdownItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2.5 text-[14px] font-medium text-gray-700 hover:text-[#8000ED] hover:bg-purple-50 rounded-lg transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* CTA & MOBILE TOGGLE */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <Link
                href="/download"
                className="inline-flex h-[44px] sm:h-[48px] items-center justify-center rounded-full bg-[#A020F0] px-6 text-[15px] font-bold text-white transition-all hover:bg-[#8000ED] shadow-md hover:shadow-lg active:scale-95"
              >
                Get DodgeVPN
              </Link>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              className={`p-2 xl:hidden hover:text-[#8000ED] transition-colors`}
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Menu"
            >
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER OVERLAY */}
        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-100 transition-opacity duration-300 xl:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-hidden="true"
        />

        {/* MOBILE DRAWER */}
        <div
          ref={menuRef}
          className={`fixed top-0 right-0 h-full w-[85%] sm:w-[400px] bg-white z-101 shadow-2xl transition-transform duration-300 ease-out xl:hidden flex flex-col ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Image src="/Logo/logo.png" alt="Logo" width={24} height={24} />
              <span className="font-semibold text-base text-black">DodgeVPN</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-black hover:text-[#8000ED] transition-colors"
              aria-label="Close Menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="flex-1 overflow-y-auto p-4 flex flex-col ">
            {NAV_LINKS.map((link) => (
              <div key={link.href} className="flex flex-col border-b border-gray-50 last:border-0 pb-2">
                {link.hasDropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      className="flex items-center justify-between w-full py-2 text-sm font-medium text-black text-left"
                    >
                      {link.label}
                      <svg className={`h-5 w-5 text-[#8000ED] transition-transform duration-200 ${openDropdownId === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {/* Accordion content */}
                    <div className={`overflow-hidden transition-all duration-300 ${openDropdownId === link.label ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="flex flex-col gap-3 pl-4 border-l-2 border-purple-300 mt-1">
                        {link.dropdownItems?.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="text-gray-800 text-xs hover:text-[#8000ED]  transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-black hover:text-[#8000ED] transition-colors py-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <Link
              href="/download"
              className="flex h-[45px] items-center justify-center rounded-full bg-[#A020F0] text-base font-semibold text-white shadow-lg active:scale-95 transition-transform"
              onClick={() => setIsMenuOpen(false)}
            >
              Get DodgeVPN
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
