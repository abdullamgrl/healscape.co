import type { ReactNode, SVGProps } from "react";
import type { SpecialityId } from "@/content/specialities";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** The HealScape mark: two leaves joined by an amber wave. */
export function LogoMark({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={(size * 28) / 32} viewBox="0 0 36 32" fill="none" aria-hidden="true" {...props}>
      <path d="M12 3C5.5 7.5 5.5 24.5 12 29C16.5 24.5 16.5 7.5 12 3Z" fill="#74D3A8" />
      <path d="M24 3C17.5 7.5 17.5 24.5 24 29C28.5 24.5 28.5 7.5 24 3Z" fill="#1F8A64" />
      <path
        d="M9.5 17.5C12.5 13 15.5 21 18 16.5C20.5 12 23.5 19.5 26.5 15"
        stroke="#F2B441"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

const specialityPaths: Record<SpecialityId, ReactNode> = {
  "cancer-care": (
    <>
      <path d="M9 3a3 3 0 0 1 6 0c0 3-2 6-3 8-1-2-3-5-3-8Z" />
      <path d="m10.5 11-4.5 10 3-1 2 2 2.5-6.5" />
      <path d="m13.5 11 4.5 10-3-1-2 2" />
    </>
  ),
  heart: (
    <>
      <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
      <path d="M3.2 12H8l1.5-3 3 6 1.5-3h6.8" />
    </>
  ),
  orthopaedics: (
    <path d="M17 10c.7-.7 1.7-1 2.8-.6a2.3 2.3 0 0 0 .2-4.2 2.3 2.3 0 0 0-4.2-.2c.4 1.1.1 2.1-.6 2.8l-8.4 8.4c-.7.7-1.7 1-2.8.6a2.3 2.3 0 0 0-.2 4.2 2.3 2.3 0 0 0 4.2.2c-.4-1.1-.1-2.1.6-2.8Z" />
  ),
  neuro: (
    <>
      <path d="M12 5a3 3 0 1 0-6 .1 4 4 0 0 0-2.5 5.8 4 4 0 0 0 .6 6.6A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 6 .1 4 4 0 0 1 2.5 5.8 4 4 0 0 1-.6 6.6A4 4 0 1 1 12 18Z" />
      <path d="M12 5v13" />
    </>
  ),
  "kidney-liver-digestive": (
    <>
      <path d="M7 3c-2.8 0-4 2.5-4 5.5S4.5 15 7 15c1.5 0 2-1 2-2.5S8 10 8 8.5 9 6 9 5s-.5-2-2-2Z" />
      <path d="M17 3c2.8 0 4 2.5 4 5.5S19.5 15 17 15c-1.5 0-2-1-2-2.5s1-2.5 1-4S15 6 15 5s.5-2 2-2Z" />
      <path d="M9 12.5c1 1 2 1.5 3 1.5s2-.5 3-1.5M12 14v7" />
    </>
  ),
  "womens-health": (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M12 14v7M9 18h6" />
    </>
  ),
  "wellness-ayurveda": (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
};

export function SpecialityIcon({ id, size = 20, ...props }: IconProps & { id: SpecialityId }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {specialityPaths[id]}
    </svg>
  );
}
