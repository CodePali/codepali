"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About Us", href: "/about" },
  { name: "Blog", href: "/blog" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E0DCE5] bg-[#FEFEFE]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center">
          <Image
            src="/codepali.jpg"
            alt="CodePali Logo"
            width={180}
            height={55}
            priority
            className="h-auto w-[145px] object-contain sm:w-[165px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-[#3A3053] transition-colors duration-300 hover:text-[#7B3BCB]"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#7B3BCB] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#7B3BCB] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#3A3053] hover:shadow-lg hover:shadow-[#7B3BCB]/20"
          >
            Let's Talk
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0DCE5] text-[#3A3053] transition-colors hover:bg-[#E0DCE5] lg:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full border-b border-[#E0DCE5] bg-[#FEFEFE] shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-6 py-5 sm:px-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: isOpen ? `${index * 50}ms` : "0ms" }}
              className="border-b border-[#E0DCE5] py-4 text-base font-medium text-[#3A3053] transition-colors hover:pl-2 hover:text-[#7B3BCB]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#7B3BCB] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#3A3053]"
          >
            Let's Talk
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}