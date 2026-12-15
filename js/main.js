/* ==========================================================================
   JESSICA DONOHO — PORTFOLIO SCRIPTS
   Small, dependency-free helpers shared by every page.

   WHAT'S IN HERE:
     1. Mark that JavaScript is running
     2. Mobile menu toggle
     3. Image placeholders (shows file name when an image is missing)
     4. Scroll-reveal (fade things in as you scroll)
     5. Case-study table of contents highlighting
     6. Footer year
     7. Tabs (e.g. Lo-fi / Mid-fi wireframes)
     8. Image carousels (arrow buttons, dots, counter)
     9. Click-to-load embeds (e.g. the Figma prototype)
   10. Screen lightbox (click a hi-fi screen to open it full size)
    11. Sakura petals (nav link hover, or opening the phone menu)
    12. Copy-email button
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. MARK THAT JAVASCRIPT IS RUNNING
     The <html> tag starts with class "no-js". We swap it so CSS knows JS works
     (used by the .reveal animation — without JS, content just shows normally).
     ------------------------------------------------------------------------ */
  document.documentElement.classList.replace("no-js", "js");


  /* ------------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
     On phones, the hamburger button opens/closes the nav links.
     ------------------------------------------------------------------------ */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu after tapping a link
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }


  /* ------------------------------------------------------------------------
     3. IMAGE PLACEHOLDERS
     If an <img> inside a <figure> fails to load (because you haven't added
     the file yet), we add .is-missing to the figure. CSS then shows a dashed
     box saying which file to add. Drop the file in /images and it's fixed.
     ------------------------------------------------------------------------ */
  document.querySelectorAll("figure img").forEach((img) => {
    const figure = img.closest("figure");
    figure.dataset.file = img.getAttribute("src");   // file name shown in the box

    const markMissing = () => figure.classList.add("is-missing");
    img.addEventListener("error", markMissing);
    // Catch images that already failed before this script ran
    if (img.complete && img.naturalWidth === 0) markMissing();
  });


  /* ------------------------------------------------------------------------
     4. SCROLL-REVEAL
     Anything with class="reveal" fades up the first time it enters the screen.
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);   // only animate once
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Very old browsers: just show everything
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }


  /* ------------------------------------------------------------------------
     5. CASE-STUDY TABLE OF CONTENTS
     Highlights the link in the sidebar ("trail map") for the section you're
     currently reading. Only runs on pages that have a .toc.
     ------------------------------------------------------------------------ */
  const tocLinks = document.querySelectorAll(".toc a");

  if (tocLinks.length && "IntersectionObserver" in window) {
    const byId = {};
    tocLinks.forEach((a) => (byId[a.getAttribute("href").slice(1)] = a));

    const tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((a) => a.classList.remove("is-active"));
          const active = byId[entry.target.id];
          if (active) active.classList.add("is-active");
        });
      },
      // A section counts as "current" when it crosses the upper-middle of the screen
      { rootMargin: "-30% 0px -60% 0px" }
    );

    document.querySelectorAll(".cs-section[id]").forEach((s) => tocObserver.observe(s));
  }


  /* ------------------------------------------------------------------------
     6. FOOTER YEAR — keeps the © year current automatically
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });


  /* ------------------------------------------------------------------------
     7. TABS
     Markup: a [role="tablist"] of [role="tab"] buttons, each with
     aria-controls pointing at a [role="tabpanel"]. Click or use ← / → keys.
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];

    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        const next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });


  /* ------------------------------------------------------------------------
     8. IMAGE CAROUSELS
     Markup: .carousel > .carousel-frame with .carousel-slide figures and
     .prev / .next buttons, plus .carousel-count and .carousel-dots. Shows one
     slide at a time and wraps around at the ends. Any number of slides works.
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const count = carousel.querySelector(".carousel-count");
    const dotsWrap = carousel.querySelector(".carousel-dots");
    let current = 0;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show image ${i + 1}`);
      dot.addEventListener("click", () => show(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, j) => (s.hidden = j !== current));
      dots.forEach((d, j) => d.setAttribute("aria-current", j === current));
      count.textContent = `${current + 1} / ${slides.length}`;
    }

    carousel.querySelector(".prev").addEventListener("click", () => show(current - 1));
    carousel.querySelector(".next").addEventListener("click", () => show(current + 1));
    carousel.addEventListener("keydown", (e) => {
      if (e.target.closest('[role="tab"]')) return;
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    show(0);
  });


  /* ------------------------------------------------------------------------
     9. CLICK-TO-LOAD EMBEDS
     Markup: .embed with data-embed-src (and data-embed-title) wrapping a
     .embed-load button. The iframe is only created on click, so heavy embeds
     (and any alerts they throw, like Figma's WebGL error) wait for the visitor.
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".embed[data-embed-src]").forEach((embed) => {
    embed.querySelector(".embed-load").addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = embed.dataset.embedSrc;
      iframe.title = embed.dataset.embedTitle || "Embedded content";
      iframe.allowFullscreen = true;
      embed.replaceChildren(iframe);
    });
  });


  /* ------------------------------------------------------------------------
     10. SCREEN LIGHTBOX
     Every <figure> inside a .hifi-collage opens full size in an overlay.
       open   : click, or Enter / Space on a focused screen
       close  : the X, a click on the backdrop, Delete, or Escape
       browse : the arrow buttons, the arrow keys, or the space bar
     Screens from every collage on the page form one list, so you can page
     through all of them without closing. Focus is trapped while open and
     restored to the screen you came from on close.
     ------------------------------------------------------------------------ */
  const shots = [...document.querySelectorAll(".hifi-collage figure")].filter(
    (fig) => fig.querySelector("img")
  );

  if (shots.length) {
    const EXPAND_ICON =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7" /></svg>';

    /* Badge + button semantics on each screen. */
    shots.forEach((fig, i) => {
      const img = fig.querySelector("img");
      const cap = fig.querySelector("figcaption");
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute(
        "aria-label",
        "Open " + (cap ? cap.textContent.trim() : img.alt || "screen") + " full size"
      );
      const badge = document.createElement("span");
      badge.className = "hifi-expand";
      badge.innerHTML = EXPAND_ICON;
      fig.insertBefore(badge, fig.firstChild);
      fig.addEventListener("click", () => open(i));
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          /* Stop here: otherwise this same keypress reaches the document
             handler below, which would read the now-open box and page on. */
          e.stopPropagation();
          open(i);
        }
      });
    });

    /* Overlay markup, built once. */
    const box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Screen viewer");
    box.innerHTML =
      '<div class="lightbox-bar">' +
        '<button class="lightbox-close" type="button" aria-label="Close viewer">&times;</button>' +
      "</div>" +
      '<div class="lightbox-stage">' +
        '<button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous screen">&#8592;</button>' +
        '<img class="lightbox-img" alt="" />' +
        '<button class="lightbox-nav lightbox-next" type="button" aria-label="Next screen">&#8594;</button>' +
      "</div>" +
      '<div class="lightbox-foot">' +
        '<p class="lightbox-caption"></p>' +
        '<p class="lightbox-count" aria-live="polite"></p>' +
      "</div>";
    document.body.appendChild(box);

    const lbImg   = box.querySelector(".lightbox-img");
    const lbCap   = box.querySelector(".lightbox-caption");
    const lbCount = box.querySelector(".lightbox-count");
    const btnPrev = box.querySelector(".lightbox-prev");
    const btnNext = box.querySelector(".lightbox-next");
    const btnClose= box.querySelector(".lightbox-close");

    let current = 0;
    let lastFocus = null;

    function show(i) {
      current = (i + shots.length) % shots.length;
      const fig = shots[current];
      const img = fig.querySelector("img");
      const cap = fig.querySelector("figcaption");
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      lbCap.textContent = cap ? cap.textContent.trim() : "";
      lbCount.textContent = current + 1 + " of " + shots.length;
    }

    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add("lightbox-open");
      requestAnimationFrame(() => box.classList.add("is-open"));
      btnClose.focus();
    }

    function close() {
      box.classList.remove("is-open");
      box.hidden = true;
      document.body.classList.remove("lightbox-open");
      /* Land on the screen they were last looking at, so the page and the
         keyboard agree about where you are. Falls back to whatever had focus. */
      const back = shots[current] || lastFocus;
      if (back && back.focus) back.focus({ preventScroll: false });
    }

    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", () => show(current - 1));
    btnNext.addEventListener("click", () => show(current + 1));

    /* A click on the backdrop closes; a click on the image or a button does not. */
    box.addEventListener("click", (e) => {
      if (!e.target.closest(".lightbox-img, .lightbox-nav, .lightbox-close")) close();
    });

    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      switch (e.key) {
        case "Escape":
        case "Delete":
        case "Del":
          e.preventDefault(); close(); break;
        case "ArrowLeft":
          e.preventDefault(); show(current - 1); break;
        case "ArrowRight":
          e.preventDefault(); show(current + 1); break;
        case " ":
        case "Spacebar":
          /* Space pages forward, and must not scroll the page behind. */
          e.preventDefault();
          show(current + (e.shiftKey ? -1 : 1));
          break;
        case "Tab": {
          /* Keep focus inside the overlay. */
          const stops = [btnClose, btnPrev, btnNext];
          const at = stops.indexOf(document.activeElement);
          e.preventDefault();
          const next = e.shiftKey ? at - 1 : at + 1;
          stops[(next + stops.length) % stops.length].focus();
          break;
        }
      }
    });
  }


  /* ------------------------------------------------------------------------
     11. SAKURA PETALS
     Hovering a nav link with a mouse, or opening the phone menu, drops a few
     petals from that control. The cooldown and on-screen cap stop a sweep
     across the nav from flooding the page. Petals go on <body> because the
     header's backdrop-filter would otherwise trap position: fixed.
     Look of the petals: .petal in css/styles.css.
     ------------------------------------------------------------------------ */
  // const MAX_PETALS = 18;       // most petals on screen at once
  // const COOLDOWN_MS = 500;     // shortest gap between bursts
  // const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  // const between = (min, max) => min + Math.random() * (max - min);
  // let petalCount = 0;
  // let lastBurst = -Infinity;

  // function releasePetals(source) {
  //   const now = performance.now();
  //   if (reducedMotion.matches || now - lastBurst < COOLDOWN_MS) return;

  //   const burst = Math.min(4 + Math.floor(Math.random() * 3), MAX_PETALS - petalCount);
  //   if (burst <= 0) return;
  //   lastBurst = now;

  //   const box = source.getBoundingClientRect();
  //   for (let i = 0; i < burst; i++) {
  //     const petal = document.createElement("span");
  //     const duration = between(1500, 2200);
  //     const delay = between(0, 250);
  //     const size = between(9, 14);

  //     petal.className = "petal";
  //     petal.setAttribute("aria-hidden", "true");
  //     petal.style.left = `${between(box.left, box.right)}px`;
  //     petal.style.top = `${box.bottom - 4}px`;
  //     petal.style.width = `${size}px`;
  //     petal.style.height = `${size * 0.8}px`;
  //     petal.style.animationDuration = `${duration}ms`;
  //     petal.style.animationDelay = `${delay}ms`;
  //     petal.style.setProperty("--drift", `${between(-70, 70)}px`);
  //     petal.style.setProperty("--fall", `${between(220, 360)}px`);
  //     petal.style.setProperty("--spin", `${between(-300, 300)}deg`);

  //     document.body.appendChild(petal);
  //     petalCount++;
  //     setTimeout(() => {
  //       petal.remove();
  //       petalCount--;
  //     }, duration + delay);
  //   }
  // }

  // document.querySelectorAll(".nav-links a").forEach((link) => {
  //   link.addEventListener("pointerenter", (e) => {
  //     if (e.pointerType === "mouse") releasePetals(link);
  //   });
  // });

  // if (toggle && links) {
  //   toggle.addEventListener("click", () => {
  //     if (links.classList.contains("is-open")) releasePetals(toggle);
  //   });
  // }


  /* ------------------------------------------------------------------------
     12. COPY-EMAIL BUTTON
     Markup: <button class="copy-email" data-copy="address">. Shows "Copied!"
     for two seconds. Browsers only offer the modern clipboard on https, so
     execCommand is the fallback for other pages.
     ------------------------------------------------------------------------ */
  function copyWithSelection(text) {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }

  document.querySelectorAll(".copy-email").forEach((button) => {
    const label = button.textContent;
    let resetTimer;

    button.addEventListener("click", async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        copied = true;
      } catch {
        copied = copyWithSelection(button.dataset.copy);
      }
      button.textContent = copied ? "Copied!" : "Couldn't copy";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => (button.textContent = label), 2000);
    });
  });
})();


