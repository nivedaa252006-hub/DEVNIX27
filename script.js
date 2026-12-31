// Devnix site interactions (no libraries)
document.documentElement.classList.add("js");
const PHONE = "916382038837", EMAIL = "devnix257@gmail.com";

const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
const setMenu = (open) => { menu.setAttribute("aria-expanded", open); nav.classList.toggle("open", open); };
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });

document.getElementById("year").textContent = new Date().getFullYear();

const work = document.getElementById("work");
if (work && window.PROJECTS) {
  const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text || "", className: cls || "" });
  const SERVICES = {
    logo: ["Logo Designing", "Logo concepts, colour, typography and basic brand guidelines."],
    web: ["Website Design", "Business and portfolio websites that are fast, accessible and mobile-first."],
    uiux: ["UI/UX Designing", "User flows, wireframes, prototypes and interface screens."],
    video: ["Video Editing", "Reels, promo and event videos with titles and captions."],
    social: ["Social Media Design", "Post and story templates, offers and campaign sets."],
    poster: ["Poster Designing", "Event and promotion posters, ready for print or screen."],
    branding: ["Branding", "Visual style, branded templates and digital content."]
  };
  // Closing tile: fills the rest of the last row and links to an enquiry
  const tile = (filter, count) => {
    const [service, detail] = SERVICES[filter] || ["", "Tell us what you need and we will plan it with you."];
    const box = el("div", "", "next");
    box.style.setProperty("--wide", 3 - (count % 3));
    box.style.setProperty("--mid", 2 - (count % 2));
    const link = el("a", service ? "Enquire about " + service : "Start your project", "btn");
    link.href = "contact.html" + (service ? "?service=" + filter : "") + "#enquiry";
    box.append(el("h3", service || "Have a project in mind?"), el("p", detail), link);
    return box;
  };
  const render = (filter) => {
    let list = PROJECTS.filter((p) => filter === "all" || p.category === filter);
    const limit = +work.dataset.limit;
    if (limit) list = list.slice(0, limit);
    work.replaceChildren(...list.map((p) => {
      const card = el("article"), art = el("div", "", "art");
      art.append(Object.assign(el("img"), { src: p.image, alt: p.title, loading: "lazy", width: 1200, height: 900 }));
      card.append(art, el("h3", p.title), el("p", p.note));
      return card;
    }));
    if (!limit) work.append(tile(filter, list.length));
  };
  render("all");
  const buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach((b) => b.addEventListener("click", () => {
    buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
    render(b.dataset.filter);
  }));
}

const form = document.getElementById("contactForm");
if (form) {
  const wanted = new URLSearchParams(location.search).get("service");
  if ([...form.service.options].some((o) => o.value === wanted)) form.service.value = wanted;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    for (const f of [form.elements.name, form.message]) f.value = f.value.trim();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value, service = form.service.selectedOptions[0].text;
    const body = `Hello Devnix, I'd like to enquire about a project.\n\nName: ${name}\nEmail: ${form.email.value}\nService: ${service}\n\nProject details:\n${form.message.value}`;
    const viaMail = e.submitter && e.submitter.value === "mail";
    const url = viaMail
      ? `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry: " + service)}&body=${encodeURIComponent(body)}`
      : `https://wa.me/${PHONE}?text=${encodeURIComponent(body)}`;
    const link = Object.assign(document.createElement("a"), { href: url, textContent: "Open it here", target: viaMail ? "_self" : "_blank", rel: "noopener noreferrer" });
    document.getElementById("status").replaceChildren(`Your message is ready. Press send in ${viaMail ? "your email app" : "WhatsApp"}. Didn't open? `, link);
    link.click();
  });
}
