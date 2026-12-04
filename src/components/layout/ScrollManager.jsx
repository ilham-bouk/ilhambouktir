import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

export default function ScrollManager() {
  const location = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (location.hash) {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* ignore */
      }

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
        return;
      }
    }

    if (navType === "POP") return;

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location, navType]);

  return null;
}