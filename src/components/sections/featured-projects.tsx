import { ProjectCard } from "@/components/sections/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  if (featuredProjects.length === 0) return null;

  return (
    <section aria-labelledby="work-heading">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2
            id="work-heading"
            className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
          >
            Selected work
          </h2>
          <ButtonLink href="/portfolio" variant="secondary">
            See all projects
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingLevel="h3"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
