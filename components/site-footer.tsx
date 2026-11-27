import { site } from "@/content/site";

const footerLinks = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
  { label: "Résumé", href: site.resume },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-content flex flex-col gap-4 py-8 text-caption text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}</p>
        <ul className="-mx-2 flex flex-wrap items-center">
          {footerLinks.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center px-2 underline-offset-4 transition-colors duration-(--duration-hover) hover:text-foreground hover:underline"
                >
                  {link.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
