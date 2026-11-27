import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Grid, contentClass, railClass } from "@/components/section";
import { hero, site } from "@/content/site";
import profile from "@/public/profile.jpg";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-12 pb-section-sm md:pt-20 md:pb-section">
      <Grid className="container-content gap-y-8">
        <div className={railClass}>
          <Image
            src={profile}
            alt="Portrait of Andrés Giraldo"
            placeholder="blur"
            priority
            sizes="(min-width: 768px) 128px, 88px"
            className="size-22 rounded-full border object-cover md:size-32"
          />
        </div>

        <div className={contentClass}>
          <p className="eyebrow">
            {site.name} · {site.role}
          </p>
          <h1 id="hero-heading" className="mt-5 text-h1-mobile font-bold sm:text-h2 lg:text-display">
            {hero.headlineLines.map((line, i) => (
              <Fragment key={line}>
                {/* the break opportunity sits between the nowrap spans */}
                {i > 0 && " "}
                <span className="whitespace-nowrap">{line}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{hero.subline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#work">
                View work
                <ArrowDown aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#contact">
                Get in touch
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <dl className="mt-14 grid gap-6 border-t pt-6 sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-caption text-muted-foreground">{fact.label}</dt>
                <dd className="font-heading text-h3 font-semibold tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Grid>
    </section>
  );
}
