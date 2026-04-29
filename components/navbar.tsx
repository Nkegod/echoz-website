"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#03010f]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/ECHOZ-logo.png"
            alt="ECHOZ Logo"
            width={120}
            height={42}
            priority
            className="h-auto w-28 sm:w-32"
          />

          <div className="hidden border-l border-white/15 pl-3 sm:block">
            <p className="text-sm font-semibold tracking-[0.22em] text-[#c9952a]">
              MULTI VENTURES LTD
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-white transition">
            About
          </Link>
          <Link href="/services" className="hover:text-white transition">
            Services
          </Link>
          <Link href="/products" className="hover:text-white transition">
            Products
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>

          <a
            href="https://echoz-dashboard.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#c9952a] px-5 py-2 font-semibold text-[#03010f] transition hover:scale-105 hover:bg-[#e0aa36]"
          >
            Staff Login
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#03010f]/95 px-6 pb-6 pt-4 space-y-4 text-slate-300 backdrop-blur-xl">
          <Link className="block hover:text-white" href="/">
            Home
          </Link>
          <Link className="block hover:text-white" href="/about">
            About
          </Link>
          <Link className="block hover:text-white" href="/services">
            Services
          </Link>
          <Link className="block hover:text-white" href="/products">
            Products
          </Link>
          <Link className="block hover:text-white" href="/contact">
            Contact
          </Link>

          <a
            href="https://echoz-dashboard.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-full bg-[#c9952a] py-2 text-center font-semibold text-[#03010f]"
          >
            Staff Login
          </a>
        </div>
      )}
    </header>
  );
}