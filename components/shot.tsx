import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SHOW_TODOS, type Shot as ShotType } from "@/content/projects";

type ShotProps = {
  shot: ShotType;
  /** next/image `sizes` hint for the layout slot this image fills */
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  /** Aspect ratio of the frame (desktop shots). Mobile shots are 9:19.5. */
  aspect?: string;
  /**
   * Production fallback when there's no image yet: a typographic cover with
   * this text. Without it, a missing image renders nothing in production.
   */
  fallback?: string;
};

/** A screenshot in a neutral frame; a TODO placeholder (dev) or fallback (prod) when `src` is null. */
export function Shot({ shot, sizes, priority, className, imageClassName, aspect = "aspect-[16/10]", fallback }: ShotProps) {
  const ratio = shot.device === "mobile" ? "aspect-[390/844]" : aspect;
  const frame = cn("relative overflow-hidden rounded-lg border bg-muted", ratio, className);

  if (shot.src) {
    return (
      <div className={frame}>
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className={cn("object-cover object-top", imageClassName)}
        />
      </div>
    );
  }

  if (SHOW_TODOS) {
    return (
      <div className={frame}>
        <div
          role="img"
          aria-label={shot.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-accent-decorative/60 p-4 text-center"
        >
          <ImageIcon className="size-6 text-muted-foreground" aria-hidden="true" />
          <p className="max-w-xs text-caption text-muted-foreground" aria-hidden="true">
            <strong className="font-semibold text-accent">TODO:</strong> {shot.alt.replace(/^TODO:\s*/, "")}
          </p>
        </div>
      </div>
    );
  }

  if (!fallback) return null;

  // Decorative typographic cover; the card's heading already names the project.
  return (
    <div className={cn(frame, "flex items-end p-6 md:p-8")} aria-hidden="true">
      <span aria-hidden="true" className="absolute top-6 left-6 size-2 rounded-full bg-accent-decorative md:top-8 md:left-8" />
      <span className="font-heading text-h3 font-bold tracking-tight text-foreground/80 md:text-h2">{fallback}</span>
    </div>
  );
}
