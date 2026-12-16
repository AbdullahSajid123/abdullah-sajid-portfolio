// Add your email and profile URLs here when you have them.
const portfolioConfig = {
  email: "",
  social: {
    github: "",
    linkedin: "",
    instagram: ""
  },
  projects: {
    studyPlanner: { github: "", demo: "" },
    studentProfile: { github: "", demo: "" },
    studyTracker: { github: "", demo: "" }
  }
};

const isExternalUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

document.querySelectorAll("[data-social]").forEach((link) => {
  const url = portfolioConfig.social[link.dataset.social];
  if (isExternalUrl(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = false;
  }
});

document.querySelectorAll("[data-project]").forEach((container) => {
  const project = portfolioConfig.projects[container.dataset.project];
  if (!project) return;

  [["github", "View source"], ["demo", "Live demo"]].forEach(([key, label]) => {
    if (!isExternalUrl(project[key])) return;
    const link = document.createElement("a");
    link.href = project[key];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${label} ↗`;
    container.append(link);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
};

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const roleElement = document.querySelector(".typed-role");
const roles = ["HTML and CSS basics", "simple JavaScript", "learning by building"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  const typeNext = () => {
    const currentRole = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    roleElement.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeNext, 350);
      return;
    }

    if (characterIndex === roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeNext, 1800);
      return;
    }

    window.setTimeout(typeNext, deleting ? 38 : 65);
  };

  window.setTimeout(typeNext, 1800);
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const backToTop = document.querySelector(".back-to-top-float");
const updateBackToTop = () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 560);
};
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });
});

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const contactEmail = document.querySelector(".contact-email");
if (portfolioConfig.email.trim()) {
  const emailLink = document.createElement("a");
  emailLink.className = "contact-email";
  emailLink.href = `mailto:${portfolioConfig.email.trim()}`;
  emailLink.textContent = portfolioConfig.email.trim();
  contactEmail.replaceWith(emailLink);
  formNote.textContent = "This opens your email app — no data is stored on this site.";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  if (!portfolioConfig.email.trim()) {
    formNote.textContent = "Add your email address in script.js before using the contact form.";
    return;
  }

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(formData.get("subject"));
  const body = encodeURIComponent(
    `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`
  );
  formNote.textContent = "Your email app should open with the message ready to send.";
  window.location.href = `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
