"use strict";

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ once: true });

  const nav = document.querySelector("#nav");
  const navBtn = document.querySelector("#nav-btn");
  const navBtnImg = document.querySelector("#nav-btn-img");
  const header = document.querySelector("#header");
  const hero = document.querySelector("#about");
  const goToTop = document.querySelector("#goToTop");

  // Hamburger menu toggle
  navBtn.onclick = () => {
    if (nav.classList.toggle("open")) {
      navBtnImg.src = "img/icons/close.svg";
    } else {
      navBtnImg.src = "img/icons/open.svg";
    }
  };

  // Close nav when any nav link is clicked (mobile)
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navBtnImg.src = "img/icons/open.svg";
    });
  });

  // Header is always sticky; go-to-top appears after scrolling past hero
  const toggleGoToTop = () => {
    if (!goToTop) return;
    const triggerHeight = hero ? hero.offsetHeight - 170 : 200;
    goToTop.classList.toggle("reveal", window.scrollY > triggerHeight);
  };

  // Active nav link underline
  const navLinks = Array.from(document.querySelectorAll("header nav a.nav-link"));
  const hashLinks = navLinks.filter((l) => l.getAttribute("href").startsWith("#"));

  const setActive = (link) => {
    navLinks.forEach((l) => l.classList.toggle("active", l === link));
  };

  if (hashLinks.length) {
    // Single-page view: highlight the section currently in view.
    // Only sections that a nav link points to are tracked; sections in between
    // (e.g. #about-text) keep the previous link active.
    const targets = hashLinks
      .map((link) => ({ link, sec: document.querySelector(link.getAttribute("href")) }))
      .filter((t) => t.sec);

    const updateActive = () => {
      const headerH = header ? header.offsetHeight : 0;
      const pos = window.scrollY + headerH + 120;
      let current = targets[0];
      targets.forEach((t) => {
        if (t.sec.getBoundingClientRect().top + window.scrollY <= pos) current = t;
      });
      // At the very bottom, the last section may be too short to reach the threshold
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = targets[targets.length - 1];
      }
      if (current) setActive(current.link);
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
  } else {
    // Multi-page view: highlight the link for the current page.
    const page = location.pathname.split("/").pop() || "index.html";
    setActive(navLinks.find((l) => l.getAttribute("href") === page));
  }

  window.addEventListener("scroll", toggleGoToTop, { passive: true });
  toggleGoToTop();
});
