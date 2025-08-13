"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="relative bg-[#09325B] h-16 md:h-[104px] text-white ">

      <div className="absolute left-0 top-0 h-full w-40 sm:w-56 md:w-[calc(14rem+120px)]">
        <div className="absolute inset-0 bg-white [clip-path:polygon(0_0,75%_0,100%_100%,0_100%)]" />
        <div className="relative z-10 h-full flex items-center justify-start pl-3 sm:pl-4 md:pl-[140px] md:pr-[42px]">
          <Image
            src="/icons/logo.svg"
            alt="Logo"
            width={131}
            height={107}
            priority
            className="h-[60px] md:h-[107px] w-auto dark:invert-0"
          />
        </div>
      </div>
      <div className="mx-auto max-w-7xl h-full pl-40 sm:pl-56 md:pl-[calc(14rem+120px)] pr-4 sm:pr-6 lg:pr-8">
        <div className="flex items-center justify-between h-full">

          <nav className="hidden md:flex flex-1">
            <ul className="flex items-center justify-start gap-6 lg:gap-10 text-sm lg:text-[24px]">
              <li>
                <Link href="/" className="hover:opacity-80 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:opacity-80 transition-opacity">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:opacity-80 transition-opacity">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:opacity-80 transition-opacity">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:opacity-80 transition-opacity">
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden ml-auto self-center inline-flex items-center justify-center h-10 w-10 rounded-md text-white hover:bg-[#0a3a6b] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            aria-expanded="false"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Open main menu</span>
         
            <svg
              className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            {/* Close Icon */}
            <svg
              className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Mobile Drawer Menu (right slide-in) */}
        <div
          className={`${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} fixed inset-0 bg-black/40 transition-opacity duration-300 md:hidden z-40`}
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          className={`fixed top-0 right-0 h-full w-64 sm:w-80 bg-[#0a3a6b] z-50 transform transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          aria-hidden={!isMenuOpen}
        >
          <div className="p-4 flex items-center justify-between h-16 border-b border-white/10">
            <span className="text-lg font-semibold">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-md hover:bg-[#09325B] focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="p-4">
            <ul className="space-y-2">
              <li>
                <Link href="/" className="block px-3 py-2 rounded-md hover:bg-[#09325B]" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="block px-3 py-2 rounded-md hover:bg-[#09325B]" onClick={() => setIsMenuOpen(false)}>
                  About us
                </Link>
              </li>
              <li>
                <Link href="#services" className="block px-3 py-2 rounded-md hover:bg-[#09325B]" onClick={() => setIsMenuOpen(false)}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="#projects" className="block px-3 py-2 rounded-md hover:bg-[#09325B]" onClick={() => setIsMenuOpen(false)}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#contact" className="block px-3 py-2 rounded-md hover:bg-[#09325B]" onClick={() => setIsMenuOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
      </div>
    </header>
  );
}


