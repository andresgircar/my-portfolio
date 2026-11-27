import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";
import { navItems, site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container-content flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2 rounded-sm font-heading text-body font-semibold tracking-tight"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-accent-decorative" />
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-caption font-medium text-muted-foreground transition-colors duration-(--duration-hover) hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="secondary" size="sm" className="ml-1 hidden sm:inline-flex">
            <a href={site.resume} download>
              <Download aria-hidden="true" />
              Download résumé
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
