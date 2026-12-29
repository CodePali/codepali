"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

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
    <header className="sticky top-0 z-50 w-full border-b border-line bg-surface/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo: the file has wide white margins, so scale it up and crop them */}
        <Link href="/" className="relative z-50 block h-16 w-[90px] overflow-hidden">
          <Image
            src="/codepali.jpg"
            alt="CodePali Logo"
            width={1408}
            height={768}
            sizes="190px"
            preload
            className="h-full w-full scale-[1.6] object-cover"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-brand"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-brand transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <ButtonLink href="/contact">
            Let&apos;s Talk
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </ButtonLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-line lg:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full border-b border-line bg-surface shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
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
              className="border-b border-line py-4 text-base font-medium text-ink transition-colors hover:pl-2 hover:text-brand"
            >
              {link.name}
            </Link>
          ))}

          <ButtonLink
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-5"
          >
            Let&apos;s Talk
            <ArrowUpRight size={18} />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}