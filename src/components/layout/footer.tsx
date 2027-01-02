import Link from "next/link";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";
import { contact } from "@/lib/constants";

const columns = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: services.map((service) => ({
      label: service.title,
      href: `/services#${service.slug}`,
    })),
  },
  {
    title: "Get in touch",
    links: [
      { label: contact.email, href: `mailto:${contact.email}` },
      { label: `Call ${contact.phone}`, href: contact.phoneHref },
      { label: "Message us on WhatsApp", href: contact.whatsappHref },
    ],
  },
];

const linkClass =
  "underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-12 py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-2xl font-semibold tracking-tight">CodePali</p>
          <p className="mt-3 max-w-[36ch] leading-relaxed text-line">
            Websites, web apps and custom software, built around your business.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1fr_1fr_auto]"
        >
          {columns.map((column) => (
            <div key={column.title} className="last:col-span-2 sm:last:col-span-1">
              <h2 className="font-semibold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`inline-block py-1.5 text-line ${linkClass}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <Container className="pb-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/20 pt-6 text-sm text-line">
          <p>© CodePali. All rights reserved.</p>
          <Link href="/privacy-policy" className={`inline-block py-1.5 ${linkClass}`}>
            Privacy policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
