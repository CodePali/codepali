import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "CodePali designs and builds websites, web apps and custom software. See what each service covers.",
};

export default function ServicesPage() {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <h1 className="max-w-[18ch] text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
        Design and development, from first idea to launch
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink/80">
        Most projects fit one of these three. If yours sits between them, that
        is fine: we plan the work around what you need.
      </p>

      <div className="mt-14 divide-y divide-line border-y border-line">
        {services.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-heading`}
            className="grid scroll-mt-20 gap-6 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-16"
          >
            <h2
              id={`${service.slug}-heading`}
              className="text-3xl leading-tight font-semibold tracking-tight"
            >
              {service.title}
            </h2>
            <div>
              <p className="max-w-[60ch] text-lg leading-relaxed">
                {service.description}
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {service.covers.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <Check
                      size={20}
                      aria-hidden
                      className="mt-1 shrink-0 text-brand"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start gap-6 rounded-3xl bg-line/60 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mt-2 leading-relaxed text-ink/80">
            A few lines about what you need is enough to start.
          </p>
        </div>
        <ButtonLink href="/contact" className="shrink-0">
          Start a project
        </ButtonLink>
      </div>
    </Container>
  );
}
