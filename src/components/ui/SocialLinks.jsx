import { site } from "../../data/site.js";
import { socialIcons } from "../../lib/icons.js";

export default function SocialLinks({ className = "", linkClassName = "" }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {site.socials.map(({ id, label, url }) => {
        const Icon = socialIcons[id];
        return (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className={`grid size-11 place-items-center rounded-full transition duration-300 hover:-translate-y-1 hover:scale-110 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${linkClassName}`}
            >
              <Icon aria-hidden="true" size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}