import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";

// TEMPORARY (Phase 2 review): token specimen + empty section anchors.
// Replaced with real sections in Phase 3.

const swatches = [
  ["background", "bg-background"],
  ["surface", "bg-surface"],
  ["muted", "bg-muted"],
  ["muted-foreground", "bg-muted-foreground"],
  ["foreground", "bg-foreground"],
  ["border", "bg-border"],
  ["accent", "bg-accent"],
  ["accent-decorative", "bg-accent-decorative"],
] as const;

export default function Home() {
  return (
    <>
      <section className="section-y">
        <div className="container-content">
          <p className="eyebrow">Design system · Phase 2 preview</p>
          <h1 className="mt-6 max-w-4xl text-h2 font-bold sm:text-display">UI/UX &amp; Product Designer who ships.</h1>
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">
            Type scale 14 / 16 / 20 / 28 / 40 / 56 — Archivo for headings, Space Grotesk for body. Body copy sits at 16px with a
            1.6 line-height.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Text link</Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge>Product design</Badge>
            <Badge variant="outline">AI UX</Badge>
            <Badge variant="accent">Accent</Badge>
          </div>
        </div>
      </section>

      <Section id="work" eyebrow="01 — Tokens" title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <li key={name} className="text-caption">
              <div className={`h-20 rounded-md border ${cls}`} />
              <p className="mt-2 font-medium">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" eyebrow="02 — Type" title="Heading 2 · 40px">
        <h3 className="text-h3 font-semibold">Heading 3 · 28px</h3>
        <p className="mt-4 text-lead">Lead · 20px</p>
        <p className="mt-2">Body · 16px. The quick brown fox jumps over the lazy dog.</p>
        <p className="mt-2 text-caption text-muted-foreground">Caption · 14px</p>
      </Section>

      <Section id="contact" eyebrow="03 — Contact" title="Section anchor" intro="Sections fill in during Phase 3." />
    </>
  );
}
