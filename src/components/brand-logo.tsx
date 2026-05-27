import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "light";
}) {
  const isLight = variant === "light";
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* TODO: replace inline SVG with client-provided logo asset */}
      <svg
        viewBox="0 0 32 32"
        className={cn("size-8", isLight ? "text-white" : "text-primary")}
        fill="currentColor"
        aria-hidden
      >
        <path d="M16 3c-3.2 0-5 1.7-7.5 1.7S4 3.4 3 5.1c-1.5 2.7-.5 7.4 1 11.4 1.4 3.8 3.3 8.4 5.6 11 .9 1 2 1.5 3 .6.7-.6 1.2-2 1.6-3.6.5-2 1-3.3 1.8-3.3.8 0 1.3 1.3 1.8 3.3.4 1.6.9 3 1.6 3.6 1 .9 2.1.4 3-.6 2.3-2.6 4.2-7.2 5.6-11 1.5-4 2.5-8.7 1-11.4-1-1.7-3-.4-5.5-.4S19.2 3 16 3z" />
      </svg>
      <div className="leading-tight">
        <div
          className={cn(
            "font-bold tracking-wide text-xl",
            isLight ? "text-white" : "text-primary",
          )}
        >
          {site.name.toUpperCase()}
        </div>
        <div
          className={cn(
            "text-[10px] tracking-[0.25em] -mt-0.5",
            isLight ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {site.tagline.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
