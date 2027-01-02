import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="py-20 sm:py-28">
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
          This page does not exist
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </SiteShell>
  );
}
