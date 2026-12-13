"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}

// Filter the fictional concept gallery.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.classList.toggle("is-hidden", !shouldShow);
      card.setAttribute("aria-hidden", String(!shouldShow));
      card.tabIndex = shouldShow ? 0 : -1;
    });
  });
});

// Reveal content as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Demo form: validate locally, show the disclosure, and discard values.
const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

if (enquiryForm && formStatus) {
  const requiredFields = enquiryForm.querySelectorAll("[required]");

  requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      if (formStatus.classList.contains("is-error")) {
        formStatus.textContent = "Portfolio demo only. This form does not send or save information.";
        formStatus.classList.remove("is-error");
      }
    });
  });

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidField = null;
    requiredFields.forEach((field) => {
      const isValid = field.checkValidity();
      field.setAttribute("aria-invalid", String(!isValid));
      if (!isValid && !firstInvalidField) firstInvalidField = field;
    });

    if (firstInvalidField) {
      formStatus.textContent = "Please complete each required field using a valid email address and a message of at least 12 characters.";
      formStatus.classList.remove("is-success");
      formStatus.classList.add("is-error");
      firstInvalidField.focus();
      return;
    }

    enquiryForm.reset();
    requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
    formStatus.textContent = "This is a portfolio demonstration. No message was sent and no information was saved.";
    formStatus.classList.remove("is-error");
    formStatus.classList.add("is-success");
  });
}

// Interactive project preview modal.
const projectModal = document.querySelector("#project-modal");
const modalImage = document.querySelector(".modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalCategory = document.querySelector("#modal-category");
const modalDescription = document.querySelector("#modal-description");
const modalClose = document.querySelector(".modal-close");

let previousFocus = null;

const projectDescriptions = {
  "The quiet courtyard": "A calm courtyard concept combining natural stone, layered greenery and comfortable outdoor living.",
  "The weekend garden": "A welcoming family garden concept with a winding path and space to enjoy time outdoors.",
  "A softer escape": "A green retreat concept focused on lush foliage, peaceful corners and a relaxing atmosphere.",
  "Room for the morning sun": "A bright garden concept celebrating sunlight, beautiful planting and open outdoor spaces."
};

function openProject(card) {
  if (!projectModal || !modalImage || !modalTitle || !modalCategory || !modalDescription || !modalClose) return;

  const image = card.querySelector(".project-image img");
  const title = card.querySelector(".project-meta h3");
  const category = card.querySelector(".project-type");

  if (!image || !title || !category) return;

  previousFocus = card;
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modalTitle.textContent = title.textContent;
  modalCategory.textContent = category.textContent;
  modalDescription.textContent = projectDescriptions[title.textContent] || "An imagined Evergreen landscape concept.";

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject() {
  if (!projectModal || !projectModal.classList.contains("is-open")) return;

  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (modalImage) modalImage.removeAttribute("src");
  if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
}

projectCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-haspopup", "dialog");
  card.addEventListener("click", () => openProject(card));

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card);
    }
  });
});

if (projectModal) {
  const backdrop = projectModal.querySelector("[data-close-modal]");
  if (modalClose) modalClose.addEventListener("click", closeProject);
  if (backdrop) backdrop.addEventListener("click", closeProject);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProject();
  });
}

// Keep the footer year current.
const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
