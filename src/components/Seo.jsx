import { useEffect } from "react";
import { site } from "../data/site.js";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  const created = !el;
  if (created) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);

  return () => {
    if (created) el.remove();
    else if (previous !== null) el.setAttribute("content", previous);
  };
}

export default function Seo({ title, description, image, noindex = false }) {
  useEffect(() => {
    const previousTitle = document.title;
    const fullTitle = `${title} | ${site.name}`;
    document.title = fullTitle;

    const undo = [
      setMeta("property", "og:title", fullTitle),
      setMeta("name", "twitter:title", fullTitle),
    ];
    if (description) {
      undo.push(setMeta("name", "description", description));
      undo.push(setMeta("property", "og:description", description));
      undo.push(setMeta("name", "twitter:description", description));
    }
    if (image) {
      const url = new URL(image, window.location.origin).href;
      undo.push(setMeta("property", "og:image", url));
      undo.push(setMeta("name", "twitter:image", url));
    }
    if (noindex) undo.push(setMeta("name", "robots", "noindex"));

    return () => {
      document.title = previousTitle;
      undo.forEach((fn) => fn());
    };
  }, [title, description, image, noindex]);

  return null;
}