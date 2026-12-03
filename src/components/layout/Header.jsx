import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { site } from "../../data/site.js";
import useScrollSpy from "../../hooks/useScrollSpy.js";
import Button from "../ui/Button.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "blogs", label: "Blogs" },
];

const sectionIds = ["home", ...navLinks.map((l) => l.id), "contact"];

const hashTo = (id) => ({ pathname: "/", hash: `#${id}` });

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const active = useScrollSpy(sectionIds, isHome);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const linkClass = (id) => {
    const current = isHome && active === id;
    return `relative font-semibold transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-brand after:transition-all after:duration-500 hover:text-link hover:after:w-full dark:after:bg-brand-light ${
      current ? "text-link after:w-full" : "after:w-0"
    }`;
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur"
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-semibold tracking-wide">
          {site.shortName}
          <span className="text-link">.</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          {/* Desktop */}
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-8">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    to={hashTo(id)}
                    className={linkClass(id)}
                    aria-current={isHome && active === id ? "location" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button to={hashTo("contact")} size="sm">
              Let&rsquo;s talk
            </Button>
          </nav>

          <ThemeToggle />

          {/* Mobile */}
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className="grid size-10 cursor-pointer place-items-center rounded-md md:hidden"
          >
            {open ? (
              <X aria-hidden="true" size={26} />
            ) : (
              <Menu aria-hidden="true" size={26} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border bg-bg shadow-lg md:hidden"
        >
          <ul className="container-x flex flex-col gap-1 py-4">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <Link
                  to={hashTo(id)}
                  onClick={close}
                  aria-current={isHome && active === id ? "location" : undefined}
                  className={`block rounded-md px-3 py-3 text-lg font-semibold hover:bg-surface ${
                    isHome && active === id ? "text-link" : ""
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button
                to={hashTo("contact")}
                onClick={close}
                className="w-full"
              >
                Let&rsquo;s talk
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}