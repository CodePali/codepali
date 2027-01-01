import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  headingLevel: "h2" | "h3";
};

export function ProjectCard({
  project,
  headingLevel: Heading,
}: ProjectCardProps) {
  return (
    <article>
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl border border-line bg-line/60">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <span aria-hidden className="font-mono text-6xl text-brand">
            {"{ }"}
          </span>
        )}
      </div>

      <p className="mt-5 text-sm text-ink/80">{project.category}</p>
      <Heading className="mt-1 text-2xl font-semibold tracking-tight">
        {project.title}
      </Heading>
      <p className="mt-2 max-w-[60ch] leading-relaxed text-ink/80">
        {project.summary}
      </p>
      {project.technologies.length > 0 && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">Built with</span>{" "}
          {project.technologies.join(", ")}
        </p>
      )}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title} (opens in a new tab)`}
          className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Visit {project.title}
          <ArrowUpRight size={18} aria-hidden />
        </a>
      )}
    </article>
  );
}
