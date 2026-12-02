document.addEventListener("DOMContentLoaded", () => {
  const config = window.FAST_EXAM_CONFIG || {};
  document.querySelectorAll('[data-link="web"]').forEach(a => {
    if (config.webAppUrl) a.href = config.webAppUrl;
    else { a.href = "#"; a.addEventListener("click", e => { e.preventDefault(); alert("Add your live web app URL in assets/js/config.js before publishing."); }); }
  });
  document.querySelectorAll('[data-link="android"]').forEach(a => {
    if (config.androidDownloadUrl) a.href = config.androidDownloadUrl;
    else { a.href = "#"; a.addEventListener("click", e => { e.preventDefault(); alert("Add your official Android download URL in assets/js/config.js before publishing."); }); }
  });
  document.querySelectorAll('a[href^="mailto:SUPPORT_EMAIL"]').forEach(a => {
    if (config.supportEmail) a.href = `mailto:${config.supportEmail}`;
    else a.href = "#faq";
  });
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  toggle?.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false");
  }));
  document.getElementById("year").textContent = new Date().getFullYear();
});