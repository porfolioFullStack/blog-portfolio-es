import { qsa } from "../utils/dom.js";

export const initNavbar = () => {
  const links = qsa(".site-nav a");
  if (!links.length) return;

  const current = window.location.pathname.split("/").pop() || "index.html";
  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
};
