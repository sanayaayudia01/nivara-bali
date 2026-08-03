import Image from "next/image";

import { SCENE_PARTICLES } from "@/lib/motion/scene-particles";
import { cn } from "@/lib/utils";

interface CinematicSceneProps {
  image: string;
  /** Required, not defaulted to "" — every destination photo gets real,
   * descriptive alt text (product ask), never treated as decorative. */
  alt: string;
  /** Whether the photo has open water prominent enough to warrant the
   * water-shimmer layer — "where appropriate," not on every destination. */
  hasWater?: boolean;
  /**
   * "card" — the Explore Bali grid tile. Several of these can be on screen
   * at once, so only the Ken Burns zoom runs; anything more would be both
   * imperceptible at thumbnail size and wasteful with 5-6 running together.
   *
   * "banner" — a destination hub page's own full-width photo, the only
   * animated scene on that page, so it gets the full treatment: drift,
   * sunlight, clouds, particles, and (when hasWater) a shimmer layer.
   */
  variant: "card" | "banner";
  /** Only the first/above-the-fold scene on a page should skip lazy
   * loading — matches next/image's own priority contract. */
  priority?: boolean;
  className?: string;
}

/**
 * A single destination's living cinematic scene (product ask — replace
 * static destination imagery with something that feels alive, on the
 * Explore Bali cards and each destination hub page — never on individual
 * activity cards or Custom Itinerary, which stay the image-free
 * EditorialCard treatment).
 *
 * Every layer is CSS-only (transform/opacity, GPU-composited) and always
 * renders the same DOM on server and client — prefers-reduced-motion is
 * handled by the `@media (prefers-reduced-motion: reduce)` rule in
 * globals.css, not a React branch on the hook (see HeroExperience for why
 * that distinction matters: the hook resolves differently server vs.
 * client and produces a genuine hydration mismatch otherwise).
 */
export function CinematicScene({
  image,
  alt,
  hasWater = false,
  variant,
  priority = false,
  className,
}: CinematicSceneProps) {
  const isBanner = variant === "banner";

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn(
          "relative h-full w-full",
          isBanner ? "animate-scene-drift" : "animate-scene-zoom"
        )}
      >
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes={
            isBanner ? "100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="photo-grade object-cover"
        />
      </div>

      {isBanner && (
        <>
          {/* Soft moving clouds — a blurred wash drifting across the sky
              portion of the frame. */}
          <div
            aria-hidden="true"
            className="animate-scene-clouds absolute inset-x-0 top-0 h-1/2 opacity-0"
            style={{
              background: "linear-gradient(to bottom, hsl(var(--paper) / 0.6), transparent 70%)",
              mixBlendMode: "screen",
              filter: "blur(20px)",
            }}
          />

          {/* Warm sunlight shifting naturally. */}
          <div
            aria-hidden="true"
            className="animate-scene-sunlight absolute inset-0 opacity-0"
            style={{
              background: "radial-gradient(circle, hsl(var(--gold) / 0.5), transparent 60%)",
              mixBlendMode: "soft-light",
            }}
          />

          {hasWater && (
            <div
              aria-hidden="true"
              className="animate-scene-water absolute inset-x-[-10%] bottom-0 h-1/3 opacity-0"
              style={{
                background:
                  "linear-gradient(100deg, transparent 30%, hsl(0 0% 100% / 0.5) 50%, transparent 70%)",
                mixBlendMode: "overlay",
              }}
            />
          )}

          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            {SCENE_PARTICLES.map((particle, i) => (
              <span
                key={i}
                className="animate-scene-particle absolute rounded-full bg-paper opacity-0 blur-[1px]"
                style={
                  {
                    left: particle.left,
                    top: particle.top,
                    width: particle.size,
                    height: particle.size,
                    animationDuration: `${particle.duration}s`,
                    animationDelay: `${particle.delay}s`,
                    "--particle-drift-x": `${particle.driftX}px`,
                    "--particle-opacity": particle.opacity,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
