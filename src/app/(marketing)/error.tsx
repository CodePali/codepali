"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-20 sm:py-28">
      <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
        This page could not load
      </h1>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
        Something went wrong on our side. Try again, or contact us if it keeps
        happening.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => retry()}>Try again</Button>
        <ButtonLink href="/contact" variant="secondary">
          Contact us
        </ButtonLink>
      </div>
    </Container>
  );
}
