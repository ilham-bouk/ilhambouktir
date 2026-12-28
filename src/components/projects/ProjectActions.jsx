import { ExternalLink, ShoppingBag } from "lucide-react";
import { socialIcons } from "../../lib/icons.js";
import Button from "../ui/Button.jsx";

export default function ProjectActions({
  project,
  size = "md",
  hasPrimary = true,
}) {
  const GitHub = socialIcons.github;

  const actions = [
    project.liveUrl && { href: project.liveUrl, label: "Live demo", Icon: ExternalLink },
    project.buyUrl && { href: project.buyUrl, label: "Buy on Gumroad", Icon: ShoppingBag },
    project.repoUrl && { href: project.repoUrl, label: "Code", Icon: GitHub },
  ].filter(Boolean);

  return (
    <>
      {actions.map(({ href, label, Icon }, i) => (
        <Button
          key={label}
          href={href}
          target="_blank"
          size={size}
          variant={hasPrimary && i === 0 ? "primary" : "secondary"}
          className="relative z-10"
        >
          <Icon aria-hidden="true" size={18} />
          {label}
          <span className="sr-only"> for {project.title}</span>
        </Button>
      ))}
    </>
  );
}