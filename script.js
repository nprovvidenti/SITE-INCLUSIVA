(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");
  var backToTop = document.querySelector(".back-to-top");
  var yearEl = document.getElementById("year");
  var contactForm = document.getElementById("contact-form");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function t(key) {
    return window.InclusivaI18n ? window.InclusivaI18n.t(key) : key;
  }

  function field(id) {
    var el = document.getElementById(id);
    if (!el || !el.value) return "";
    if (el.tagName === "SELECT") {
      var opt = el.options[el.selectedIndex];
      return opt ? String(opt.text).trim() : "";
    }
    return String(el.value).trim();
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = field("name");
      var langName = { pt: "Português", en: "English", es: "Español" };
      var lang = window.InclusivaI18n ? window.InclusivaI18n.getLang() : "pt";
      var lines = [
        t("mail.lang") + ": " + (langName[lang] || lang),
        t("form.name") + ": " + name,
        t("form.org") + ": " + (field("org") || "—"),
        t("form.email") + ": " + field("email"),
        t("form.phone") + ": " + field("phone"),
        t("form.service") + ": " + field("service"),
        t("form.date") + ": " + (field("event-date") || "—"),
        t("form.duration") + ": " + (field("duration") || "—"),
        t("form.city") + ": " + (field("city") || "—"),
        t("form.topic") + ": " + (field("topic") || "—"),
        "",
        t("form.message") + ":",
        field("message") || "—"
      ];
      var subject = encodeURIComponent(t("mail.subject") + " — " + name);
      var body = encodeURIComponent(lines.join("\n"));
      window.location.href = "mailto:librasinclus@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
