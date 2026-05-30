import type { ReactNode } from "react";

type PageHeroProps = {
  image: string;
  imageAlt: string;
  children: React.ReactNode;
  centered?: boolean;
  compact?: boolean;
  overlay?: "default" | "light" | "viking";
  className?: string;
};

export function PageHero({
  image,
  imageAlt,
  children,
  centered = false,
  compact = false,
  overlay = "default",
  className = "",
}: PageHeroProps) {
  const overlayClass =
    overlay === "light"
      ? "page-hero-overlay-light"
      : overlay === "viking"
        ? "page-hero-overlay-viking"
        : "page-hero-overlay";
  const paddingClass = compact
    ? "px-4 py-10 sm:px-6 sm:py-14 md:py-16"
    : "px-4 py-16 sm:px-6 sm:py-20 md:py-24";

  return (
    <section className={`page-hero relative bg-[var(--navy-deep)] ${className}`}>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className={`relative ${overlayClass}`}>
        <div
          className={`hero-content mx-auto max-w-6xl ${paddingClass} ${
            centered ? "text-center" : ""
          }`}
          role="img"
          aria-label={imageAlt}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
