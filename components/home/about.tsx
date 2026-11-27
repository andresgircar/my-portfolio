import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { education, site, skills } from "@/content/site";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Hi, I’m Andrés."
      intro={
        <div className="space-y-4">
          <p>
            I’ve been designing since 2019 and I’m the founder of{" "}
            <a
              href={site.links.krealab}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Krea Lab
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <p>I work daily with US dental and healthcare clients on conversion-focused websites, landing pages and product UI.</p>
          <p>
            I use AI tools like Lovable, Google Stitch and Claude to explore ideas faster, then refine the details by hand, in Figma
            and in code.
          </p>
        </div>
      }
    >
      <Reveal>
        <h3 className="eyebrow">Skills</h3>
        <dl className="mt-6 grid gap-x-8 gap-y-8 border-t pt-6 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-heading text-lead font-semibold tracking-tight">{s.group}</dt>
              <dd className="mt-2 text-muted-foreground">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mt-14">
        <h3 className="eyebrow">Education</h3>
        <ul className="mt-6 border-t">
          {education.map((e) => (
            <li key={e.title} className="grid gap-1 border-b py-4 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <p className="font-medium">{e.title}</p>
                {"detail" in e && <p className="mt-1 text-caption text-muted-foreground">{e.detail}</p>}
              </div>
              <p className="text-muted-foreground sm:text-right">{e.school}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
