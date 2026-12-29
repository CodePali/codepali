import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section>
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            Websites and software, built around your business
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
            CodePali designs and develops modern websites, web apps and custom
            software. Tell us what you need to get done, and we will help you
            work out what to build.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">
              Start a project
              <ArrowUpRight
                size={17}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-3xl bg-line/60 p-8 sm:p-12">
          <HeroMark />
        </div>
      </Container>
    </section>
  );
}

/** The CodePali monogram, redrawn as vectors from public/codepali.jpg. */
function HeroMark() {
  return (
    <svg
      viewBox="470 135 470 350"
      fill="none"
      aria-hidden="true"
      className="mx-auto w-full max-w-lg"
    >
      <g
        className="stroke-ink"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outline of the C */}
        <path
          className="mark-line"
          pathLength={1}
          d="M676 194 614 161 495 222V395L614 456 676 422V364L614 398 559 367V247L614 217 676 254Z"
        />
        {/* Facets */}
        <path
          className="mark-line"
          pathLength={1}
          d="M676 254 614 161 559 247 495 222 529 308 559 247M529 308 495 395 559 367 529 308M559 367 614 456 676 364"
        />
      </g>
      <circle cx={529} cy={308} r={16} className="fill-ink" />
      <path
        className="mark-line stroke-ink"
        pathLength={1}
        strokeWidth={31}
        d="M713 460V173H807a95.5 95.5 0 0 1 0 191H713"
      />
      <g className="stroke-brand" strokeWidth={11}>
        <path d="M789 231h-5q-12 0-12 12v13q0 13-15 13 15 0 15 13v13q0 12 12 12h5" />
        <path d="M823 231h5q12 0 12 12v13q0 13 15 13-15 0-15 13v13q0 12-12 12h-5" />
      </g>
      <path
        className="mark-cursor fill-brand"
        d="M774 397 842 420 813 432 843 456 832 467 807 443 796 465Z"
      />
    </svg>
  );
}
