import type { SocialLink } from "@/db/schema";
import { socialIcons } from "./Icons";

export default function SocialIcons({ socials, className = "" }: { socials: SocialLink[]; className?: string }) {
  if (!socials.length) return null;
  return (
    <ul className={`social ${className}`} aria-label="Profiles">
      {socials.map((s) => {
        const Icon = socialIcons[s.platform.toLowerCase()] ?? socialIcons.link;
        return (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer" title={s.label} aria-label={s.label} className="pressable"><Icon aria-hidden="true" /></a>
          </li>
        );
      })}
    </ul>
  );
}
