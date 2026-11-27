import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Shot } from "@/components/shot";
import { cn } from "@/lib/utils";
import { cardTarget, type Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  priority?: boolean;
};

// Stretched link: the whole card is clickable, with a single tab stop.
const stretched = "outline-none after:absolute after:inset-0 after:content-['']";

export function ProjectCard({ project, featured, priority }: ProjectCardProps) {
  const target = cardTarget(project);
  const linked = target.kind !== "none";

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-lg",
        linked && "group",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-solid has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ring",
      )}
    >
      <Shot
        shot={project.cover}
        priority={priority}
        sizes={featured ? "(min-width: 1200px) 870px, (min-width: 768px) 72vw, 100vw" : "(min-width: 1200px) 420px, (min-width: 640px) 45vw, 100vw"}
        aspect={featured ? "aspect-[16/9]" : "aspect-[16/10]"}
        imageClassName="transition-transform duration-(--duration-hover) ease-out-soft group-hover:scale-[1.02]"
        fallback={project.title}
      />
      {project.coverCaption && <p className="mt-2 text-caption text-muted-foreground">{project.coverCaption}</p>}

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-caption text-muted-foreground">{project.category}</p>
            <h3 className={cn("mt-1 font-semibold", featured ? "text-h3" : "text-lead")}>
              {target.kind === "case-study" && (
                <Link href={target.href} className={stretched}>
                  {project.title}
                </Link>
              )}
              {target.kind === "external" && (
                <a href={target.href} target="_blank" rel="noopener noreferrer" className={stretched}>
                  {project.title}
                  <span className="sr-only"> (live site, opens in a new tab)</span>
                </a>
              )}
              {target.kind === "none" && project.title}
            </h3>
          </div>
          {target.kind === "case-study" && (
            <ArrowRight
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-[color,translate] duration-(--duration-hover) ease-out-soft group-hover:translate-x-0.5 group-hover:text-accent"
            />
          )}
          {target.kind === "external" && (
            <ExternalLink
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors duration-(--duration-hover) ease-out-soft group-hover:text-accent"
            />
          )}
        </div>
        <p className="mt-2 max-w-prose text-muted-foreground">{project.cardLine}</p>
        {target.kind === "external" && (
          <p className="mt-2 text-caption font-medium text-accent" aria-hidden="true">
            {target.label}
          </p>
        )}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
          {project.status && (
            <li>
              <Badge variant="outline">{project.status}</Badge>
            </li>
          )}
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
