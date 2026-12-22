/*
 * Summit Roofing Co. — static export behavior.
 *
 * IMPORTANT (static export): this page has no server/backend, so the inquiry
 * form cannot save submissions to the Muse backend the way the live Muse
 * page does. Instead, on submit it validates the fields, shows a
 * confirmation, and prepares a mailto: email draft the visitor can send
 * from their own mail app. Nothing is transmitted or stored by this page.
 *
 * To receive inquiries at a real inbox, set INQUIRY_EMAIL below to the
 * business email address. To use a form service instead, replace the
 * submit handler with a POST to that service's endpoint.
 */
"use strict";

const INQUIRY_EMAIL = ""; // TODO: set to the real business email, e.g. "hello@yourroofingco.com"

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ── Service cards: preselect the service and jump to the form ── */

const inquirySection = document.getElementById("inquiry");
const serviceSelect = document.getElementById("inq-service");
const form = document.getElementById("inquiry-form");
const confirmation = document.getElementById("inquiry-confirmation");

document.querySelectorAll("[data-service]").forEach((card) => {
  card.addEventListener("click", () => {
    if (serviceSelect) serviceSelect.value = card.dataset.service;
    if (confirmation) confirmation.hidden = true;
    if (form) form.hidden = false;
    if (inquirySection) {
      inquirySection.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });
    }
  });
});

/* ── Testimonial slider ── */

(function initTestimonials() {
  const carousel = document.getElementById("testimonial-carousel");
  const track = document.getElementById("testimonial-track");
  const status = document.getElementById("testimonial-status");
  const dotsWrap = document.getElementById("testimonial-dots");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  if (!carousel || !track || !dotsWrap || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  const count = slides.length;
  let index = 0;
  let paused = false;
  let timer = null;
  let touchX = null;

  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
    dot.addEventListener("click", () => go(i));
    dotsWrap.appendChild(dot);
    return dot;
  });

  function render() {
    track.style.transform = "translateX(-" + index * 100 + "%)";
    slides.forEach((slide, i) => {
      if (i === index) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
    });
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    if (status) {
      const caption = slides[index].querySelector("figcaption");
      status.textContent =
        "Testimonial " + (index + 1) + " of " + count +
        (caption ? ": " + caption.textContent.trim() : "");
    }
  }

  function go(i) {
    index = ((i % count) + count) % count;
    render();
  }

  function startAuto() {
    stopAuto();
    if (reducedMotion.matches) return;
    timer = window.setInterval(() => {
      if (!paused) go(index + 1);
    }, 6000);
  }

  function stopAuto() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  }

  prevBtn.addEventListener("click", () => go(index - 1));
  nextBtn.addEventListener("click", () => go(index + 1));

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    }
  });

  carousel.addEventListener("mouseenter", () => { paused = true; });
  carousel.addEventListener("mouseleave", () => { paused = false; });
  carousel.addEventListener("focusin", () => { paused = true; });
  carousel.addEventListener("focusout", () => { paused = false; });

  carousel.addEventListener("touchstart", (event) => {
    touchX = event.touches[0] ? event.touches[0].clientX : null;
  }, { passive: true });

  carousel.addEventListener("touchend", (event) => {
    const end = event.changedTouches[0] ? event.changedTouches[0].clientX : undefined;
    if (touchX === null || end === undefined) return;
    if (end - touchX > 40) go(index - 1);
    else if (touchX - end > 40) go(index + 1);
    touchX = null;
  }, { passive: true });

  render();
  startAuto();
})();

/* ── Inquiry form (static: confirmation + mailto draft, no backend) ── */

(function initInquiryForm() {
  const nameInput = document.getElementById("inq-name");
  const contactInput = document.getElementById("inq-contact");
  const messageInput = document.getElementById("inq-message");
  const errorEl = document.getElementById("form-error");
  const confirmationTitle = document.getElementById("confirmation-title");
  const confirmationBody = document.getElementById("confirmation-body");
  const mailtoLink = document.getElementById("confirmation-mailto");
  const againBtn = document.getElementById("confirmation-again");
  if (!form || !nameInput || !contactInput || !serviceSelect || !messageInput) return;

  function showError(message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    const service = serviceSelect.value;
    const message = messageInput.value.trim();

    if (!name) {
      showError("Please add your name.");
      nameInput.focus();
      return;
    }
    if (contact.length < 3) {
      showError("Please add a phone number or email so we can reach you.");
      contactInput.focus();
      return;
    }
    showError("");

    // Compose the email draft. With INQUIRY_EMAIL left blank, the visitor's
    // mail app opens with an empty To: field they fill in themselves.
    const subject = "Roofing inquiry: " + service;
    const bodyLines = [
      "Name: " + name,
      "Phone or email: " + contact,
      "Service needed: " + service,
      "",
      message || "(No additional details provided.)",
    ];
    const mailto =
      "mailto:" + encodeURIComponent(INQUIRY_EMAIL) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bodyLines.join("\n"));

    if (mailtoLink) mailtoLink.href = mailto;
    if (confirmationTitle) {
      confirmationTitle.textContent = "Thanks, " + name + " — your inquiry is ready to send.";
    }
    if (confirmationBody) {
      confirmationBody.textContent =
        "This static page can’t save or send inquiries by itself, so nothing " +
        "has been submitted yet. Open the email draft to send your " +
        service.toLowerCase() + " request from your own mail app" +
        (INQUIRY_EMAIL ? "" : " (add the business email address in the To: field)") +
        ", or call (555) 010-ROOF. If water is actively coming in, calling is fastest.";
    }

    form.hidden = true;
    if (confirmation) confirmation.hidden = false;
    if (confirmationTitle) confirmationTitle.focus();
  });

  if (againBtn) {
    againBtn.addEventListener("click", () => {
      form.reset();
      serviceSelect.value = "Roof inspection";
      showError("");
      if (confirmation) confirmation.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
})();