/* ==========================================================================
   REDESIGN · DEC 2026
   Home-page pieces added in the December redesign. Each part checks that
   its elements exist, so this file still works on every other page.
     a. Hero name: letters turn cream where they cross the photo
     b. Ticket barcode
     c. Komorebi: leaf shadows drift a little; the cursor nudges them
     d. Butterfly flutters when the cursor passes over it
     e. Photo roll: two stacked prints with camera-style text
   ========================================================================== */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* a. Hero name ----------------------------------------------------------- */
  const name = document.getElementById("hero-name");
  const photoFrame = document.querySelector(".hero-photo .frame");
  if (name && photoFrame) {
    const ghost = document.createElement("div");
    ghost.className = "ghost";
    ghost.setAttribute("aria-hidden", "true");
    ghost.innerHTML = name.innerHTML;
    photoFrame.appendChild(ghost);
    const place = () => {
      const a = name.getBoundingClientRect();
      const b = photoFrame.getBoundingClientRect();
      ghost.style.left = a.left - b.left + "px";
      ghost.style.top = a.top - b.top + "px";
      ghost.style.width = a.width + "px";
    };
    place();
    window.addEventListener("resize", place);
    if (document.fonts) document.fonts.ready.then(place);
    /* Re-place the ghost whenever the name or photo changes size, e.g. when CSS breakpoints apply */
    if ("ResizeObserver" in window) new ResizeObserver(place).observe(name), new ResizeObserver(place).observe(photoFrame);
    window.addEventListener("load", place);
  }

  /* b. Barcode ------------------------------------------------------------- */
  const barcode = document.getElementById("barcode");
  if (barcode) {
    const widths = [2,1,3,1,1,2,1,3,2,1,1,2,3,1,2,1,1,3,1,2,2,1,3,1,1,2,1,1,3,2,1,2];
    let x = 0, bars = "";
    widths.forEach((w, i) => {
      if (x >= 92) return;
      if (i % 2 === 0) bars += `<rect x="${x}" width="${w}" height="38"/>`;
      x += w + 0.6;
    });
    barcode.innerHTML = bars;
  }

  /* c + d. Komorebi and butterfly ----------------------------------------- */
  const hero = document.getElementById("hero");
  const near = hero && hero.querySelector(".leaves .near");
  const bfly = document.getElementById("bfly");
  if (hero && near) {
    let px = null, py = 0, tx = 0, ty = 0, ox = 0, oy = 0, cool = 0, visible = true;
    new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(hero);

    hero.addEventListener("pointermove", (e) => {
      if (px !== null) {
        tx = Math.max(-6, Math.min(6, tx + (e.clientX - px) * 0.02));
        ty = Math.max(-4, Math.min(4, ty + (e.clientY - py) * 0.02));
      }
      px = e.clientX; py = e.clientY;
      if (bfly && performance.now() > cool) {
        const b = bfly.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
        if (dx * dx + dy * dy < (b.width * 0.9) ** 2) {
          bfly.classList.remove("flick");
          void bfly.offsetWidth;            // restart the animation
          bfly.classList.add("flick");
          cool = performance.now() + 2500;
        }
      }
    });
    hero.addEventListener("pointerleave", () => (px = null));

    if (!reduceMotion) {
      const loop = (now) => {
        if (visible) {
          const t = now / 1000;
          tx *= 0.985; ty *= 0.985;
          ox += (tx - ox) * 0.03; oy += (ty - oy) * 0.03;
          near.style.transform = `translate3d(${Math.sin(t * 0.12) * 3 + ox}px, ${Math.cos(t * 0.09) * 2 + oy}px, 0)`;
          near.style.opacity = 0.18 + Math.sin(t * 0.2) * 0.05;
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  /* e. Photo roll ---------------------------------------------------------- */
  const stack = document.getElementById("stack");
  if (stack) {
    // [file, alt text, caption]. Add a photo by adding a line here.
    const ROLL = [
      ["images/photos/photoex1.jpg", "a hand grabbing a crab", "okinawa"],
      ["images/photos/photoex2.jpg", "window with curtains", "village walk"],
      ["images/photos/photoex3.jpg", "busan intersection with two people talking", "busan intersection"],
      ["images/photos/photoex4.jpg", "curled up dead leaf", "near winter"],
      ["images/photos/photoex5.jpg", "boat in a jungle overgrown with foliage", "jungle boat"],
      ["images/photos/photoex6.jpg", "flowers at a flower stand", "for a lover"],
      ["images/photos/photoex7.jpg", "building with cute graffiti", "seoul city walk"],
    ];
    const N = ROLL.length;
    let cur = 0, busy = false;
    let front = document.getElementById("print-a");
    let back = document.getElementById("print-b");
    const pad = (n) => String(n).padStart(2, "0");

    const fill = (el, i, isFront) => {
      const img = el.querySelector("img");
      img.src = ROLL[i][0];
      img.alt = isFront ? ROLL[i][1] : "";
      el.querySelector(".fno").textContent = `▶ 100-${String(i + 1).padStart(4, "0")}`;
      el.querySelector(".cnt").textContent = `${i + 1}/${N}`;
      el.querySelector(".cap").textContent = ROLL[i][2];
    };
    const label = () => {
      document.getElementById("roll-cap").textContent = `frame ${pad(cur + 1)} · ${ROLL[cur][2]}`;
    };
    fill(front, 0, true); fill(back, 1, false); label();

    const go = (d) => {
      if (busy) return;
      cur = (cur + d + N) % N;
      if (reduceMotion) { fill(front, cur, true); fill(back, (cur + 1) % N, false); label(); return; }
      busy = true;
      if (d < 0) fill(back, cur, false);   // going back: put that photo behind first
      front.className = "print out";
      back.className = "print front";
      setTimeout(() => {
        [front, back] = [back, front];
        front.querySelector("img").alt = ROLL[cur][1];
        back.style.transition = "none";
        back.className = "print back";
        fill(back, (cur + 1) % N, false);
        void back.offsetWidth;
        back.style.transition = "";
        busy = false;
      }, 560);
      label();
    };

    document.getElementById("roll-prev").addEventListener("click", () => go(-1));
    document.getElementById("roll-next").addEventListener("click", () => go(1));
    document.getElementById("roll-info").addEventListener("click", (e) => {
      const on = stack.classList.toggle("clean");
      e.currentTarget.setAttribute("aria-pressed", on);
    });
    let sx = null;
    stack.addEventListener("pointerdown", (e) => (sx = e.clientX));
    stack.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const d = e.clientX - sx; sx = null;
      go(Math.abs(d) > 30 && d > 0 ? -1 : 1);
    });
    stack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
    });
  }
})();

