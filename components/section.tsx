import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

/**
 * The site grid: 12 columns from md up. Labels live in cols 1–3,
 * everything else (headings, body, galleries, grids) starts at col 4.
 */
export function Grid({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("grid gap-x-8 gap-y-4 md:grid-cols-12", className)}>{children}</div>;
}
export const railClass = "md:col-span-3";
export const contentClass = "min-w-0 md:col-span-9 md:col-start-4";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

export function Section({ id, eyebrow, title, intro, className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("section-y border-t", className)}>
      <Grid className="container-content">
        <Reveal className={cn(railClass, "md:pt-3")}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <div className={contentClass}>
          <Reveal>
            <h2 id={headingId} className="text-h3 font-semibold md:text-h2">
              {title}
            </h2>
            {intro && <div className="mt-4 max-w-2xl text-lead text-muted-foreground">{intro}</div>}
          </Reveal>
          {children && <div className="mt-10 md:mt-14">{children}</div>}
        </div>
      </Grid>
    </section>
  );
}
