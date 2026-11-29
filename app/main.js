// main.js — STATNUSA router and boot. Hash routes only; no network, no framework.
// Routes: #/ (home), #/economy, #/people, #/labour, #/prices, #/provinces, #/compare, #/about.

import { homeView, economyView, peopleView, labourView, pricesView, provincesView, compareView, aboutView } from "./views.js";

const ROUTES = [
  { path: "", label: "Beranda", view: homeView, title: "STATNUSA — Portal Statistik Nasional Indonesia" },
  { path: "economy", label: "Ekonomi", view: economyView, title: "Ekonomi — STATNUSA" },
  { path: "people", label: "Penduduk", view: peopleView, title: "Penduduk — STATNUSA" },
  { path: "labour", label: "Ketenagakerjaan", view: labourView, title: "Ketenagakerjaan — STATNUSA" },
  { path: "prices", label: "Harga", view: pricesView, title: "Harga — STATNUSA" },
  { path: "provinces", label: "Provinsi", view: provincesView, title: "Provinsi — STATNUSA" },
  { path: "compare", label: "Perbandingan", view: compareView, title: "Perbandingan Provinsi — STATNUSA" },
  { path: "about", label: "Sumber & Metode", view: aboutView, title: "Sumber & Metode — STATNUSA" },
];

const app = document.getElementById("app");
const nav = document.getElementById("main-nav");
const menuBtn = document.getElementById("menu-btn");

for (const route of ROUTES) {
  const a = document.createElement("a");
  a.href = "#/" + route.path;
  a.textContent = route.label;
  a.dataset.route = route.path;
  nav.appendChild(a);
}

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

function currentPath() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES.some((r) => r.path === hash) ? hash : "";
}

function render() {
  const path = currentPath();
  const route = ROUTES.find((r) => r.path === path) || ROUTES[0];
  document.title = route.title;
  for (const link of nav.querySelectorAll("a")) {
    const active = link.dataset.route === path;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  app.replaceChildren(route.view());
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
