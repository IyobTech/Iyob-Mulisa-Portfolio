/* Accessible portfolio enhancements. Kept dependency-free for GitHub Pages. */
(() => {
  const lang = document.getElementById("languageSelect");
  const learningLink = document.querySelector('.main-nav a[href="#learning"]');
  const labels = {en:"Learning",am:"ትምህርት",om:"Barnoota"};
  if (learningLink && lang) {
    const setLearningLabel = () => { learningLink.textContent = labels[lang.value] || labels.en; };
    setLearningLabel();
    lang.addEventListener("change", setLearningLabel);
  }

  // Indicate the section currently being explored without moving focus.
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const observedSections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, {rootMargin:"-25% 0px -65% 0px",threshold:0});
    observedSections.forEach(section => spy.observe(section));
  }

  // Full-size image viewer: opens only genuine uploaded image files.
  const photos = [...document.querySelectorAll(".gallery-photo img")];
  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.setAttribute("role","dialog");
  lightbox.setAttribute("aria-modal","true");
  lightbox.setAttribute("aria-label","Photograph preview");
  lightbox.innerHTML = '<span class="lightbox-hint">IMAGE PREVIEW · ESC TO CLOSE</span><button type="button" aria-label="Close image preview">×</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(lightbox);
  const preview = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const closeButton = lightbox.querySelector("button");
  let lastTrigger = null;
  const close = () => {
    lightbox.classList.remove("is-open");
    preview.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  };
  photos.forEach(img => {
    const figure = img.closest("figure");
    if (!figure) return;
    figure.tabIndex = 0;
    figure.setAttribute("role","button");
    figure.setAttribute("aria-label","Open photograph: " + (img.alt || "portfolio image"));
    const open = () => {
      if (!img.isConnected || !img.getAttribute("src") || figure.classList.contains("image-missing")) return;
      lastTrigger = figure;
      preview.src = img.currentSrc || img.src;
      preview.alt = img.alt || "";
      caption.textContent = figure.querySelector("figcaption")?.innerText || img.alt || "";
      lightbox.classList.add("is-open");
      closeButton.focus();
    };
    figure.addEventListener("click", event => { if (event.target.closest("a")) return; open(); });
    figure.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
    });
    img.addEventListener("error", () => figure.setAttribute("aria-disabled","true"), {once:true});
  });
  closeButton.addEventListener("click", close);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
  });

  // Keep external project destinations visible and useful.
  const aiProject = document.querySelector(".ai-visual")?.closest(".project-card");
  if (aiProject && !aiProject.querySelector(".project-link")) {
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = "https://github.com/IyobTech/phishing-website-detector";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "VIEW AI PROJECT REPOSITORY ↗";
    aiProject.querySelector(".project-info")?.appendChild(link);
  }
})();
