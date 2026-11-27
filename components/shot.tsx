import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Shot as ShotType } from "@/content/projects";

type ShotProps = {
  shot: ShotType;
  /** next/image `sizes` hint for the layout slot this image fills */
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  /** Aspect ratio of the frame (desktop shots). Mobile shots are 9:19.5. */
  aspect?: string;
};

/** A screenshot in a neutral frame, or a marked placeholder when `src` is null. */
export function Shot({ shot, sizes, priority, className, imageClassName, aspect = "aspect-[16/10]" }: ShotProps) {
  const ratio = shot.device === "mobile" ? "aspect-[390/844]" : aspect;

  return (
    <div className={cn("relative overflow-hidden rounded-lg border bg-muted", ratio, className)}>
      {shot.src ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className={cn("object-cover object-top", imageClassName)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-accent-decorative/60 p-4 text-center">
          <ImageIcon className="size-6 text-muted-foreground" aria-hidden="true" />
          {/* role=img + label: the placeholder stands in for an image */}
          <p role="img" aria-label={shot.alt} className="max-w-xs text-caption text-muted-foreground">
            <strong className="font-semibold text-accent">TODO:</strong> {shot.alt.replace(/^TODO:\s*/, "")}
          </p>
        </div>
      )}
    </div>
  );
}
