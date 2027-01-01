import type { Metadata } from "next";
import { Cta } from "@/components/sections/cta";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "About us",
  description:
    "CodePali is a new agency that designs and builds websites, web apps and custom software. See how we work.",
};

const steps = [
  {
    title: "Talk",
    text: "You tell us what you need and what is getting in the way today. We ask questions until the problem is clear.",
  },
  {
    title: "Plan",
    text: "We agree on what to build first, what it will cost and when it should be ready, before any development starts.",
  },
  {
    title: "Build",
    text: "You see working versions along the way, so you can change direction while changes are still easy to make.",
  },
  {
    title: "Launch",
    text: "We put it live, check that everything works, and show you how to use and update it.",
  },
];

export default function AboutPage() {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <h1 className="max-w-[20ch] text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
        We are new, and we are here to build
      </h1>
      <div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed text-ink/80">
        <p>
          CodePali is a software agency that has just opened its doors. We
          design and build websites, web apps and custom software for
          businesses.
        </p>
        <p>
          Starting out means we do not have a long history to show you yet.
          What we can show you is how we work, so you know what to expect
          before you decide.
        </p>
      </div>

      <section
        aria-labelledby="process-heading"
        className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <h2
          id="process-heading"
          className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
        >
          How a project runs
        </h2>
        <ol className="divide-y divide-line border-y border-line">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-6 py-7">
              <span
                aria-hidden
                className="w-6 shrink-0 text-2xl font-semibold text-brand"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-1 max-w-[55ch] leading-relaxed text-ink/80">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-16 lg:mt-24">
        <Cta />
      </div>
    </Container>
  );
}
