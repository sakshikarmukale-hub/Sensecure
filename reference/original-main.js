document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loadPartial = async (selector, url) => {
    const target = document.querySelector(selector);
    if (!target) return;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Unable to load ${url}`);
      target.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
      target.innerHTML = `<div class="container py-3 small text-danger">Could not load shared page component: ${url}. Run the site through XAMPP/localhost.</div>`;
    }
  };

  Promise.all([
    loadPartial("#siteHeader", "partials/header.html"),
    loadPartial("#siteFooter", "partials/footer.html")
  ]).then(() => {
    const page = document.body.dataset.page;
    document.querySelectorAll(".nav-link[data-page]").forEach(link => {
      if (link.dataset.page === page) link.classList.add("active");
    });
    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();
    initHeaderEffects();
    initPageTransitions();
    initMotionSystem();
  });

  function initHeaderEffects() {
    const header = document.querySelector(".site-header");
    const topBtn = document.querySelector(".back-to-top");
    let ticking = false;
    const update = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 15);
      if (topBtn) topBtn.classList.toggle("show", window.scrollY > 450);
      const progress = document.querySelector(".scroll-progress span");
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    topBtn?.addEventListener("click", e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    update();
  }

  function initMotionSystem() {
    // A thin progress indicator is shared across every page.
    if (!document.querySelector(".scroll-progress")) {
      const bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML = "<span></span>";
      document.body.prepend(bar);
    }

    // Add consistent reveal choreography to all major content modules.
    const motionTargets = [
      ".section-head", ".info-card", ".service-card", ".project-card",
      ".cert-card", ".contact-card", ".form-panel", ".product-row",
      ".timeline-item", ".stat-box", ".project-filters", ".contact-line",
      ".feature-copy", ".feature-image", ".floating-note"
    ];
    const targets = [...new Set(motionTargets.flatMap(selector => [...document.querySelectorAll(selector)]))];
    targets.forEach((el, index) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("motion-item");
      const siblings = [...(el.parentElement?.children || [])].filter(node => node.matches(motionTargets.join(",")));
      const siblingIndex = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--motion-delay", `${Math.min(siblingIndex % 5, 4) * 85}ms`);
      if (el.matches(".feature-copy,.feature-image")) {
        el.classList.add(el.matches(".feature-image") ? "motion-from-left" : "motion-from-right");
      }
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
      document.querySelectorAll(".motion-item").forEach(el => el.classList.add("motion-visible"));
    } else {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(entry.target.classList.contains("reveal") ? "visible" : "motion-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
      document.querySelectorAll(".reveal,.motion-item").forEach(el => observer.observe(el));
    }

    // Animate numeric proof points once when they enter the viewport.
    const counters = document.querySelectorAll(".hero-stat strong,.stat-box strong");
    const countUp = el => {
      if (el.dataset.counted) return;
      const original = el.textContent.trim();
      const match = original.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      el.dataset.counted = "true";
      const target = Number(match[1].replace(/,/g, ""));
      const suffix = match[2];
      if (!Number.isFinite(target) || target === 0) return;
      if (reduceMotion) { el.textContent = original; return; }
      const duration = 1250;
      const start = performance.now();
      const frame = now => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased).toLocaleString("en-IN")}${suffix}`;
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = original;
      };
      requestAnimationFrame(frame);
    };
    if ("IntersectionObserver" in window && !reduceMotion) {
      const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            countUp(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: .65 });
      counters.forEach(el => counterObserver.observe(el));
    } else counters.forEach(countUp);

    // Soft cursor-following highlight on premium cards (desktop pointer only).
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll(".info-card,.service-card,.project-card,.cert-card,.contact-card").forEach(card => {
        card.addEventListener("pointermove", event => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        });
      });
    }

    // Home hero carousel: pause while the tab is hidden and reset its progress.
    const hero = document.querySelector("[data-hero-slider]");
    if (hero) {
      const slides = [...hero.querySelectorAll(".hero-bg")];
      const progress = hero.querySelector(".hero-progress");
      let index = Math.max(0, slides.findIndex(s => getComputedStyle(s).opacity === "1"));
      let timer = null;
      const show = n => {
        if (!slides.length) return;
        slides.forEach((slide, i) => {
          slide.style.opacity = i === n ? "1" : "0";
          slide.setAttribute("aria-hidden", i === n ? "false" : "true");
        });
        index = n;
        if (progress) {
          progress.style.animation = "none";
          void progress.offsetWidth;
          progress.style.animation = "";
        }
      };
      const next = () => show((index + 1) % slides.length);
      const start = () => {
        if (slides.length > 1 && !reduceMotion && !document.hidden) timer = window.setInterval(next, 6500);
      };
      const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
      hero.querySelector("[data-hero-prev]")?.addEventListener("click", () => { stop(); show((index - 1 + slides.length) % slides.length); start(); });
      hero.querySelector("[data-hero-next]")?.addEventListener("click", () => { stop(); next(); start(); });
      document.addEventListener("visibilitychange", () => { stop(); start(); });
      show(index);
      start();
    }

    // Project filters animate cards in with a short stagger.
    const filterButtons = document.querySelectorAll("[data-project-filter]");
    const projectCards = [...document.querySelectorAll("[data-project-category]")];
    filterButtons.forEach(button => button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter;
      filterButtons.forEach(b => b.classList.toggle("active", b === button));
      let visibleIndex = 0;
      projectCards.forEach(card => {
        const categories = (card.dataset.projectCategory || "").split("|");
        const shouldShow = filter === "all" || categories.includes(filter);
        if (!shouldShow) {
          card.hidden = true;
          return;
        }
        card.hidden = false;
        if (!reduceMotion && card.animate) {
          card.animate([
            { opacity: 0, transform: "translateY(18px) scale(.98)" },
            { opacity: 1, transform: "translateY(0) scale(1)" }
          ], { duration: 420, delay: visibleIndex * 45, easing: "cubic-bezier(.22,.68,0,1)", fill: "both" });
        }
        visibleIndex++;
      });
    }));

    // Small image parallax on desktop, disabled on touch and reduced-motion.
    if (!reduceMotion && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
      document.querySelectorAll(".info-card img,.product-row img").forEach(img => {
        const frame = img.closest(".info-card,.product-row");
        if (!frame) return;
        frame.addEventListener("pointermove", e => {
          const r = frame.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - .5;
          const y = (e.clientY - r.top) / r.height - .5;
          img.style.transform = `scale(1.035) translate(${x * 5}px,${y * 5}px)`;
        });
        frame.addEventListener("pointerleave", () => { img.style.transform = ""; });
      });
    }
  }

  function initPageTransitions() {
    if (reduceMotion) return;
    document.addEventListener("click", event => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") ||
          href.startsWith("tel:") || href.startsWith("javascript:")) return;
      let url;
      try { url = new URL(href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin ||
          !/\.html?($|[?#])/i.test(url.pathname) ||
          url.pathname === window.location.pathname && url.hash) return;
      event.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(() => { window.location.href = url.href; }, 260);
    });
  }

  // Contact form front-end validation. No server-side sending is configured.
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = document.getElementById("formStatus");
    if (status) status.innerHTML = '<div class="alert alert-info mt-3 mb-0">Your message is ready. This static HTML form does not send email yet; connect a PHP mail handler or CRM to receive enquiries.</div>';
    form.reset();
  });
});
