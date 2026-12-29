import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { contact } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell CodePali about your website, web app or software project by form, email, phone or WhatsApp.",
};

const channels = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: contact.phone,
    href: contact.whatsappHref,
    icon: MessageCircle,
  },
];

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <div>
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
          Tell us about your project
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
          Send a few lines about what you need. If you would rather talk, call
          or message us directly.
        </p>

        <ul className="mt-10 max-w-md divide-y divide-line border-y border-line">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="flex items-center gap-4 py-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                <Icon size={22} aria-hidden className="shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="block text-sm text-ink/80">{label}</span>
                  <span className="block font-semibold break-words">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="self-start rounded-3xl bg-line/60 p-6 sm:p-10">
        <ContactForm />
      </div>
    </Container>
  );
}
