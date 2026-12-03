// Page behaviour. Everything works without it: the menu is <details>, stages are open <details>, the bar is visible.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 768px)");

// Header: hairline after the first scroll (concept 8.1)
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu: close after choosing a section, on Escape and on wider screens
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.removeAttribute("open");
      menu.querySelector("summary")?.focus();
    }
  });
  menu.addEventListener("toggle", () => document.documentElement.classList.toggle("menu-open", menu.open));
}

// Stages: accordion on phones, always open on wider screens (concept 8.4)
const stages = [...document.querySelectorAll<HTMLDetailsElement>("[data-stage]")];
const syncStages = () => stages.forEach((d, i) => { d.open = desktop.matches ? true : i === 0; });
syncStages();
desktop.addEventListener("change", syncStages);
stages.forEach((d) => d.querySelector("summary")?.addEventListener("click", (e) => { if (desktop.matches) e.preventDefault(); }));

// Effect 1 (portrait wall) is pure CSS in Hero.astro.

// Effect 2: the branch draws itself when it enters the screen
const branch = document.querySelector<HTMLElement>("[data-branch]");
if (branch) {
  if (reduce || !("IntersectionObserver" in window)) {
    branch.classList.add("is-drawn");
  } else {
    branch.classList.add("is-pending");
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        branch.classList.remove("is-pending");
        branch.classList.add("is-drawn");
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(branch);
  }
}

// Effect 4: bottom contact bar slides in once the first screen is gone (phones only, CSS hides it from 768px)
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { rootMargin: "0px 0px -35% 0px" }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }, { threshold: 0.2 }).observe(contacts);
} else if (bar) {
  bar.classList.add("is-shown");
}
