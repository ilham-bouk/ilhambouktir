import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaFigma,
         FaGithub, FaLinkedinIn, FaDev, FaCodepen, FaXTwitter } from "react-icons/fa6";
import { SiTailwindcss, SiVite, SiReactrouter } from "react-icons/si";
import { Accessibility, Gauge, Search, BookOpen,
         Store, ShoppingCart, LayoutDashboard, PenTool } from "lucide-react";

export const techIcons = {
  react: FaReact, js: FaJs, html: FaHtml5, css: FaCss3Alt,
  git: FaGitAlt, figma: FaFigma,
  tailwind: SiTailwindcss, vite: SiVite, router: SiReactrouter,
  a11y: Accessibility, speed: Gauge, seo: Search, docs: BookOpen,
};

export const socialIcons = {
  github: FaGithub, linkedin: FaLinkedinIn, dev: FaDev,
  codepen: FaCodepen, x: FaXTwitter,
};

export const serviceIcons = {
  store: Store, cart: ShoppingCart, layout: LayoutDashboard, figma: PenTool,
};