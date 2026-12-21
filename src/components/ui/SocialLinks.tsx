import { socialLinks, type SocialId } from "@/content/site";

const brands: Record<SocialId, { name: string; icon: React.ReactNode }> = {
  instagram: {
    name: "Instagram",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  facebook: {
    name: "Facebook",
    icon: <path fill="currentColor" d="M13.7 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.8V13h2.7v8z" />,
  },
  linkedin: {
    name: "LinkedIn",
    icon: <path fill="currentColor" d="M4 9h3.5v11H4zM5.75 3.8a2 2 0 1 1 0 4 2 2 0 0 1 0-4M9.7 9H13v1.5c.5-.9 1.7-1.8 3.4-1.8 3.4 0 4.1 2.2 4.1 5.2V20H17v-5.4c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H9.7z" />,
  },
  youtube: {
    name: "YouTube",
    icon: <path fill="currentColor" fillRule="evenodd" d="M12 5c-6 0-8.2.3-8.9 1.2C2.300 7.200 2.200 9.500 2.200 12s.1 4.800.9 5.800C3.800 18.700 6 19 12 19s8.200-.3 8.900-1.200c.8-1 .9-3.300.9-5.800s-.1-4.800-.9-5.800C20.200 5.300 18 5 12 5m-2 4 5.200 3L10 15z" />,
  },
};

/** Icons for the pages filled in under `social` in content/site.ts; nothing when there are none. */
export function SocialLinks({ label }: { label: string }) {
  const links = socialLinks();
  if (links.length === 0) return null;
  return (
    <ul aria-label={label} className="flex gap-2.5">
      {links.map(({ id, href }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={brands[id].name}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#cfe3da]/25 text-[#cfe3da] transition-colors hover:border-[#f2b441] hover:text-[#f2b441]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
              {brands[id].icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
