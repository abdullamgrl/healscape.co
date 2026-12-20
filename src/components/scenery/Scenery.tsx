import { careBanner, dawnScene, nightScene, sceneDefs } from "./markup";

/*
 * The site's Kerala illustrations. The markup is our own static SVG (see markup.ts), so
 * setting it as HTML is safe. Scenes are mirrored on right-to-left pages so the text side
 * stays clear.
 */

/** Shared shapes and gradients. Rendered once by the site layout, before any scene. */
export function SceneDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none absolute"
      dangerouslySetInnerHTML={{ __html: `<defs>${sceneDefs}</defs>` }}
    />
  );
}

/**
 * Dawn on the backwaters: fishing net, houseboat, palms. "wide" fills a hero behind the text
 * (anchored to the bottom, cropping the sides on narrow screens); "crop" is a framed close-up
 * shown under the text on phones.
 */
export function DawnScene({
  variant,
  className = "",
}: {
  variant: "wide" | "crop";
  className?: string;
}) {
  const wide = variant === "wide";
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={wide ? "-320 0 1920 780" : "360 270 800 510"}
      preserveAspectRatio={wide ? "xMidYMax slice" : "xMidYMid meet"}
      className={`rtl:-scale-x-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: dawnScene }}
    />
  );
}

/** A hospital's heartbeat line flowing into a river that ends in an uruli of flowers. */
export function CareBanner({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 1152 320"
      className={`h-auto w-full rtl:-scale-x-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: careBanner }}
    />
  );
}

/** Night on the backwaters: moon, stars, fishing nets, palms and fireflies. */
export function NightScene({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-640 0 1920 470"
      preserveAspectRatio="xMaxYMax slice"
      className={`rtl:-scale-x-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: nightScene }}
    />
  );
}
