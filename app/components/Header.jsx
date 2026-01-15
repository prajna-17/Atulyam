"use client";

import Image from "next/image";
import { FiPhoneCall } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  function MobileLink({ href, children, onClick }) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="block text-white text-base font-medium
      transition-all duration-300
      hover:translate-x-2 hover:text-blue-400"
      >
        {children}
      </Link>
    );
  }

  const navClass = (path) =>
    `relative transition ${
      pathname === path
        ? "after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:bg-blue-400"
        : "opacity-80 hover:opacity-100"
    }`;

  return (
    <header
      className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#060B2E] to-[#0A1A4F] px-4 sm:px-6 lg:px-10
 py-3"
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/img/logo.png"
            alt="Atulyam Logo"
            width={34}
            height={34}
          />
          <span className="text-white text-lg font-semibold">Aatulyam</span>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-9 text-white text-sm font-semibold mt-5">
          <Link href="/" className={navClass("/")}>
            Home
          </Link>
          <Link href="/services" className={navClass("/services")}>
            Services
          </Link>
          <Link href="/properties" className={navClass("/properties")}>
            Properties
          </Link>
          <Link href="/about" className={navClass("/about")}>
            About Us
          </Link>
          <Link href="/contact" className={navClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* CTA Button */}
        <button className="hidden lg:flex items-center gap-2 border border-blue-400 text-blue-400 px-4 py-1.5 rounded-md text-sm hover:bg-blue-400 hover:text-white transition font-semibold">
          <FiPhoneCall className="text-blue-400 group-hover:text-white transition" />
          Request a call
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-2xl"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full
  bg-gradient-to-b from-[#060B2E] to-[#0A1A4F]
  transition-all duration-500 ease-out
  ${
    menuOpen
      ? "opacity-100 translate-y-0"
      : "opacity-0 -translate-y-4 pointer-events-none"
  }`}
      >
        <div
          className="mx-4 my-4 rounded-2xl bg-white/5 backdrop-blur-xl p-6 space-y-4
    shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
        >
          <MobileLink onClick={() => setMenuOpen(false)} href="/">
            Home
          </MobileLink>
          <MobileLink onClick={() => setMenuOpen(false)} href="/services">
            Services
          </MobileLink>
          <MobileLink onClick={() => setMenuOpen(false)} href="/properties">
            Properties
          </MobileLink>
          <MobileLink onClick={() => setMenuOpen(false)} href="/about">
            About Us
          </MobileLink>
          <MobileLink onClick={() => setMenuOpen(false)} href="/contact">
            Contact Us
          </MobileLink>

          <button
            className="w-full mt-4 py-2.5 rounded-lg
      border border-blue-400 text-blue-400 font-semibold
      transition-all duration-300
      hover:bg-blue-400 hover:text-white"
          >
            Request a call
          </button>
        </div>
      </div>
    </header>
  );
}
