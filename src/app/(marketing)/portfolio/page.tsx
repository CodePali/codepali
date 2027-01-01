import type { Metadata } from "next";
import { ProjectCard } from "@/components/sections/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Websites, web apps and custom software built by CodePali.",
};

export default function PortfolioPage() {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
        Our work
      </h1>

      {projects.length > 0 ? (
        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingLevel="h2"
            />
          ))}
        </div>
      ) : (
        <>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
            We are preparing our projects for this page. In the meantime, ask
            us about work similar to what you have in mind.
          </p>
          <ButtonLink href="/contact" className="mt-9">
            Ask about our work
          </ButtonLink>
        </>
      )}
    </Container>
  );
}
