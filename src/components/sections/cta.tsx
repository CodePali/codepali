import { ButtonLink } from "@/components/ui/button";

export function Cta() {
  return (
    <div className="flex flex-col items-start gap-6 rounded-3xl bg-line/60 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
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
  );
}
