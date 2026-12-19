document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG || {};
  const studio = config.studio || {};
  const heroShowreel = config.heroShowreel || {};
  const featuredFilms = Array.isArray(config.featuredFilms) ? config.featuredFilms : [];

  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. HYDRATE STUDIO DETAILS, HERO SHOWREEL & 3 FEATURED FILMS FROM CONFIG
     ------------------------------------------------------------------------ */
  const setTextAll = (selector, value) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = value;
    });
  };

  setTextAll("[data-studio-monogram]", studio.monogram);
  setTextAll("[data-studio-name]", studio.name);
  setTextAll("[data-founder-name]", studio.founderName);
  setTextAll("[data-studio-tagline]", studio.tagline);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const setWhatsAppPrefill = (topic) => {
    if (!studio.whatsappNumber) return;
    const cleanPhone = String(studio.whatsappNumber).replace(/\D/g, "");
    const message = topic
      ? `Hi ${studio.name || "Moments' Studio"}, I would like to enquire about ${topic}.`
      : "Hello! I visited your portfolio and would love to discuss a wedding video editing project with you.";
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.href = waUrl;
    });
  };

  if (studio.whatsappNumber) {
    const cleanPhone = String(studio.whatsappNumber).replace(/\D/g, "");
    setWhatsAppPrefill("");
    document.querySelectorAll("[data-whatsapp-display]").forEach((el) => {
      el.href = `https://wa.me/${cleanPhone}`;
      if (studio.whatsappDisplay) el.textContent = studio.whatsappDisplay;
    });
  }

  if (studio.phoneNumber || studio.phoneDisplay) {
    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      if (studio.phoneNumber) el.href = `tel:${studio.phoneNumber}`;
    });
    document.querySelectorAll("[data-phone-display]").forEach((el) => {
      if (el.tagName === "A" && studio.phoneNumber) el.href = `tel:${studio.phoneNumber}`;
      if (studio.phoneDisplay) el.textContent = studio.phoneDisplay;
    });
  }

  if (studio.email) {
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.href = `mailto:${studio.email}`;
    });
    document.querySelectorAll("[data-studio-email]").forEach((el) => {
      if (el.tagName === "A") el.href = `mailto:${studio.email}`;
      el.textContent = studio.email;
    });
  }

  if (studio.instagramUrl || studio.instagramHandle) {
    document.querySelectorAll("[data-instagram-link]").forEach((el) => {
      if (studio.instagramUrl) el.href = studio.instagramUrl;
    });
    document.querySelectorAll("[data-studio-instagram]").forEach((el) => {
      if (el.tagName === "A" && studio.instagramUrl) el.href = studio.instagramUrl;
      if (studio.instagramHandle) el.textContent = studio.instagramHandle;
    });
  }

  const heroImg = document.getElementById("heroShowreelImg");
  const heroTitle = document.getElementById("heroShowreelTitle");
  const heroCategory = document.getElementById("heroShowreelCategory");
  const heroLocation = document.getElementById("heroShowreelLocation");
  const heroDuration = document.getElementById("heroShowreelDuration");

  if (heroImg && heroShowreel.thumbnail) heroImg.src = heroShowreel.thumbnail;
  if (heroTitle && heroShowreel.title) heroTitle.textContent = heroShowreel.title;
  if (heroCategory && heroShowreel.category) heroCategory.textContent = heroShowreel.category;
  if (heroLocation && heroShowreel.location) heroLocation.textContent = heroShowreel.location;
  if (heroDuration && heroShowreel.duration) heroDuration.textContent = heroShowreel.duration;

  document.querySelectorAll(".film-card").forEach((card, index) => {
    const film = featuredFilms[index];
    if (!film) return;
    const img = card.querySelector(".film-media img");
    const cat = card.querySelector(".film-category-tag");
    const dur = card.querySelector(".film-duration-tag");
    const loc = card.querySelector(".film-location span");
    const title = card.querySelector(".film-meta-body h3");
    const excerpt = card.querySelector(".film-excerpt");

    if (img && film.thumbnail) {
      img.src = film.thumbnail;
      img.alt = `${film.coupleTitle} — ${film.category}`;
    }
    if (cat && film.category) cat.textContent = film.category;
    if (dur && film.duration) dur.textContent = film.duration;
    if (loc && film.location) loc.textContent = film.location;
    if (title && film.coupleTitle) title.textContent = film.coupleTitle;
    if (excerpt && film.description) excerpt.textContent = film.description;
  });

  /* ------------------------------------------------------------------------
     1B. THREE-LANGUAGE SWITCHER ("i" ICON: ENGLISH / HINDI / HINGLISH)
     ------------------------------------------------------------------------ */
  const i18nDict = window.PORTFOLIO_I18N || {};
  const langBtn = document.getElementById("langBtn");
  const langMenu = document.getElementById("langMenu");
  const langCode = document.getElementById("langCode");
  const langOptions = document.querySelectorAll(".lang-option");
  const langLabels = { en: "EN", hi: "हिं", hinglish: "HIN" };

  let activeLanguage = "en";
  let syncVisualizerTexts = null;

  const applyLanguage = (lang) => {
    const dict = i18nDict[lang] || i18nDict.en;
    if (!dict) return;
    activeLanguage = lang;

    document.documentElement.lang = lang === "hi" ? "hi" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    if (langCode) langCode.textContent = langLabels[lang] || "EN";

    langOptions.forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });

    try {
      localStorage.setItem("wedding_portfolio_lang", lang);
    } catch (_) {}

    if (syncVisualizerTexts) syncVisualizerTexts();
  };

  if (langBtn && langMenu) {
    const closeLangMenu = () => {
      langMenu.hidden = true;
      langBtn.setAttribute("aria-expanded", "false");
    };

    langBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = langMenu.hidden;
      langMenu.hidden = !willOpen;
      langBtn.setAttribute("aria-expanded", String(willOpen));
    });

    langOptions.forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLanguage(opt.dataset.lang || "en");
        closeLangMenu();
      });
    });

    document.addEventListener("click", (event) => {
      if (!langMenu.hidden && !event.target.closest("#langSwitcher")) {
        closeLangMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !langMenu.hidden) {
        closeLangMenu();
      }
    });
  }

  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("wedding_portfolio_lang") || "en";
  } catch (_) {}
  if (savedLang && i18nDict[savedLang] && savedLang !== "en") {
    applyLanguage(savedLang);
  }

  /* ------------------------------------------------------------------------
     2. SCROLL-RESPONSIVE LUXURY HEADER, ACTIVE NAV & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const navTargets = document.querySelectorAll("[data-nav-target]");
  const spyIds = ["work", "services", "process", "contact"];
  const spySections = spyIds
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((entry) => entry.el);

  const closeMobileMenu = () => {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !siteNav.classList.contains("open");
      siteNav.classList.toggle("open", willOpen);
      navToggle.classList.toggle("is-open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && langMenu && !langMenu.hidden) {
        langMenu.hidden = true;
        if (langBtn) langBtn.setAttribute("aria-expanded", "false");
      }
    });

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        if (siteNav.classList.contains("open")) closeMobileMenu();
      });
    }

    document.addEventListener("click", (event) => {
      if (siteNav.classList.contains("open") && siteHeader && !siteHeader.contains(event.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("open")) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  }

  let isHeaderScrolled = false;
  let lastActiveNavId = null;
  let headerScrollRaf = null;

  const setActiveNavItem = (activeId) => {
    if (activeId === lastActiveNavId) return;
    lastActiveNavId = activeId;

    navTargets.forEach((el) => {
      const isMatch = Boolean(activeId) && el.dataset.navTarget === activeId;
      el.classList.toggle("is-active", isMatch);
      if (isMatch) {
        el.setAttribute("aria-current", "location");
      } else {
        el.removeAttribute("aria-current");
      }
    });
  };

  const updateHeaderAndNavState = () => {
    headerScrollRaf = null;
    const y = window.scrollY || window.pageYOffset || 0;

    if (siteHeader) {
      if (!isHeaderScrolled && y > 80) {
        isHeaderScrolled = true;
        siteHeader.classList.add("is-scrolled");
      } else if (isHeaderScrolled && y < 20) {
        isHeaderScrolled = false;
        siteHeader.classList.remove("is-scrolled");
      }
    }

    if (spySections.length && navTargets.length) {
      const firstTop = spySections[0].el.offsetTop;
      const probeOffset = Math.min(220, window.innerHeight * 0.28);
      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;

      let activeId = "";
      if (nearBottom) {
        activeId = spySections[spySections.length - 1].id;
      } else if (y + probeOffset >= firstTop) {
        const probeY = y + probeOffset;
        for (let i = 0; i < spySections.length; i++) {
          if (spySections[i].el.offsetTop <= probeY) {
            activeId = spySections[i].id;
          }
        }
      }
      setActiveNavItem(activeId);
    }
  };

  const scheduleHeaderUpdate = () => {
    if (headerScrollRaf !== null) return;
    headerScrollRaf = requestAnimationFrame(updateHeaderAndNavState);
  };

  window.addEventListener("scroll", scheduleHeaderUpdate, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 900) closeMobileMenu();
      scheduleHeaderUpdate();
    },
    { passive: true }
  );
  updateHeaderAndNavState();

  // Smooth anchor scrolling with header clearance
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      closeMobileMenu();

      if (href === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        try {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (_) {}
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const clearance = window.innerWidth <= 900 ? 74 : 84;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - clearance
      );
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      try {
        history.replaceState(null, "", href);
      } catch (_) {}
    });
  });

  /* ------------------------------------------------------------------------
     3. FAST NATIVE INTERSECTION OBSERVER REVEALS (ZERO BLOCKING LIBRARIES)
     ------------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(".reveal-up, .reveal-card, .reveal-step");
  const timelineProgress = document.getElementById("timelineProgress");

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal-init"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));

    if (timelineProgress) {
      const lineObs = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            timelineProgress.classList.add("is-drawn");
            obs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      lineObs.observe(timelineProgress);
    }
  } else if (timelineProgress) {
    timelineProgress.classList.add("is-drawn");
  }

  /* ------------------------------------------------------------------------
     4. SNAPPY ON-DEMAND CUSTOM CURSOR, MAGNETIC BUTTONS, TILT & GOLD RIPPLE
     ------------------------------------------------------------------------ */
  const customCursor = document.getElementById("customCursor");
  const cursorRing = document.getElementById("cursorRing");
  const cursorDot = document.getElementById("cursorDot");

  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let ringX = mouseX;
  let ringY = mouseY;
  let cursorRafId = null;

  if (isDesktopPointer && !prefersReducedMotion && customCursor && cursorRing && cursorDot) {
    document.body.classList.add("has-custom-cursor");

    const stepCursor = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.28;
      ringY += dy * 0.28;

      cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        cursorRafId = requestAnimationFrame(stepCursor);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        cursorRafId = null;
      }
    };

    const parallaxEls = document.querySelectorAll("[data-parallax]");
    let parallaxPending = false;

    window.addEventListener(
      "mousemove",
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        customCursor.classList.add("is-visible");
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        if (!cursorRafId) {
          cursorRafId = requestAnimationFrame(stepCursor);
        }

        if (parallaxEls.length && !parallaxPending) {
          parallaxPending = true;
          requestAnimationFrame(() => {
            const nx = mouseX / window.innerWidth - 0.5;
            const ny = mouseY / window.innerHeight - 0.5;
            parallaxEls.forEach((el) => {
              const factor = parseFloat(el.dataset.parallax || "0.06") * 70;
              el.style.transform = `translate3d(${(nx * factor).toFixed(1)}px, ${(
                ny * factor
              ).toFixed(1)}px, 0)`;
            });
            parallaxPending = false;
          });
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      customCursor.classList.remove("is-visible");
    });

    // Event-delegated cursor state switching (fast, zero per-element overhead)
    document.addEventListener(
      "mouseover",
      (event) => {
        if (event.target.closest(".inline-player-wrap")) {
          customCursor.classList.remove("is-film", "is-hovering", "is-visible");
          return;
        }
        customCursor.classList.add("is-visible");

        const filmTarget = event.target.closest('[data-cursor="film"]');
        if (filmTarget && filmTarget.dataset.playing !== "true") {
          customCursor.classList.remove("is-hovering");
          customCursor.classList.add("is-film");
          return;
        }
        customCursor.classList.remove("is-film");

        const hoverTarget = event.target.closest(
          "a, button, .service-card, .package-card, input, select, textarea"
        );
        customCursor.classList.toggle("is-hovering", Boolean(hoverTarget));
      },
      { passive: true }
    );

    // Lightweight magnetic buttons
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      let rect = null;
      btn.addEventListener("mouseenter", () => {
        rect = btn.getBoundingClientRect();
      });
      btn.addEventListener(
        "mousemove",
        (event) => {
          if (!rect) rect = btn.getBoundingClientRect();
          const relX = event.clientX - rect.left - rect.width * 0.5;
          const relY = event.clientY - rect.top - rect.height * 0.5;
          btn.style.transform = `translate3d(${(relX * 0.14).toFixed(1)}px, ${(
            relY * 0.2
          ).toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
      btn.addEventListener("mouseleave", () => {
        rect = null;
        btn.style.transform = "";
      });
    });

    // Lightweight 3D tilt on selected cards using cached rect
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let rect = null;
      card.addEventListener("mouseenter", () => {
        rect = card.getBoundingClientRect();
      });
      card.addEventListener(
        "mousemove",
        (event) => {
          if (card.dataset.playing === "true") {
            card.style.transform = "";
            return;
          }
          if (!rect) rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(1000px) rotateX(${(-y * 4).toFixed(1)}deg) rotateY(${(
            x * 5
          ).toFixed(1)}deg) translateY(-2px)`;
        },
        { passive: true }
      );
      card.addEventListener("mouseleave", () => {
        rect = null;
        card.style.transform = "";
      });
    });
  }

  // Gold Ripple on Click + Cursor-Following Glow
  document.querySelectorAll(".gold-ripple").forEach((el) => {
    if (isDesktopPointer && !prefersReducedMotion) {
      let rippleRect = null;
      el.addEventListener("mouseenter", () => {
        rippleRect = el.getBoundingClientRect();
      });
      el.addEventListener(
        "mousemove",
        (event) => {
          if (!rippleRect) rippleRect = el.getBoundingClientRect();
          const x = event.clientX - rippleRect.left;
          const y = event.clientY - rippleRect.top;
          el.style.setProperty("--mx", `${x.toFixed(1)}px`);
          el.style.setProperty("--my", `${y.toFixed(1)}px`);
        },
        { passive: true }
      );
      el.addEventListener("mouseleave", () => {
        rippleRect = null;
      });
    }

    el.addEventListener("click", (event) => {
      if (prefersReducedMotion) return;
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${(event.clientX || rect.left + rect.width * 0.5) - rect.left - size * 0.5}px`;
      wave.style.top = `${(event.clientY || rect.top + rect.height * 0.5) - rect.top - size * 0.5}px`;
      el.appendChild(wave);
      setTimeout(() => wave.remove(), 650);
    });
  });

  /* ------------------------------------------------------------------------
     5. ULTRA-LIGHTWEIGHT FLOATING PETALS CANVAS
     ------------------------------------------------------------------------ */
  const petalsCanvas = document.getElementById("petalsCanvas");
  if (petalsCanvas && !prefersReducedMotion) {
    const ctx = petalsCanvas.getContext("2d");
    const isNarrow = window.innerWidth < 768;
    const petalCount = isNarrow ? 9 : 16;
    const palette = [
      { fill: "rgba(235, 138, 28, 0.72)", stroke: "rgba(255, 214, 130, 0.55)" }, // Marigold saffron
      { fill: "rgba(242, 184, 52, 0.74)", stroke: "rgba(255, 232, 166, 0.6)" },  // Haldi gold
      { fill: "rgba(166, 28, 56, 0.70)", stroke: "rgba(237, 212, 207, 0.45)" }, // Sindoor rose crimson
      { fill: "rgba(214, 78, 108, 0.68)", stroke: "rgba(251, 247, 240, 0.45)" }, // Gulab pink rose
      { fill: "rgba(201, 163, 98, 0.72)", stroke: "rgba(251, 247, 240, 0.5)" }   // Champagne gold
    ];

    let width = (petalsCanvas.width = window.innerWidth);
    let height = (petalsCanvas.height = window.innerHeight);

    window.addEventListener(
      "resize",
      () => {
        width = petalsCanvas.width = window.innerWidth;
        height = petalsCanvas.height = window.innerHeight;
      },
      { passive: true }
    );

    const resetPetal = (p, randomY = false) => {
      p.x = Math.random() * width;
      p.y = randomY ? Math.random() * height : -24;
      p.size = 8.5 + Math.random() * 6.5;
      p.speedY = 0.42 + Math.random() * 0.45;
      p.speedX = (Math.random() - 0.5) * 0.32;
      p.angle = Math.random() * Math.PI * 2;
      p.spin = (Math.random() - 0.5) * 0.014;
      p.phase = Math.random() * Math.PI * 2;
      p.palette = palette[Math.floor(Math.random() * palette.length)];
      return p;
    };

    const petals = Array.from({ length: petalCount }, () => resetPetal({}, true));

    const drawPetals = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.phase += 0.015;
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.phase) * 0.38;
          p.angle += p.spin;

          if (isDesktopPointer) {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0 && distSq < 14400) {
              const dist = Math.sqrt(distSq);
              p.x += (dx / dist) * 0.85;
            }
          }

          if (p.y > height + 28 || p.x < -36 || p.x > width + 36) {
            resetPetal(p, false);
          }

          const s = p.size;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.palette.fill;
          ctx.strokeStyle = p.palette.stroke;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          // Sculpted Indian rose / marigold flower petal silhouette
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.95, -s * 0.45, s * 0.85, s * 0.72, 0, s);
          ctx.bezierCurveTo(-s * 0.85, s * 0.72, -s * 0.95, -s * 0.45, 0, -s);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
      requestAnimationFrame(drawPetals);
    };

    requestAnimationFrame(drawPetals);
  }

  /* ------------------------------------------------------------------------
     6. INLINE ON-PAGE VIDEO PLAYBACK (NO OVERLAY POPUP)
     ------------------------------------------------------------------------ */
  const toEmbedUrl = (rawUrl) => {
    const url = (rawUrl || "").trim();
    if (!url) return { type: "empty" };
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { type: "video", src: url };

    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      return { type: "iframe", src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0` };
    }

    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return { type: "iframe", src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1` };
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
      return { type: "iframe", src: `https://drive.google.com/file/d/${driveMatch[1]}/preview` };
    }

    return { type: "iframe", src: url };
  };

  const stopInlinePlayer = (wrap) => {
    if (!wrap) return;
    const container = wrap.parentElement;
    const outerCard = container ? container.closest("[data-cursor='film']") : null;
    const videoEl = wrap.querySelector("video");
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute("src");
    }
    wrap.remove();
    if (container) container.classList.remove("is-playing");
    if (outerCard) {
      outerCard.dataset.playing = "false";
    }
  };

  const stopAllInlinePlayers = () => {
    document.querySelectorAll(".inline-player-wrap").forEach(stopInlinePlayer);
  };

  const playInlineVideo = (container, filmData, outerCard) => {
    if (!container || !filmData) return;
    const parsed = toEmbedUrl(filmData.videoUrl);
    if (parsed.type === "empty") return;

    stopAllInlinePlayers();

    const wrap = document.createElement("div");
    wrap.className = "inline-player-wrap";

    if (parsed.type === "video") {
      const video = document.createElement("video");
      video.src = parsed.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.addEventListener("ended", () => stopInlinePlayer(wrap));
      wrap.appendChild(video);
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = parsed.src;
      iframe.title = filmData.coupleTitle || filmData.title || "Wedding Video";
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "inline-close-btn";
    closeBtn.setAttribute("aria-label", "Stop video");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      stopInlinePlayer(wrap);
    });
    wrap.appendChild(closeBtn);

    wrap.addEventListener("click", (event) => event.stopPropagation());

    container.classList.add("is-playing");
    container.appendChild(wrap);
    if (outerCard) {
      outerCard.dataset.playing = "true";
      outerCard.style.transform = "";
    }
    if (customCursor) customCursor.classList.remove("is-film");
  };

  const heroFrame = document.querySelector(".royal-cinema-frame");
  const heroCinemaInner = heroFrame ? heroFrame.querySelector(".cinema-inner") : null;
  if (heroFrame && heroCinemaInner) {
    heroFrame.addEventListener("click", () => {
      if (heroCinemaInner.classList.contains("is-playing")) return;
      playInlineVideo(heroCinemaInner, heroShowreel, heroFrame);
    });
  }

  document.querySelectorAll(".film-card").forEach((card) => {
    const idx = parseInt(card.dataset.filmIndex || "0", 10);
    const mediaBox = card.querySelector(".film-media");
    if (!mediaBox) return;

    mediaBox.addEventListener("click", (event) => {
      if (event.target.closest(".inline-player-wrap")) return;
      const film = featuredFilms[idx];
      if (film) playInlineVideo(mediaBox, film, card);
    });
  });

  /* ------------------------------------------------------------------------
     7. PACKAGE BOOKING DIRECT WHATSAPP PRE-FILL
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.selectPackage) {
        setWhatsAppPrefill(btn.dataset.selectPackage);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. DYNAMIC EDITING TIMELINE & COLOUR GRADE COMPARISON VISUALIZER
     ------------------------------------------------------------------------ */
  const vizSection = document.getElementById("visualizer");
  const vizCanvas = document.getElementById("vizWaveformCanvas");
  const vizPlayBtn = document.getElementById("vizPlayBtn");
  const vizPlayIcon = document.getElementById("vizPlayIcon");
  const vizPlayText = document.getElementById("vizPlayText");
  const vizModeTitle = document.getElementById("vizModeTitle");
  const vizActiveChapter = document.getElementById("vizActiveChapter");
  const vizTimecode = document.getElementById("vizTimecode");
  const vizPaceVal = document.getElementById("vizPaceVal");
  const vizAudioVal = document.getElementById("vizAudioVal");
  const vizGradeVal = document.getElementById("vizGradeVal");
  const nleTimeline = document.getElementById("nleTimeline");
  const nlePlayhead = document.getElementById("nlePlayhead");
  const nleClipEls = document.querySelectorAll(".nle-clip");
  const vizTabs = document.querySelectorAll("[data-viz-mode]");

  const vizModeMeta = {
    highlight: {
      totalSeconds: 270, // 04:30
      speed: 0.055,
      energy: 0.65,
      titleKey: "vizModeHighlight",
      paceKey: "vizPaceHighlight",
      audioKey: "vizAudioHighlight",
      gradeKey: "vizGradeHighlight"
    },
    reel: {
      totalSeconds: 45, // 00:45
      speed: 0.11,
      energy: 1.05,
      titleKey: "vizModeReel",
      paceKey: "vizPaceReel",
      audioKey: "vizAudioReel",
      gradeKey: "vizGradeReel"
    },
    full: {
      totalSeconds: 1440, // 24:00
      speed: 0.035,
      energy: 0.45,
      titleKey: "vizModeFull",
      paceKey: "vizPaceFull",
      audioKey: "vizAudioFull",
      gradeKey: "vizGradeFull"
    }
  };

  let currentVizMode = "highlight";
  let vizProgress = 0.12; // 0..1
  let vizPlaying = !prefersReducedMotion;
  let vizInView = false;
  let vizPhase = 0;

  const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  };

  const updateTimelineUI = () => {
    const meta = vizModeMeta[currentVizMode];
    const dict = i18nDict[activeLanguage] || i18nDict.en || {};

    if (nlePlayhead) {
      nlePlayhead.style.left = `${(vizProgress * 100).toFixed(2)}%`;
    }
    if (vizTimecode) {
      const currentSec = vizProgress * meta.totalSeconds;
      vizTimecode.textContent = `${formatTime(currentSec)} / ${formatTime(meta.totalSeconds)}`;
    }

    const chapterIndex = Math.min(4, Math.floor(vizProgress * 5));
    nleClipEls.forEach((clip, idx) => {
      clip.classList.toggle("is-active", idx === chapterIndex);
    });
    if (vizActiveChapter) {
      const chapKey = `vizChap${chapterIndex + 1}`;
      if (dict[chapKey]) vizActiveChapter.textContent = dict[chapKey];
    }
  };

  syncVisualizerTexts = () => {
    const meta = vizModeMeta[currentVizMode];
    const dict = i18nDict[activeLanguage] || i18nDict.en || {};
    if (vizModeTitle && dict[meta.titleKey]) vizModeTitle.textContent = dict[meta.titleKey];
    if (vizPaceVal && dict[meta.paceKey]) vizPaceVal.textContent = dict[meta.paceKey];
    if (vizAudioVal && dict[meta.audioKey]) vizAudioVal.textContent = dict[meta.audioKey];
    if (vizGradeVal && dict[meta.gradeKey]) vizGradeVal.textContent = dict[meta.gradeKey];
    if (vizPlayText) {
      vizPlayText.textContent = vizPlaying ? dict.vizPause || "Pause" : dict.vizPlay || "Play";
    }
    updateTimelineUI();
  };

  vizTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.vizMode;
      if (!vizModeMeta[mode]) return;
      currentVizMode = mode;
      vizTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      syncVisualizerTexts();
    });
  });

  if (vizPlayBtn) {
    vizPlayBtn.addEventListener("click", () => {
      vizPlaying = !vizPlaying;
      if (vizPlayIcon) vizPlayIcon.innerHTML = vizPlaying ? "&#9646;&#9646;" : "&#9654;";
      syncVisualizerTexts();
    });
  }

  if (nleTimeline) {
    nleTimeline.addEventListener("click", (event) => {
      const rect = nleTimeline.getBoundingClientRect();
      const ratio = Math.min(0.99, Math.max(0.01, (event.clientX - rect.left) / rect.width));
      vizProgress = ratio;
      updateTimelineUI();
    });
  }

  // Lightweight Audio Waveform Canvas (runs ONLY when #visualizer is visible on screen)
  if (vizCanvas) {
    const vCtx = vizCanvas.getContext("2d");
    const barCount = 44;

    const resizeVizCanvas = () => {
      const rect = vizCanvas.getBoundingClientRect();
      if (rect.width > 0) {
        vizCanvas.width = Math.floor(rect.width);
        vizCanvas.height = 82;
      }
    };
    resizeVizCanvas();
    window.addEventListener("resize", resizeVizCanvas, { passive: true });

    const renderWaveform = () => {
      const w = vizCanvas.width;
      const h = vizCanvas.height;
      if (!w || !h) return;

      vCtx.clearRect(0, 0, w, h);
      const meta = vizModeMeta[currentVizMode];
      const barStep = w / barCount;
      const barWidth = Math.max(2, barStep * 0.52);
      const playheadX = vizProgress * w;

      for (let i = 0; i < barCount; i++) {
        const x = i * barStep + (barStep - barWidth) * 0.5;
        const norm = i / barCount;
        const envelope = Math.sin(norm * Math.PI);
        const wave =
          Math.abs(Math.sin(i * 0.55 + vizPhase) * Math.cos(i * 0.22 - vizPhase * 0.65)) *
            meta.energy +
          0.18;
        const barH = Math.min(h - 10, Math.max(8, wave * envelope * (h - 8)));
        const y = (h - barH) * 0.5;

        vCtx.fillStyle = x <= playheadX ? "#c9a362" : "rgba(237, 212, 207, 0.28)";
        vCtx.fillRect(x, y, barWidth, barH);
      }
    };

    let lastTime = performance.now();
    const tickViz = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (vizInView && !document.hidden) {
        if (vizPlaying) {
          const meta = vizModeMeta[currentVizMode];
          vizPhase += dt * (2.6 * meta.energy + 1.2);
          vizProgress += dt * meta.speed;
          if (vizProgress >= 1) vizProgress = 0;
          updateTimelineUI();
        }
        renderWaveform();
      }
      requestAnimationFrame(tickViz);
    };

    if (vizSection && "IntersectionObserver" in window) {
      const vizObs = new IntersectionObserver(
        (entries) => {
          vizInView = entries[0].isIntersecting;
          if (vizInView) {
            resizeVizCanvas();
            renderWaveform();
          }
        },
        { threshold: 0.05 }
      );
      vizObs.observe(vizSection);
    } else {
      vizInView = true;
    }

    syncVisualizerTexts();
    renderWaveform();
    requestAnimationFrame(tickViz);
  }

  // Interactive Raw Log vs. Royal Colour Grade Comparison Slider
  const compareFrame = document.getElementById("compareFrame");
  const compareRawWrap = document.getElementById("compareRawWrap");
  const compareDivider = document.getElementById("compareDivider");
  const comparePercent = document.getElementById("comparePercent");

  if (compareFrame && compareRawWrap && compareDivider) {
    let isDraggingCompare = false;
    let currentPercent = 52;

    const setComparePercent = (pct) => {
      currentPercent = Math.min(95, Math.max(5, Math.round(pct)));
      compareRawWrap.style.clipPath = `inset(0 ${100 - currentPercent}% 0 0)`;
      compareDivider.style.left = `${currentPercent}%`;
      compareDivider.setAttribute("aria-valuenow", String(currentPercent));
      if (comparePercent) comparePercent.textContent = `${currentPercent}%`;
    };

    const updateFromClientX = (clientX) => {
      const rect = compareFrame.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setComparePercent(pct);
    };

    compareFrame.addEventListener("pointerdown", (event) => {
      isDraggingCompare = true;
      compareFrame.setPointerCapture(event.pointerId);
      updateFromClientX(event.clientX);
    });

    compareFrame.addEventListener("pointermove", (event) => {
      if (!isDraggingCompare) return;
      updateFromClientX(event.clientX);
    });

    const stopDrag = () => {
      isDraggingCompare = false;
    };
    compareFrame.addEventListener("pointerup", stopDrag);
    compareFrame.addEventListener("pointercancel", stopDrag);

    compareDivider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setComparePercent(currentPercent - 4);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setComparePercent(currentPercent + 4);
      }
    });
  }
});
