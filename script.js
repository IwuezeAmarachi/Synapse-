/* ══════════════════════════════════════════════════════════
   Synapse — landing page behaviour
   - generates the card-texture noise tile
   - places the design's "+" sparkles (420:11146) on the grids
   - mosaic cursor glow, hero tabs, brands ticker
   - testimonial carousel, banner dismiss, mobile menu
   ══════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* deterministic PRNG so the visuals don't change on reload */
  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ── noise tiles ─────────────────────────────────────────── */

  function makeNoiseTile(size, px, shades, seed) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d");
    const rnd = mulberry32(seed);
    for (let x = 0; x < size; x += px) {
      for (let y = 0; y < size; y += px) {
        ctx.fillStyle = shades[Math.floor(rnd() * shades.length)];
        ctx.fillRect(x, y, px, px);
      }
    }
    return "url(" + c.toDataURL() + ")";
  }

  const root = document.documentElement;
  /* faint gray checker used as texture on dark cards */
  root.style.setProperty(
    "--noise-card-url",
    makeNoiseTile(192, 4, [
      "#ffffff", "#9a9a9a", "#c0c0c0", "#6a6a6a", "#e0e0e0", "#808080"
    ], 202)
  );

  /* ── "+" sparkles (design 420:11146) ─────────────────────────
     a thin 16×16 plus centred on the grid lines / card corners */
  function addSparkle(parent, x, y) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.setAttribute("aria-hidden", "true");
    s.style.left = x;
    s.style.top = y;
    parent.appendChild(s);
  }

  /* steps: 8 sparkles where the rails/column lines cross the card edges.
     The 16×16 SVG is symmetric — cross centre at (8, 8) — so the offset
     is 8, putting the cross centre exactly on the intersection. */
  const stepsGrid = document.querySelector(".steps-grid");
  if (stepsGrid) {
    const xs = ["-8px", "calc(33.333% - 8px)", "calc(66.666% - 8px)", "calc(100% - 8px)"];
    const ys = ["-8px", "182px"];
    ys.forEach(function (y) { xs.forEach(function (x) { addSparkle(stepsGrid, x, y); }); });
  }

  /* features: one sparkle on every card corner (design shows all four) */
  document.querySelectorAll(".fcard").forEach(function (card) {
    ["-8px", "calc(100% - 8px)"].forEach(function (y) {
      ["-8px", "calc(100% - 8px)"].forEach(function (x) { addSparkle(card, x, y); });
    });
  });

  /* ── mosaic glow ─────────────────────────────────────────────
     a mosaic canvas rests dim; near the cursor it lights up softly
     (never fully bright) and fades back as the cursor moves away.
     The design exports carry their Figma opacity baked into alpha,
     so restPasses/litPasses stack the same image for each exposure. */
  function setupMosaicGlow(canvas, src, opt) {
    if (!canvas) return;
    let bw = 0, bh = 0, darkLayer, brightLayer, heatMap, litLayer;
    const img = new Image();
    img.src = src;

    function tile(ctx, passes) {
      for (let k = 0; k < passes; k++) {
        for (let ty = 0; ty < bh; ty += opt.tileH) {
          for (let tx = 0; tx < bw; tx += opt.tileW) {
            ctx.drawImage(img, tx, ty, opt.tileW, opt.tileH);
          }
        }
      }
    }

    function build() {
      bw = canvas.width = canvas.offsetWidth;
      bh = canvas.height = canvas.offsetHeight;
      if (!bw || !bh || !img.complete || !img.naturalWidth) return;
      darkLayer = document.createElement("canvas");
      brightLayer = document.createElement("canvas");
      heatMap = document.createElement("canvas");
      litLayer = document.createElement("canvas");
      darkLayer.width = brightLayer.width = heatMap.width = litLayer.width = bw;
      darkLayer.height = brightLayer.height = heatMap.height = litLayer.height = bh;
      const dc = darkLayer.getContext("2d");
      dc.fillStyle = "#171717";
      dc.fillRect(0, 0, bw, bh);
      tile(dc, opt.restPasses);
      const bc = brightLayer.getContext("2d");
      bc.fillStyle = "#171717";
      bc.fillRect(0, 0, bw, bh);
      tile(bc, opt.litPasses);
      canvas.getContext("2d").drawImage(darkLayer, 0, 0);
    }
    img.onload = build;
    build();
    window.addEventListener("load", build);
    let rebuildTimer;
    window.addEventListener("resize", function () {
      clearTimeout(rebuildTimer);
      rebuildTimer = setTimeout(build, 150);
    });

    if (!window.matchMedia("(hover: hover)").matches) return;
    const R = opt.radius;
    let gx = null, gy = null, energy = 0, raf = null;

    function frame() {
      raf = null;
      if (!bw || !bh || !darkLayer) return;
      const hc = heatMap.getContext("2d");
      /* fade existing heat — this is the trailing after-glow */
      hc.globalCompositeOperation = "destination-out";
      hc.fillStyle = "rgba(0,0,0,0.14)";
      hc.fillRect(0, 0, bw, bh);
      hc.globalCompositeOperation = "source-over";
      if (gx !== null) {
        const rg = hc.createRadialGradient(gx, gy, 0, gx, gy, R);
        rg.addColorStop(0, "rgba(255,255,255,0.32)");
        rg.addColorStop(0.6, "rgba(255,255,255,0.13)");
        rg.addColorStop(1, "rgba(255,255,255,0)");
        hc.fillStyle = rg;
        hc.fillRect(gx - R, gy - R, R * 2, R * 2);
        energy = 1;
      } else {
        energy *= 0.92;
      }
      /* lit = bright mosaic shown only where there is heat */
      const lc = litLayer.getContext("2d");
      lc.clearRect(0, 0, bw, bh);
      lc.drawImage(brightLayer, 0, 0);
      lc.globalCompositeOperation = "destination-in";
      lc.drawImage(heatMap, 0, 0);
      lc.globalCompositeOperation = "source-over";
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, bw, bh);
      ctx.drawImage(darkLayer, 0, 0);
      ctx.drawImage(litLayer, 0, 0);
      if (gx !== null || energy > 0.02) raf = requestAnimationFrame(frame);
    }

    window.addEventListener("mousemove", function (e) {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x > -R && y > -R && x < r.width + R && y < r.height + R) {
        gx = x;
        gy = y;
        if (!raf) raf = requestAnimationFrame(frame);
      } else if (gx !== null) {
        gx = null;
        if (!raf) raf = requestAnimationFrame(frame);
      }
    });
  }

  /* band (361:35521, 12% baked) and dashboard backdrop (361:35519, 8% baked) */
  setupMosaicGlow(document.getElementById("heroBand"), "assets/band-mosaic.png",
    { tileW: 1238, tileH: 91, restPasses: 2, litPasses: 5, radius: 80 });
  setupMosaicGlow(document.getElementById("heroPicMosaic"), "assets/pic-mosaic.png",
    { tileW: 1238, tileH: 961, restPasses: 2, litPasses: 5, radius: 130 });
  /* footer mosaic field (403:4465) — same cursor glow closes the page */
  setupMosaicGlow(document.getElementById("footerMosaic"), "assets/pic-mosaic.png",
    { tileW: 1238, tileH: 961, restPasses: 2, litPasses: 5, radius: 130 });

  /* ── hero tabs — swap the dashboard / search-modal picture ── */
  const heroTabs = document.querySelectorAll(".hero-tabs .tab");
  const heroPic = document.getElementById("heroPic");
  heroTabs.forEach(function (tab) {
    /* preload so the swap is instant */
    if (tab.dataset.pic) new Image().src = tab.dataset.pic;
    tab.addEventListener("click", function () {
      heroTabs.forEach(function (t) { t.classList.remove("tab-active"); });
      tab.classList.add("tab-active");
      if (heroPic && tab.dataset.pic) {
        heroPic.src = tab.dataset.pic;
        heroPic.alt = tab.dataset.alt || heroPic.alt;
      }
    });
  });

  /* ── brands ticker — clone the set so the marquee loops seamlessly ── */
  const brandsTrack = document.querySelector(".brands-track");
  if (brandsTrack && brandsTrack.children.length === 1) {
    const clone = brandsTrack.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    brandsTrack.appendChild(clone);
  }

  /* ── testimonial carousel ────────────────────────────────── */
  const TESTIMONIALS = [
    {
      quote: 'We reduced late payments by 90% after <br />using the smart scheduling tools. <br /><em>That alone was worth it.</em> <br />make decisions faster."',
      name: "Joan Abreu",
      role: "Head of Engineering",
      avatar: "assets/avatar-joan.png"
    },
    {
      quote: '"Synapse gave us one clear view of <br />every account we run. <br /><em>Closing the books takes hours, not days.</em> <br />Our team never looked back."',
      name: "Maya Chen",
      role: "Finance Lead",
      avatar: "assets/avatar-maya.jpg"
    },
    {
      quote: '"The automated savings rules quietly <br />built our runway back up. <br /><em>Six months of buffer in one quarter.</em> <br />It felt effortless."',
      name: "David Okafor",
      role: "Founder & CEO",
      avatar: "assets/avatar-david.jpg"
    },
    {
      quote: '"Spending insights caught subscriptions <br />we forgot we were paying for. <br /><em>We cut costs by 30% in a month.</em> <br />The dashboard pays for itself."',
      name: "Sofia Almeida",
      role: "Operations Manager",
      avatar: "assets/avatar-sofia.jpg"
    },
    {
      quote: '"Transfers that used to need three tools <br />now happen in a couple of taps. <br /><em>Our contractors get paid on time,</em> <br />every single time."',
      name: "Liam Carter",
      role: "Head of Product",
      avatar: "assets/avatar-liam.jpg"
    }
  ];

  document.querySelectorAll(".t-card").forEach(function (card) {
    const slide = card.querySelector(".t-slide");
    const arrows = card.querySelectorAll(".t-arrows button");
    if (!slide || arrows.length !== 2) return;
    const quote = slide.querySelector("blockquote");
    const avatar = slide.querySelector(".t-author img:not(.t-brand)");
    const name = slide.querySelector(".t-author b");
    const role = slide.querySelector(".t-role");
    let index = 0;
    let busy = false;

    /* preload avatars so slides swap without a flash */
    TESTIMONIALS.forEach(function (t) { new Image().src = t.avatar; });

    function show(next) {
      if (busy) return;
      busy = true;
      slide.classList.add("t-fading");
      setTimeout(function () {
        index = (next + TESTIMONIALS.length) % TESTIMONIALS.length;
        const t = TESTIMONIALS[index];
        quote.innerHTML = t.quote;
        avatar.src = t.avatar;
        avatar.alt = t.name;
        name.textContent = t.name;
        role.textContent = t.role;
        slide.classList.remove("t-fading");
        busy = false;
      }, 280);
    }

    arrows[0].addEventListener("click", function () { show(index - 1); });
    arrows[1].addEventListener("click", function () { show(index + 1); });
  });

  /* ── pricing billing toggle — 20% off when billed yearly ── */
  const billingToggle = document.getElementById("billingToggle");
  if (billingToggle) {
    const prices = document.querySelectorAll(".p-price b[data-m]");
    billingToggle.addEventListener("change", function () {
      prices.forEach(function (b) {
        b.textContent = billingToggle.checked ? b.dataset.y : b.dataset.m;
      });
    });
  }

  /* ── FAQ accordion — one item open at a time ── */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const q = item.querySelector(".faq-q");
    q.addEventListener("click", function () {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-q i").className = "ri-add-line";
      });
      if (!wasOpen) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
        q.querySelector("i").className = "ri-subtract-line";
      }
    });
  });

  /* ── blog post detail renderer (post.html?p=slug, data in posts.js) ── */
  const postBody = document.getElementById("postBody");
  if (postBody && window.POSTS) {
    const slug = new URLSearchParams(location.search).get("p");
    const post = window.POSTS[slug];
    if (!post) {
      location.replace("blog.html");
    } else {
      document.title = post.title + " — Synapse Blog";
      document.getElementById("postCat").textContent = post.catLabel;
      document.getElementById("postTitle").textContent = post.title;
      document.getElementById("postAuthor").textContent = post.author;
      document.getElementById("postDate").textContent = post.date;
      const avatar = document.getElementById("postAvatar");
      avatar.src = post.avatar;
      avatar.alt = post.author;
      const cover = document.getElementById("postCover");
      cover.src = post.cover;
      cover.alt = post.title;
      postBody.innerHTML = post.body;

      /* three other posts, newest first order as authored */
      const related = document.getElementById("relatedGrid");
      Object.keys(window.POSTS)
        .filter(function (s) { return s !== slug; })
        .slice(0, 3)
        .forEach(function (s) {
          const p = window.POSTS[s];
          const a = document.createElement("a");
          a.className = "blog-card";
          a.href = "post.html?p=" + s;
          a.innerHTML =
            '<img class="cover" src="' + p.cover + '" alt="" />' +
            "<h3></h3><p></p>" +
            '<div class="blog-meta"><img src="' + p.avatar + '" alt="" /><b></b> · <span>' + p.date + "</span></div>";
          a.querySelector("h3").textContent = p.title;
          a.querySelector("p").textContent = p.excerpt;
          a.querySelector(".blog-meta b").textContent = p.author;
          related.appendChild(a);
        });
    }
  }

  /* ── blog category filter ── */
  const blogTabs = document.querySelectorAll(".blog-tab");
  if (blogTabs.length) {
    const blogCards = document.querySelectorAll(".blog-card");
    blogTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        blogTabs.forEach(function (t) { t.classList.remove("on"); });
        tab.classList.add("on");
        const cat = tab.dataset.cat;
        blogCards.forEach(function (card) {
          card.hidden = cat !== "all" && card.dataset.cat !== cat;
        });
      });
    });
  }

  /* ── motion: scroll-reveals + page enter/leave (skipped for reduced motion) ── */
  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const revealTargets = document.querySelectorAll(
      ".hero-content h1, .hero-content p, .hero-actions, .hero-tabs, .hero-pic," +
      ".steps-head > div, .step-desc, .widget, .section-title, .fcard," +
      ".t-card, .pricing-head > div, .p-card, .faq-item, .faq-contact," +
      ".blog-card, .blog-tabs, .cmp-table-wrap, .post-hero, .post-cover, .post-body," +
      ".footer-cta > *, .ph-panel > h1, .ph-panel > p, .ph-panel > label"
    );
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });

    /* stagger the reveals inside each group, in DOM order */
    document.querySelectorAll(
      ".steps-grid, .fcol, .pricing-grid, .blog-grid, .faq-list, .hero-content, .ph-panel"
    ).forEach(function (group) {
      group.querySelectorAll(".reveal").forEach(function (el, i) {
        el.style.transitionDelay = i * 90 + "ms";
      });
    });

    /* smooth wheel scrolling — Framer-style lerp, intensity 16 (0.16).
       Native scrolling underneath, so sticky nav and reveals keep working. */
    if (window.matchMedia("(hover: hover)").matches) {
      let target = window.scrollY;
      let current = window.scrollY;
      let raf = null;
      function maxScroll() {
        return document.documentElement.scrollHeight - window.innerHeight;
      }
      function step() {
        current += (target - current) * 0.16;
        if (Math.abs(target - current) < 0.5) {
          current = target;
          raf = null;
        } else {
          raf = requestAnimationFrame(step);
        }
        window.scrollTo({ top: current, behavior: "instant" });
      }
      window.addEventListener("wheel", function (e) {
        if (e.ctrlKey) return; /* pinch zoom */
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; /* horizontal pan (compare table) */
        e.preventDefault();
        const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
        if (!raf) {
          target = window.scrollY;
          current = window.scrollY;
        }
        target = Math.max(0, Math.min(maxScroll(), target + delta));
        if (!raf) raf = requestAnimationFrame(step);
      }, { passive: false });
    }
  }

  /* banner dismiss */
  const banner = document.getElementById("banner");
  const close = document.getElementById("bannerClose");
  if (close) {
    close.addEventListener("click", function () {
      banner.style.display = "none";
    });
  }

  /* mobile menu */
  const nav = document.querySelector(".nav");
  const burger = document.getElementById("navBurger");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      const open = nav.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.querySelector("i").className = open ? "ri-close-line" : "ri-menu-line";
    });
    /* close the menu if the viewport grows back to desktop */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100 && nav.classList.contains("menu-open")) {
        nav.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
        burger.querySelector("i").className = "ri-menu-line";
      }
    });
    /* tapping any menu link closes the menu and lets navigation happen */
    document.querySelectorAll(".nav-mobile a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
        burger.querySelector("i").className = "ri-menu-line";
      });
    });
  }

  /* ── auth page: tab toggle, password eyes, live password checks ── */
  const authTabs = document.querySelectorAll(".auth-tab");
  if (authTabs.length) {
    const segThumb = document.getElementById("authSegThumb");
    const panes = {
      login: document.getElementById("paneLogin"),
      signup: document.getElementById("paneSignup"),
    };
    function setAuthTab(name) {
      authTabs.forEach(function (t) {
        const on = t.dataset.pane === name;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      panes.login.hidden = name !== "login";
      panes.signup.hidden = name !== "signup";
      segThumb.style.transform = name === "signup" ? "translateX(100%)" : "translateX(0)";
      document.title = (name === "signup" ? "Sign up" : "Log in") + " — Synapse";
    }
    authTabs.forEach(function (t) {
      t.addEventListener("click", function () { setAuthTab(t.dataset.pane); });
    });
    /* in-card links like "Already have an account? Log in" */
    document.querySelectorAll("[data-go]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        setAuthTab(link.dataset.go);
      });
    });
    if (location.hash === "#signup") setAuthTab("signup");

    document.querySelectorAll(".f-eye").forEach(function (eye) {
      eye.addEventListener("click", function () {
        const input = eye.parentElement.querySelector("input");
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        eye.querySelector("i").className = show ? "ri-eye-line" : "ri-eye-off-line";
        eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
      });
    });

    const suPass = document.getElementById("suPass");
    if (suPass) {
      const pwRules = {
        len: function (v) { return v.length >= 8; },
        letter: function (v) { return /[a-zA-Z]/.test(v); },
        num: function (v) { return /\d/.test(v); },
        special: function (v) { return /[^a-zA-Z0-9\s]/.test(v); },
        space: function (v) { return v.length > 0 && !/\s/.test(v); },
      };
      suPass.addEventListener("input", function () {
        document.querySelectorAll(".pw-check").forEach(function (c) {
          const ok = pwRules[c.dataset.rule](suPass.value);
          c.classList.toggle("ok", ok);
          c.querySelector("i").className = ok ? "ri-checkbox-circle-fill" : "ri-close-circle-line";
        });
      });
    }

    /* demo forms — no backend yet */
    document.querySelectorAll(".auth-form").forEach(function (f) {
      f.addEventListener("submit", function (e) { e.preventDefault(); });
    });
  }
})();
