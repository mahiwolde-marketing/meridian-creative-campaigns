(() => {
  const CAMPAIGNS = [
    {
      id: "solstice-monolith",
      title: "Atelier Monolith",
      year: "2026",
      category: "ooh",
      formatLabel: "Out-of-Home",
      client: "Casa Verbena",
      locations: "Milan, Lisbon, London",
      outcome: "18 backlit limestone lightboxes driving +52% flagship foot traffic over six weeks.",
      notes: "Designed as quiet architectural punctuation against bustling transit corridors — no slogans, only sculptural light and a single embossed coordinate.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="Atelier Monolith backlit poster">
          <rect width="400" height="500" fill="#172A23"/>
          <rect x="74" y="64" width="252" height="372" fill="#F2ECE1"/>
          <rect x="98" y="96" width="204" height="226" fill="#0F1C17"/>
          <circle cx="200" cy="210" r="64" fill="#C29B57"/>
          <circle cx="200" cy="210" r="24" fill="#F2ECE1"/>
          <text x="200" y="366" text-anchor="middle" fill="#11211B" font-family="Playfair Display, Georgia, serif" font-size="30" font-style="italic">Verbena</text>
          <text x="200" y="394" text-anchor="middle" fill="#5D665F" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="2.2">45.4642° N · 9.1900° E</text>
        </svg>`
    },
    {
      id: "courtyard-house",
      title: "Courtyard Listening Room",
      year: "2026",
      category: "experiential",
      formatLabel: "Experiential",
      client: "Sonora Vinyl",
      locations: "Addis Ababa & Nairobi",
      outcome: "3,400 booked listeners across a four-night acoustic pavilion residency.",
      notes: "Built from cedar slats, raw linen baffles, and brass reading lamps so visitors lingered an average of 48 minutes per session.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="Courtyard Listening Room poster">
          <rect width="400" height="500" fill="#2A1F18"/>
          <path d="M56 440 L56 176 A144 144 0 0 1 344 176 L344 440 Z" fill="#E8DCC6"/>
          <circle cx="200" cy="224" r="88" fill="#182721"/>
          <circle cx="200" cy="224" r="56" fill="none" stroke="#C29B57" stroke-width="1"/>
          <circle cx="200" cy="224" r="28" fill="#C29B57"/>
          <circle cx="200" cy="224" r="7" fill="#182721"/>
          <text x="200" y="378" text-anchor="middle" fill="#182721" font-family="Playfair Display, Georgia, serif" font-size="32">Listening</text>
          <text x="200" y="408" text-anchor="middle" fill="#5D4F40" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="2.4">NIGHT SESSIONS · VOL IV</text>
        </svg>`
    },
    {
      id: "nocturne-drop",
      title: "Nocturne 09 Launch",
      year: "2025",
      category: "launch",
      formatLabel: "Product Launch",
      client: "Loom Fragrances",
      locations: "Global Digital & Print",
      outcome: "Waitlist reached 42,000 subscribers; first batch sold out in 19 hours.",
      notes: "Paired stark monochrome packaging reveals with warm dusk shadow films and serialized numbered sample cards mailed to editors.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="Nocturne 09 fragrance launch poster">
          <rect width="400" height="500" fill="#0E1412"/>
          <rect x="116" y="138" width="168" height="224" rx="4" fill="#C29B57"/>
          <rect x="166" y="96" width="68" height="44" fill="#2A3530"/>
          <rect x="142" y="182" width="116" height="120" fill="#F2ECE1"/>
          <text x="200" y="236" text-anchor="middle" fill="#0E1412" font-family="Playfair Display, Georgia, serif" font-size="24">Nocturne</text>
          <text x="200" y="268" text-anchor="middle" fill="#6F562C" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="3">NO. 09</text>
          <text x="200" y="424" text-anchor="middle" fill="#F2ECE1" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="2.4">LOOM · AUTUMN DROP</text>
        </svg>`
    },
    {
      id: "highland-film",
      title: "Before First Light",
      year: "2025",
      category: "film",
      formatLabel: "Editorial Film",
      client: "Saba Tea House",
      locations: "Cinema & Streaming",
      outcome: "2.1M organic views and official selection at two craft-film showcases.",
      notes: "Shot on 16mm at dawn across highland terraces with zero narration — only ambient rain, ceramic pours, and crisp chapter titles.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="Before First Light film still poster">
          <rect width="400" height="500" fill="#22362F"/>
          <path d="M0 310 Q110 210 220 290 T400 260 L400 500 L0 500 Z" fill="#13221C"/>
          <path d="M0 375 Q140 310 260 360 T400 340 L400 500 L0 500 Z" fill="#0C1713"/>
          <circle cx="290" cy="156" r="46" fill="#E3C48A" opacity="0.92"/>
          <rect x="44" y="54" width="312" height="392" fill="none" stroke="#F2ECE1" stroke-opacity="0.32"/>
          <text x="68" y="410" fill="#F2ECE1" font-family="Playfair Display, Georgia, serif" font-size="38" font-style="italic">Before</text>
          <text x="68" y="444" fill="#F2ECE1" font-family="Playfair Display, Georgia, serif" font-size="32">First Light</text>
        </svg>`
    },
    {
      id: "wheatpaste-run",
      title: "City In Type Series",
      year: "2025",
      category: "ooh",
      formatLabel: "Out-of-Home",
      client: "Mero Books",
      locations: "12 Independent Bookstores",
      outcome: "Lifted weekend event attendance by 3.2× across participating neighborhood shops.",
      notes: "Risograph street posters printed in two-ink forest and brass runs, turning storefront windows into an open-air reading trail.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="City In Type street poster">
          <rect width="400" height="500" fill="#EFE8DA"/>
          <rect x="28" y="28" width="344" height="444" fill="none" stroke="#11211B" stroke-width="2"/>
          <text x="52" y="138" fill="#11211B" font-family="Playfair Display, Georgia, serif" font-size="92" font-style="italic">Read</text>
          <text x="52" y="226" fill="#11211B" font-family="Playfair Display, Georgia, serif" font-size="88">Slowly.</text>
          <rect x="52" y="266" width="296" height="106" fill="#11211B"/>
          <circle cx="116" cy="319" r="28" fill="#C29B57"/>
          <text x="164" y="314" fill="#F2ECE1" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">MERO BOOKS</text>
          <text x="164" y="336" fill="#C29B57" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.2">ISSUE 01 — 12</text>
          <text x="52" y="428" fill="#4C564F" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.8">LIMITED RISOGRAPH EDITION</text>
        </svg>`
    },
    {
      id: "table-residencies",
      title: "Supper at Dusk",
      year: "2026",
      category: "experiential",
      formatLabel: "Experiential",
      client: "Evermore Gatherings",
      locations: "Three Rooftop Venues",
      outcome: "Sold out 360 seats in 11 minutes with 1,800+ organic guest story shares.",
      notes: "Candlelit long-table choreography with custom menu broadsides, linen place tokens, and tactile ceramic service pieces.",
      svg: () => `
        <svg viewBox="0 0 400 500" role="img" aria-label="Supper at Dusk experiential poster">
          <rect width="400" height="500" fill="#162821"/>
          <ellipse cx="200" cy="272" rx="136" ry="52" fill="#C29B57" opacity="0.26"/>
          <ellipse cx="200" cy="260" rx="108" ry="38" fill="#F2ECE1"/>
          <circle cx="200" cy="260" r="24" fill="#162821"/>
          <rect x="196" y="138" width="8" height="72" fill="#F2ECE1"/>
          <path d="M200 112 Q212 128 200 138 Q188 128 200 112 Z" fill="#E9B85C"/>
          <text x="200" y="388" text-anchor="middle" fill="#F2ECE1" font-family="Playfair Display, Georgia, serif" font-size="36" font-style="italic">Supper at Dusk</text>
          <text x="200" y="420" text-anchor="middle" fill="#C29B57" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="2.4">EVERMORE RESIDENCY</text>
        </svg>`
    }
  ];

  const state = {
    filter: "all",
    activeIdx: 0,
    pitch: {
      format: "Out-of-Home Statement",
      window: "Q2 2027",
      budget: "$50k – $120k"
    }
  };

  // Hero subtle parallax
  const pavilion = document.getElementById("hero-pavilion");
  if (pavilion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pavilion.addEventListener("pointermove", (e) => {
      const rect = pavilion.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pavilion.querySelectorAll("[data-parallax]").forEach((el) => {
        const depth = Number(el.dataset.parallax) * 14;
        el.style.transform = `translate(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px)`;
      });
    });
    pavilion.addEventListener("pointerleave", () => {
      pavilion.querySelectorAll("[data-parallax]").forEach((el) => {
        el.style.transform = "translate(0, 0)";
      });
    });
  }

  // Render campaign archive
  const archiveGrid = document.getElementById("archive-grid");
  function renderArchive() {
    const list = CAMPAIGNS.filter((c) => state.filter === "all" || c.category === state.filter);
    archiveGrid.innerHTML = list
      .map(
        (c) => `
        <button type="button" class="campaign-card" data-open-lb="${c.id}">
          <div class="campaign-poster">${c.svg()}</div>
          <div class="campaign-meta">
            <h3>${c.title}</h3>
            <span class="campaign-year">${c.year}</span>
          </div>
          <p class="campaign-sub">${c.formatLabel} · ${c.client}</p>
        </button>`
      )
      .join("");
  }

  // Lightbox
  const modal = document.getElementById("modal-backdrop");
  const lbBody = document.getElementById("lb-body");
  const lbCounter = document.getElementById("lb-counter");

  function openLightbox(id) {
    const idx = CAMPAIGNS.findIndex((c) => c.id === id);
    if (idx === -1) return;
    state.activeIdx = idx;
    const item = CAMPAIGNS[idx];
    lbCounter.textContent = `0${idx + 1} / 0${CAMPAIGNS.length}`;
    lbBody.innerHTML = `
      <div class="lb-poster">${item.svg()}</div>
      <div>
        <p class="eyebrow">${item.formatLabel} · ${item.year}</p>
        <h3 class="lb-title" id="lb-title">${item.title}</h3>
        <p class="section-copy">${item.outcome}</p>
        <p class="section-copy">${item.notes}</p>
        <div class="lb-credits">
          <div><span>Client</span><span>${item.client}</span></div>
          <div><span>Locations</span><span>${item.locations}</span></div>
          <div><span>Deliverable</span><span>${item.formatLabel}</span></div>
        </div>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }

  function closeLightbox() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // Before / After Slider
  const compareRange = document.getElementById("compare-range");
  const compareBefore = document.getElementById("compare-before");
  const compareHandle = document.getElementById("compare-handle");

  function updateCompare(val) {
    const rightInset = 100 - val;
    compareBefore.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    compareHandle.style.left = `${val}%`;
  }

  compareRange.addEventListener("input", () => updateCompare(Number(compareRange.value)));
  updateCompare(Number(compareRange.value));

  // Multi-step Pitch Flow
  function goToStep(stepNum) {
    document.querySelectorAll(".pitch-step").forEach((panel) => {
      panel.hidden = Number(panel.dataset.step) !== stepNum;
    });
    document.querySelectorAll("#step-indicator span").forEach((s, i) => {
      s.classList.toggle("is-active", i + 1 === stepNum);
    });
  }

  document.addEventListener("click", (e) => {
    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.filter = filterBtn.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b.dataset.filter === state.filter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderArchive();
      return;
    }

    const card = e.target.closest("[data-open-lb]");
    if (card) {
      openLightbox(card.dataset.openLb);
      return;
    }

    const choice = e.target.closest("[data-field]");
    if (choice) {
      const field = choice.dataset.field;
      state.pitch[field] = choice.dataset.val;
      choice.parentElement.querySelectorAll(".choice-btn").forEach((b) => b.classList.toggle("is-selected", b === choice));
      return;
    }

    const goto = e.target.closest("[data-goto]");
    if (goto) {
      goToStep(Number(goto.dataset.goto));
    }
  });

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.getElementById("lb-prev").addEventListener("click", () => {
    openLightbox(CAMPAIGNS[(state.activeIdx - 1 + CAMPAIGNS.length) % CAMPAIGNS.length].id);
  });
  document.getElementById("lb-next").addEventListener("click", () => {
    openLightbox(CAMPAIGNS[(state.activeIdx + 1) % CAMPAIGNS.length].id);
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") openLightbox(CAMPAIGNS[(state.activeIdx + 1) % CAMPAIGNS.length].id);
    if (e.key === "ArrowLeft") openLightbox(CAMPAIGNS[(state.activeIdx - 1 + CAMPAIGNS.length) % CAMPAIGNS.length].id);
  });

  document.getElementById("pitch-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pt-name").value.trim();
    const email = document.getElementById("pt-email").value.trim();
    const note = document.getElementById("pt-note").value.trim() || "Director chemistry review";
    const errEl = document.getElementById("pitch-error");
    if (!name || !email || !email.includes("@")) {
      errEl.textContent = "Please provide your name and a valid work email.";
      return;
    }
    errEl.textContent = "";
    const ref = `MRD-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById("pitch-form").hidden = true;
    document.getElementById("step-indicator").hidden = true;
    const receipt = document.getElementById("pitch-receipt");
    receipt.hidden = false;
    receipt.innerHTML = `
      <p class="eyebrow dark">Demo Confirmation · ${ref}</p>
      <h3>Pitch session requested, ${name}.</h3>
      <p class="section-copy dark">This interactive demo has logged your brief below so you can preview the full confirmation flow.</p>
      <div class="receipt-rows">
        <div><span>Format</span><strong>${state.pitch.format}</strong></div>
        <div><span>Window</span><strong>${state.pitch.window}</strong></div>
        <div><span>Production Band</span><strong>${state.pitch.budget}</strong></div>
        <div><span>Reply To</span><strong>${email}</strong></div>
        <div><span>Note</span><strong>${note}</strong></div>
      </div>
      <button type="button" class="btn btn-dark" id="reset-pitch-btn">Start Another Brief</button>
    `;
    document.getElementById("reset-pitch-btn").addEventListener("click", () => {
      receipt.hidden = true;
      document.getElementById("pitch-form").hidden = false;
      document.getElementById("step-indicator").hidden = false;
      e.target.reset();
      goToStep(1);
    });
  });

  // Mobile menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  renderArchive();
})();
