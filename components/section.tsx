import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  children?: React.ReactNode;
};

/** Standard home-page section: 12-col grid, label in the left rail, content right. */
export function Section({ id, eyebrow, title, intro, className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("section-y border-t", className)}>
      <div className="container-content">
        <Reveal className="mb-10 grid gap-4 md:mb-14 md:grid-cols-12">
          <p className="eyebrow md:col-span-3 md:pt-3">{eyebrow}</p>
          <div className="md:col-span-9">
            <h2 id={headingId} className="text-h3 font-semibold md:text-h2">
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-2xl text-lead text-muted-foreground">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
