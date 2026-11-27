import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Grid, contentClass, railClass } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Shot } from "@/components/shot";
import { TextValue } from "@/components/todo";
import { cn } from "@/lib/utils";
import { getAdjacent, getProject, projects, type Shot as ShotType } from "@/content/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} case study`,
    description: `${project.category}. ${project.summary}`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.title} · ${project.category}`, description: project.summary, url: `/work/${project.slug}` },
  };
}

/** A case-study block on the site grid: label in the rail, content from col 4. */
function Block({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <section aria-labelledby={id} className={cn("border-t py-14 md:py-20", className)}>
      <Grid className="container-content">
        <Reveal className={railClass}>
          <h2 id={id} className="eyebrow md:pt-1">
            {label}
          </h2>
        </Reveal>
        <div className={contentClass}>{children}</div>
      </Grid>
    </section>
  );
}

const shotSizes = "(min-width: 1200px) 420px, (min-width: 640px) 45vw, 100vw";

function Gallery({ shots }: { shots: ShotType[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {shots.map((shot, i) => (
        <Reveal
          as="li"
          key={shot.alt}
          delay={(i % 2) * 80}
          className={cn(shot.device === "mobile" && "mx-auto w-full max-w-[240px]")}
        >
          <figure>
            <Shot shot={shot} sizes={shot.device === "mobile" ? "240px" : shotSizes} />
            {shot.caption && <figcaption className="mt-3 text-caption text-muted-foreground">{shot.caption}</figcaption>}
          </figure>
        </Reveal>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacent(slug);

  const meta = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Tools", value: project.tools },
  ];

  return (
    <article>
      {/* Header */}
      <header className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Grid className="container-content gap-y-8">
          <div className={railClass}>
            <Link
              href="/#work"
              className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-caption font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              All work
            </Link>
          </div>
          <div className={contentClass}>
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-4 text-h2 font-bold md:text-display">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lead text-muted-foreground">{project.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
              {project.status && (
                <li>
                  <Badge variant="outline">{project.status}</Badge>
                </li>
              )}
              {project.tags.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid gap-6 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-caption text-muted-foreground">{m.label}</dt>
                  <dd className="mt-1 font-medium">
                    <TextValue value={m.value} />
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-caption text-muted-foreground">Live</dt>
                <dd className="mt-1 font-medium">
                  {project.links.length ? (
                    <ul>
                      {project.links.map((l) => (
                        <li key={l.href}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-accent underline-offset-4 hover:underline"
                          >
                            {l.label}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-muted-foreground">{project.status ?? "—"}</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </Grid>
      </header>

      {/* Cover */}
      <Grid className="container-content pb-14 md:pb-20">
        <div className={contentClass}>
          <Shot shot={project.cover} priority sizes="(min-width: 1200px) 870px, (min-width: 768px) 72vw, 100vw" />
        </div>
      </Grid>

      <Block label="The problem">
        <Reveal>
          <p className="max-w-2xl text-lead">
            <TextValue value={project.problem} />
          </p>
        </Reveal>
      </Block>

      <Block label="My process">
        <Reveal>
          <p className="max-w-2xl text-muted-foreground">Wireframes → Figma design → iterations.</p>
        </Reveal>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {project.process.map((shot, i) => (
            <Reveal as="li" key={shot.alt} delay={i * 80}>
              <figure>
                <Shot shot={shot} sizes="(min-width: 1200px) 280px, (min-width: 640px) 30vw, 100vw" aspect="aspect-[4/3]" />
                <figcaption className="mt-3 text-caption">
                  <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")} · </span>
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ol>
        {project.gallery && (
          <div className="mt-14">
            <h3 className="mb-6 text-lead font-semibold">{project.gallery.title}</h3>
            <Gallery shots={project.gallery.shots} />
          </div>
        )}
      </Block>

      <Block label="Key design decisions">
        <ol className="space-y-14">
          {project.decisions.map((d, i) => (
            <Reveal as="li" key={d.title} className="grid gap-6 lg:grid-cols-2 lg:gap-10">
              <div>
                <p className="font-heading text-h3 font-semibold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-h3 font-semibold">{d.title}</h3>
                <p className="mt-3 text-muted-foreground">
                  <TextValue value={d.body} />
                </p>
              </div>
              <Shot shot={d.image} sizes="(min-width: 1024px) 420px, 100vw" aspect="aspect-[4/3]" />
            </Reveal>
          ))}
        </ol>
      </Block>

      {project.designSystem && (
        <Block label="Design system">
          <Reveal>
            <p className="max-w-2xl text-lead">
              <TextValue value={project.designSystem} />
            </p>
          </Reveal>
        </Block>
      )}

      <Block label="Outcome">
        <Reveal className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="text-lead font-semibold">What shipped</h3>
            <p className="mt-3 text-muted-foreground">
              <TextValue value={project.outcome} />
            </p>
          </div>
          <div>
            <h3 className="text-lead font-semibold">What I’d improve next</h3>
            <p className="mt-3 text-muted-foreground">
              <TextValue value={project.next} />
            </p>
          </div>
        </Reveal>
      </Block>

      {/* Prev / next */}
      <nav aria-label="More projects" className="border-t">
        <Grid className="container-content py-10">
          <div className={cn(contentClass, "grid gap-4 sm:grid-cols-2")}>
            {prev ? (
              <AdjacentLink direction="prev" href={`/work/${prev.slug}`} title={prev.title} />
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && <AdjacentLink direction="next" href={`/work/${next.slug}`} title={next.title} />}
          </div>
        </Grid>
      </nav>
    </article>
  );
}

function AdjacentLink({ direction, href, title }: { direction: "prev" | "next"; href: string; title: string }) {
  const isNext = direction === "next";
  return (
    <Link
      href={href}
      className={cn(
        "group flex min-h-11 flex-col gap-1 rounded-lg border p-5 transition-colors duration-(--duration-hover) hover:border-foreground",
        isNext && "sm:items-end sm:text-right",
      )}
    >
      <span className="inline-flex items-center gap-2 text-caption text-muted-foreground">
        {!isNext && <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />}
        {isNext ? "Next project" : "Previous project"}
        {isNext && <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />}
      </span>
      <span className="font-heading text-lead font-semibold tracking-tight">{title}</span>
    </Link>
  );
}

