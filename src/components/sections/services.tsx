import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";

export function Services() {
  return (
    <section aria-labelledby="services-heading">
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
        <div>
          <h2
            id="services-heading"
            className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
          >
            What we can build for you
          </h2>
          <p className="mt-4 max-w-[45ch] text-lg leading-relaxed text-ink/80">
            Not sure which one you need? Tell us the problem and we will
            suggest where to start.
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex items-center justify-between gap-6 py-7 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span>
                  <span className="block text-2xl font-semibold tracking-tight">
                    {service.title}
                  </span>
                  <span className="mt-1 block leading-relaxed text-ink/80">
                    {service.summary}
                  </span>
                </span>
                <ArrowRight
                  size={24}
                  aria-hidden
                  className="shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
