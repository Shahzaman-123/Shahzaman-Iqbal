import { useEffect, useState } from "react";

// Real URL routing (12 Dec 2026). Every page has its own clean path —
// /, /book, /blog, /blog/<slug> — so refresh stays on the same page,
// deep links work, and back/forward behave like real software.
// In-page section anchors (/#portfolio etc.) stay hash anchors on home.
// Old shared hash links (#/book, #/blog/<slug>) are redirected to the
// clean path on load, so previously shared links keep working.

export function parseRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { name: "home" };
  if (path === "/book") return { name: "book" };
  if (path === "/blog") return { name: "blog" };
  const article = path.match(/^\/blog\/([\w-]+)$/);
  if (article) return { name: "article", slug: article[1] };
  return { name: "notfound", path };
}

const NAV_EVENT = "app:navigate";

export function navigate(to) {
  if (window.location.pathname + window.location.hash === to) return;
  window.history.pushState(null, "", to);
  window.dispatchEvent(new Event(NAV_EVENT));
}

// Old hash-route links shared before clean URLs existed.
export function redirectLegacyHash() {
  const { pathname, hash } = window.location;
  if (pathname !== "/" || !hash) return;
  const article = hash.match(/^#\/blog\/([\w-]+)/);
  if (article) {
    window.history.replaceState(null, "", `/blog/${article[1]}`);
  } else if (hash === "#/book" || hash === "#book") {
    window.history.replaceState(null, "", "/book");
  } else if (hash === "#/blog" || hash === "#blog") {
    window.history.replaceState(null, "", "/blog");
  }
  // Anything else (#portfolio, #certificates, ...) is a home section
  // anchor — leave it; App scrolls to it after render.
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener("popstate", onChange);
    window.addEventListener(NAV_EVENT, onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      window.removeEventListener(NAV_EVENT, onChange);
    };
  }, []);

  return route;
}

// Click handler for internal links: real href for share/copy/middle-click,
// client-side navigation for a normal click.
export function linkProps(to) {
  return {
    href: to,
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      navigate(to);
    },
  };
}
