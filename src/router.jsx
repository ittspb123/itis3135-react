import { useEffect, useState } from "react";

/*
  A tiny router, so the site needs no extra packages.
  - usePath() tells a component which page address is showing.
  - <Link> changes pages without reloading the whole site.
  - The browser Back and Forward buttons keep working.
*/

const PAGE_CHANGED = "pagechanged";

// Goes to a new address inside the site without a full page reload
export function navigate(to) {
  if (to !== window.location.pathname) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new Event(PAGE_CHANGED));
  }
}

// The current address, e.g. "/" or "/about". Updates when the page changes.
export function usePath() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update); // Back / Forward buttons
    window.addEventListener(PAGE_CHANGED, update); // our <Link> clicks
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(PAGE_CHANGED, update);
    };
  }, []);

  return path;
}

// A normal <a> link that switches pages inside React instead of reloading.
// Ctrl/Cmd-click and middle-click still open a new tab like any link.
export function Link({ to, children, ...rest }) {
  function handleClick(event) {
    const newTab = event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey;
    if (!newTab) {
      event.preventDefault();
      navigate(to);
    }
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
