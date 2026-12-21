/**
 * The painted scene behind the home page headline: houseboat, hospital and Ayurvedic
 * treatment bed. It keeps its full width and sits on the bottom edge, so nothing at the sides
 * is ever cropped; the sky fades into the section colour when the section is taller. Phones
 * get their own composition. Mirrored on right-to-left pages so the text side stays clear.
 */
export function HeroPainting() {
  return (
    <picture>
      <source
        media="(max-width: 767px)"
        srcSet="/images/hero/kerala-phone.webp"
        width={760}
        height={1645}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- two art-directed crops, already compressed */}
      <img
        src="/images/hero/kerala-desktop.webp"
        alt=""
        width={1402}
        height={1200}
        fetchPriority="high"
        className="absolute inset-x-0 bottom-0 h-auto w-full max-w-none [mask-image:linear-gradient(transparent,#000_12%)] rtl:-scale-x-100"
      />
    </picture>
  );
}