/* ==========================================================================
   13. HAND-DRAWN CARD EDGES
   Each card gets a loose, marker-style outline drawn at its real size, so
   long wide cards and small square ones both keep their shape. The result is
   stored in the --wave custom property, which css/styles.css reads.
   ========================================================================== */
(function () {
  "use strict";

  var SELECTOR = [
    ".edu-card", ".meta-grid", ".stat", ".stat-tile", ".card", ".phases li",
    ".owned li", ".persona", ".quote", ".pcard", ".ds-tile", ".table-wrap",
    ".hp-note", ".prompt-block", ".chart", ".flow li", ".tree li"
  ].join(",");

  var INK = { line: "#9DB896", moss: "#5B7F53", sunset: "#A64B21", golden: "#D9A441" };
  var STAT_ORDER = ["moss", "sunset", "golden"];   // matches the old nth-child colours

  function colourFor(el) {
    if (el.matches(".stat")) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      return STAT_ORDER[i % 3];
    }
    if (el.matches(".stat-tile")) return "moss";
    if (el.matches(".prompt-block")) return "sunset";
    return "line";
  }

  // Random-looking but repeatable: the same card always gets the same wobble.
  function rng(seed) {
    var x = seed || 1;
    return function () { x = (x * 16807) % 2147483647; return x / 2147483647; };
  }

  // Points around a rounded rectangle, nudged outward/inward by a slow drift.
  function driftPath(w, h, r, inset, amp, cycle, phase, seed) {
    var rand = rng(seed);
    var a = inset, b = w - inset, c = h - inset;
    var rr = Math.min(r, (b - a) / 2, (c - a) / 2);
    var edges = [];  // [x0,y0,x1,y1,nx,ny] straight runs, plus arcs
    var pieces = [
      { t: "line", x0: a + rr, y0: a, x1: b - rr, y1: a, nx: 0, ny: -1 },
      { t: "arc", cx: b - rr, cy: a + rr, s: -90, e: 0 },
      { t: "line", x0: b, y0: a + rr, x1: b, y1: c - rr, nx: 1, ny: 0 },
      { t: "arc", cx: b - rr, cy: c - rr, s: 0, e: 90 },
      { t: "line", x0: b - rr, y0: c, x1: a + rr, y1: c, nx: 0, ny: 1 },
      { t: "arc", cx: a + rr, cy: c - rr, s: 90, e: 180 },
      { t: "line", x0: a, y0: c - rr, x1: a, y1: a + rr, nx: -1, ny: 0 },
      { t: "arc", cx: a + rr, cy: a + rr, s: 180, e: 270 }
    ];
    var lens = pieces.map(function (p) {
      return p.t === "line"
        ? Math.hypot(p.x1 - p.x0, p.y1 - p.y0)
        : Math.PI * rr / 2;
    });
    var total = lens.reduce(function (s, v) { return s + v; }, 0);
    var k1 = Math.max(2, Math.round(total / cycle));   // slow, long undulation
    var k2 = k1 * 2 + 1;                                // small secondary ripple
    var p1 = phase + rand() * 0.6, p2 = phase * 1.7 + rand() * 0.6;
    var step = 2.5, out = [], acc = 0;

    pieces.forEach(function (p, idx) {
      var L = lens[idx], n = Math.max(1, Math.round(L / step));
      for (var i = 0; i < n; i++) {
        var f = i / n, x, y, nx, ny;
        if (p.t === "line") {
          x = p.x0 + (p.x1 - p.x0) * f; y = p.y0 + (p.y1 - p.y0) * f;
          nx = p.nx; ny = p.ny;
        } else {
          var ang = (p.s + (p.e - p.s) * f) * Math.PI / 180;
          nx = Math.cos(ang); ny = Math.sin(ang);
          x = p.cx + rr * nx; y = p.cy + rr * ny;
        }
        var t = 2 * Math.PI * (acc + L * f) / total;
        var d = amp * (0.7 * Math.sin(k1 * t + p1) + 0.3 * Math.sin(k2 * t + p2));
        out.push((out.length ? "L" : "M") + (x + nx * d).toFixed(1) + " " + (y + ny * d).toFixed(1));
      }
      acc += L;
    });
    return out.join(" ") + " Z";
  }

  function svgFor(el) {
    var w = Math.round(el.clientWidth), h = Math.round(el.clientHeight);
    if (w < 40 || h < 40) return "none";
    var ink = INK[colourFor(el)];
    var r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 18;
    var seed = (w * 31 + h * 17) % 9973 + 1;
    var main = driftPath(w, h, r, 3, 2.6, 380, 0.0, seed);
    var echo = driftPath(w, h, r, 5, 2.0, 380, 1.7, seed + 7);
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<path d="' + main + '" fill="none" stroke="' + ink + '" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="' + echo + '" fill="none" stroke="' + ink + '" stroke-opacity=".45" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '</svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  function draw(el) {
    el.style.setProperty("--wave", svgFor(el));
    el.style.backgroundRepeat = "no-repeat";   // one drawing per card, never tiled
  }

  var cards = document.querySelectorAll(SELECTOR);
  if (!cards.length) return;
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (e) { draw(e.target); });
    });
    cards.forEach(function (el) { ro.observe(el); });
  } else {
    cards.forEach(draw);
  }
})();
