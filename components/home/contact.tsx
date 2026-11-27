import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site } from "@/content/site";

const links = [
  { label: "LinkedIn", href: site.links.linkedin, external: true },
  { label: "GitHub", href: site.links.github, external: true },
  { label: "Download résumé", href: site.resume, external: false },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s work together."
      intro="Email is the fastest way to reach me. I work remotely from Colombia, overlapping Pacific Time."
    >
      <Reveal>
        <a
          href={`mailto:${site.email}`}
          className="group inline-flex min-h-11 items-center gap-3 font-heading text-lead font-semibold tracking-tight break-all transition-colors duration-(--duration-hover) hover:text-accent sm:text-h3"
        >
          <Mail aria-hidden="true" className="size-6 shrink-0 text-accent" />
          <span className="underline decoration-accent-decorative decoration-2 underline-offset-8">{site.email}</span>
        </a>

        <ul className="mt-10 flex flex-col border-t sm:flex-row sm:border-t-0 sm:gap-8">
          {links.map((link) => (
            <li key={link.label} className="border-b sm:border-b-0">
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
                className="group inline-flex min-h-12 w-full items-center justify-between gap-2 font-medium transition-colors duration-(--duration-hover) hover:text-accent sm:w-auto"
              >
                {link.label}
                {link.external ? (
                  <>
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-(--duration-hover) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                ) : (
                  <Download aria-hidden="true" className="size-4" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
