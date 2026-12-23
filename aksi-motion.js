/* AKSI US Studio Motion v13: Pure English / USD Sprint Estimator + 6 Startup Verticals + GSAP Choreography */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";
  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  // 1. Adaptive Navbar Contrast + Kinetic Scroll Progress Hairline
  const nav = document.getElementById("site-nav");
  const hero = document.getElementById("hero-stage");
  const footer = document.getElementById("contact");
  const progressBar = document.getElementById("scroll-progress");

  function updateScrollChrome() {
    const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.max(0, Math.min(1, window.scrollY / docH));
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    if (!nav || !hero) return;
    const heroRect = hero.getBoundingClientRect();
    const footerRect = footer ? footer.getBoundingClientRect() : null;
    if (footerRect && footerRect.top <= 64) {
      nav.classList.remove("is-light");
      nav.classList.add("is-dark-solid");
    } else if (heroRect.bottom <= 64) {
      nav.classList.remove("is-dark-solid");
      nav.classList.add("is-light");
    } else if (window.scrollY > 24) {
      nav.classList.remove("is-light");
      nav.classList.add("is-dark-solid");
    } else {
      nav.classList.remove("is-light", "is-dark-solid");
    }
  }
  window.addEventListener("scroll", updateScrollChrome, { passive: true });
  window.addEventListener("resize", updateScrollChrome, { passive: true });

  // 2. US Startup Verticals Explorer (100% English & USD)
  const NICHES = {
    saas: {
      kicker: "US & Global SaaS",
      heading: "Flagship SaaS landing page and AI search GEO",
      desc: "Built for Show HN and Product Hunt launches. Real-time 3D craft, crisp copy hierarchy, and full citation files for ChatGPT and Perplexity.",
      items: [
        "First-fold clarity tested across desktop and 390px mobile",
        "Custom /llms.txt, validated JSON-LD, and SSR H1 verification",
        "Self-contained code shipped without needing CMS or repo access",
      ],
      price: "$49 / $350 to $900",
      meta: "24 hours for Fix Pack, 72 hours for full flagship rebuild. USDC, USDT TRC-20, or SWIFT USD.",
      cta: "Request free audit",
      subj: "AKSI SaaS Inquiry",
    },
    ai: {
      kicker: "AI Products & Developer Tools",
      heading: "Technical landing pages that engineers actually trust",
      desc: "Zero marketing fluff or stock blobs. Clean code specimens, clear architecture proof, and server-rendered markup built for Show HN traffic.",
      items: [
        "Developer-first hierarchy with real product proof above the fold",
        "Verified SSR H1, Open Graph share cards, and /llms.txt documentation",
        "Fast static delivery that loads cleanly under high Hacker News spikes",
      ],
      price: "$350 to $900",
      meta: "72-hour flagship sprint. Direct SWIFT USD wire transfer or USDC.",
      cta: "Request free preview",
      subj: "AKSI AI DevTools Redesign",
    },
    b2b: {
      kicker: "B2B Cloud & Infrastructure",
      heading: "Enterprise-grade visual weight without six-week agency timelines",
      desc: "Sharp sculptural WebGL hero, clear pricing table, and interactive scope logic so technical buyers book a demo or start immediately.",
      items: [
        "Bespoke high-contrast design system with zero generic SaaS templates",
        "Interactive product calculators and clean proof tables",
        "Complete structured SoftwareApplication and FAQPage JSON-LD",
      ],
      price: "$500 to $900",
      meta: "72-hour turnaround. Direct SWIFT USD wire transfer.",
      cta: "Request free preview",
      subj: "AKSI B2B Cloud Redesign",
    },
    web3: {
      kicker: "Web3, Protocols & Fintech",
      heading: "Real-time 3D WebGL launch pages with instant crypto settlement",
      desc: "Custom raymarched 3D visuals, crisp dark-to-light contrast, and ultra-fast static builds ready for token or protocol announcements.",
      items: [
        "Custom real-time 60fps WebGL hero sculpture tuned to your brand",
        "Zero heavy third-party bundles, sub-second mobile paint speed",
        "Instant settlement via USDC (Base or Solana) or USDT TRC-20",
      ],
      price: "$450 to $900",
      meta: "72-hour sprint. Settle directly in USDC or USDT TRC-20.",
      cta: "Request free preview",
      subj: "AKSI Web3 Launch Site",
    },
    mobile: {
      kicker: "Consumer & iOS / Android Apps",
      heading: "Apple-grade product showcase pages built for App Store conversion",
      desc: "Kinetic scroll-scrubbed headlines, smooth GSAP choreography, and clean mobile framing that makes your app look flagship before download.",
      items: [
        "Apple-inspired black-to-white narrative rhythm with GSAP motion",
        "Zero-lag 390px mobile layout tuned for social and launch clicks",
        "Full MobileApplication schema and clean Open Graph share cards",
      ],
      price: "$350 to $750",
      meta: "48 to 72 hours. USDC, USDT TRC-20, or SWIFT USD.",
      cta: "Request free preview",
      subj: "AKSI Mobile App Landing",
    },
    geo: {
      kicker: "24-Hour GEO & CRO Fix Pack",
      heading: "Drop-in AI search and conversion fixes without changing your stack",
      desc: "Already have a site? We audit your initial HTML and ship ready-to-paste /llms.txt, JSON-LD, meta tags, and rewritten first-fold copy in 24 hours.",
      items: [
        "Full HTML & GEO scorecard with exact code diffs (like RustForge)",
        "Custom /llms.txt, validated JSON-LD, and social og:image setup",
        "Zero repo or CMS credentials required, 15-minute install guide",
      ],
      price: "$49",
      meta: "24-hour delivery. Settle in USDC (Base or Solana) or USDT TRC-20.",
      cta: "Order $49 Fix Pack",
      subj: "AKSI $49 GEO Fix Pack",
    },
  };

  const nicheBtns = document.querySelectorAll("[data-niche-btn]");
  const nicheStage = document.getElementById("niche-stage");

  function renderNiche(id, animate = true) {
    const data = NICHES[id];
    if (!data || !nicheStage) return;

    nicheBtns.forEach((b) => {
      const active = b.dataset.nicheBtn === id;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });

    const kicker = document.getElementById("niche-kicker");
    const heading = document.getElementById("niche-heading");
    const desc = document.getElementById("niche-desc");
    const list = document.getElementById("niche-list");
    const price = document.getElementById("niche-price");
    const meta = document.getElementById("niche-meta");
    const cta = document.getElementById("niche-cta");

    if (kicker) kicker.textContent = data.kicker;
    if (heading) heading.textContent = data.heading;
    if (desc) desc.textContent = data.desc;
    if (list) list.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
    if (price) price.textContent = data.price;
    if (meta) meta.textContent = data.meta;
    if (cta) {
      cta.textContent = data.cta;
      cta.setAttribute("href", `mailto:oljobaevsayan@gmail.com?subject=${encodeURIComponent(data.subj)}`);
      cta.dataset.briefSubject = data.subj;
      cta.dataset.briefGoal = `${data.kicker}: ${data.heading} (${data.price})`;
    }

    if (animate && hasGsap && !reduced) {
      window.gsap.fromTo(
        nicheStage.children,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  }

  nicheBtns.forEach((b) => b.addEventListener("click", () => renderNiche(b.dataset.nicheBtn, true)));

  // 3. Apple Keynote Scroll-Scrubbed Word Illumination + Lift
  let manifestoWords = [];
  function initManifesto() {
    const el = document.getElementById("manifesto-text");
    if (!el) return;
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="m-word">${w}</span>`).join(" ");
    manifestoWords = [...el.querySelectorAll(".m-word")];
    if (reduced) {
      manifestoWords.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    updateManifestoLit();
  }

  function updateManifestoLit() {
    const band = document.getElementById("manifesto-band");
    if (!band || !manifestoWords.length || reduced) return;
    const rect = band.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const start = vh * 0.86;
    const end = vh * 0.14;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.32)));
    const lit = Math.ceil(progress * manifestoWords.length);
    for (let i = 0; i < manifestoWords.length; i++) {
      manifestoWords[i].classList.toggle("is-lit", i < lit);
    }
  }
  window.addEventListener("scroll", updateManifestoLit, { passive: true });

  // 4. Live US SaaS Sprint Estimator in USD + Rolling Odometer
  const PRICES = {
    fix: { core: 49, ui: 99, webgl: 149 },
    rebuild: { core: 350, ui: 500, webgl: 650 },
    flagship: { core: 600, ui: 750, webgl: 900 },
  };
  const TIER_LABELS = { fix: "GEO Fix Pack", rebuild: "Landing Rebuild", flagship: "3D Flagship" };
  const DEPTH_LABELS = { core: "Core Markup", ui: "Interactive UI", webgl: "WebGL + Motion" };
  const TIMES = { fix: "Delivered in 24 hours", rebuild: "Delivered in 48 hours", flagship: "Delivered in 72 hours" };

  let selectedTier = "fix";
  let selectedDepth = "core";
  let displayedVal = 49;
  let rollRaf = 0;

  const tierBtns = document.querySelectorAll("[data-tier]");
  const depthBtns = document.querySelectorAll("[data-depth]");
  const priceOut = document.getElementById("calc-price");
  const timeOut = document.getElementById("calc-time");
  const ctaBtn = document.getElementById("calc-cta-btn");

  function updateCalc(animate = true) {
    const target = PRICES[selectedTier][selectedDepth];
    if (ctaBtn) {
      const subj = `AKSI Estimate: ${TIER_LABELS[selectedTier]} + ${DEPTH_LABELS[selectedDepth]} ($${target})`;
      const scope = `${TIER_LABELS[selectedTier]} / ${DEPTH_LABELS[selectedDepth]} ($${target})`;
      const body = `My Website URL: \nSelected scope: ${scope}`;
      ctaBtn.setAttribute("href", `mailto:oljobaevsayan@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`);
      ctaBtn.dataset.briefSubject = subj;
      ctaBtn.dataset.briefGoal = scope;
    }
    if (timeOut) {
      timeOut.textContent = TIMES[selectedTier];
      if (animate && hasGsap && !reduced) {
        window.gsap.fromTo(timeOut, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" });
      }
    }
    if (!priceOut) return;

    if (!animate || reduced || displayedVal === target) {
      displayedVal = target;
      priceOut.textContent = `$${Math.round(target)}`;
      return;
    }

    cancelAnimationFrame(rollRaf);
    const from = displayedVal;
    const startTs = performance.now();
    const dur = 380;

    if (hasGsap) {
      window.gsap.fromTo(priceOut, { scale: 1.045 }, { scale: 1, duration: 0.36, ease: "power3.out", clearProps: "transform" });
    }

    function step(now) {
      const p = Math.min(1, (now - startTs) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      displayedVal = from + (target - from) * eased;
      priceOut.textContent = `$${Math.round(displayedVal)}`;
      if (p < 1) rollRaf = requestAnimationFrame(step);
      else displayedVal = target;
    }
    rollRaf = requestAnimationFrame(step);
  }

  tierBtns.forEach((b) => {
    b.addEventListener("click", () => {
      selectedTier = b.dataset.tier;
      tierBtns.forEach((btn) => btn.setAttribute("aria-pressed", String(btn === b)));
      updateCalc(true);
    });
  });

  depthBtns.forEach((b) => {
    b.addEventListener("click", () => {
      selectedDepth = b.dataset.depth;
      depthBtns.forEach((btn) => btn.setAttribute("aria-pressed", String(btn === b)));
      updateCalc(true);
    });
  });

  // 5. RustForge Proof Tabs
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const tabs = group.querySelectorAll('[role="tab"]');
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute("aria-selected", String(active));
          t.tabIndex = active ? 0 : -1;
          const panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) {
            panel.hidden = !active;
            if (active && hasGsap && !reduced) {
              window.gsap.fromTo(
                panel.querySelectorAll("tr"),
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity" }
              );
            }
          }
        });
      });
    });
  });

  // 6. Titanium Sheen + Magnetic Buttons
  if (!reduced) {
    const autoCard = document.querySelector(".work-auto");
    if (autoCard) {
      autoCard.addEventListener("pointermove", (e) => {
        const r = autoCard.getBoundingClientRect();
        autoCard.style.setProperty("--mx", `${e.clientX - r.left}px`);
        autoCard.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    }
    if (hasGsap && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".btn").forEach((btn) => {
        if (btn.closest(".brief-drawer")) return;
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          window.gsap.to(btn, { x: ((e.clientX - r.left) / r.width - 0.5) * 14, y: ((e.clientY - r.top) / r.height - 0.5) * 10, duration: 0.25, ease: "power2.out" });
        });
        btn.addEventListener("pointerleave", () => {
          window.gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)", clearProps: "transform" });
        });
      });
    }
  }

  // 7. GSAP Cinema Intro + ScrollTrigger Choreography + Giant AKSI Wave
  function setupGsapChoreography() {
    if (!hasGsap || reduced) return;

    const tl = window.gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from("#site-nav .site-nav__inner > *", { y: -18, opacity: 0, duration: 0.72, stagger: 0.08, clearProps: "transform,opacity" }, 0.08)
      .from("#hero-title", { y: 44, opacity: 0, duration: 0.95, clearProps: "transform,opacity" }, 0.16)
      .from(".chrome-hero__lead, .chrome-hero__actions > *", { y: 22, opacity: 0, duration: 0.62, stagger: 0.08, clearProps: "transform,opacity" }, 0.24);

    if (!hasST) return;

    document.querySelectorAll(".section-head").forEach((el) => {
      window.gsap.from(el.children, {
        y: 36, opacity: 0, duration: 0.85, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    document.querySelectorAll(".work-auto, .work-card, .niche-stage").forEach((card, idx) => {
      window.gsap.from(card, {
        y: 48, scale: 0.965, opacity: 0, duration: 0.86, delay: (idx % 3) * 0.08, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: card, start: "top 91%", once: true },
      });
    });

    const priceRows = document.querySelectorAll(".price-row");
    if (priceRows.length) {
      window.gsap.from(priceRows, {
        y: 28, opacity: 0, duration: 0.75, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".price-list", start: "top 88%", once: true },
      });
    }

    document.querySelectorAll(".settlement-bar, .footer-top > *").forEach((el) => {
      window.gsap.from(el, {
        y: 28, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    const giantChars = document.querySelectorAll(".giant-char");
    if (giantChars.length) {
      window.gsap.from(giantChars, {
        yPercent: 105, duration: 1.0, stagger: 0.08, ease: "power4.out", clearProps: "transform",
        scrollTrigger: { trigger: ".footer-giant", start: "top 96%", end: "bottom 96%", scrub: 0.7 },
      });
    }
  }

  initManifesto();
  updateCalc(false);
  renderNiche("saas", false);
  updateScrollChrome();
  setupGsapChoreography();
})();
