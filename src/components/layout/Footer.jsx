import { Mail } from "lucide-react";
import { site } from "../../data/site.js";
import SocialLinks from "../ui/SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-x">
        <div className="flex flex-col items-center gap-10 py-12 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="max-w-md">
            <p className="mb-3 text-2xl font-bold tracking-wide">
              {site.name.toUpperCase()}
            </p>
            <p className="text-white/70">{site.footerText}</p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-end">
            <p className="text-xl font-bold">Find me online</p>
            <SocialLinks
              linkClassName="text-white hover:text-brand-light"
              className="flex-wrap justify-center"
            />
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-white/80 underline-offset-4 hover:text-brand-light hover:underline"
            >
              <Mail aria-hidden="true" size={18} />
              {site.email}
            </a>
          </div>
        </div>

        <p className="border-t border-white/20 py-5 text-center text-sm text-white/70">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}