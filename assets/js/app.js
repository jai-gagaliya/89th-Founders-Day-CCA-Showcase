/**
 * WELHAM BOYS' SCHOOL — CO-CURRICULAR ACTIVITIES PLATFORM
 * Core Interactive Application Engine
 * 
 * 89th Founder's Day Exhibition & Showcase
 * Pure interactive topics showcase & timetable guide.
 * 
 * Showcases:
 * 1. English Debating Society (22 Confirmed Motions)
 * 2. Hindi Debating Society (14 Confirmed Topics across 5 Themes)
 * 3. Business Club (4 Interactive Plan Segments)
 * 4. Music Factory (Official Slots by HOD-Music Shibani Arora)
 * 5. Hindustani Vocal and Percussion (15 Pieces by VN, PD, RO)
 * 6. Quizzing Club (Topic Quiz Rounds)
 * 7. Sitar (Student Classical Ragas)
 */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  const MOTIONS_PREVIEW_LIMIT = 6;

  const state = {
    activeCategory: "all",      // 'all', 'debating', 'timed', 'continuous'
    activeCcaId: "all",         // 'all' or specific cca.id
    searchQuery: "",
    isDemoMode: CONFIG.DEMO_MODE_DEFAULT,
    isMobileMenuOpen: false,
    expandedMotions: new Set()  // tracks which debating CCAs have expanded motions
  };

  // =========================================================================
  // DOM ELEMENT REFERENCES
  // =========================================================================
  const elements = {
    // Header & Mobile Nav
    navToggle: document.getElementById("mobileNavToggle"),
    mastheadNav: document.getElementById("mastheadNav"),

    // Schedule Controls
    categoryPills: document.querySelectorAll("[data-category-filter]"),
    ccaQuickFilterList: document.getElementById("ccaQuickFilterList"),
    searchInput: document.getElementById("scheduleSearchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    scheduleModeToggle: document.getElementById("scheduleModeToggle"),
    modeIndicatorText: document.getElementById("modeIndicatorText"),
    scheduleGrid: document.getElementById("scheduleGrid"),
    scheduleEmptyNotice: document.getElementById("scheduleEmptyNotice")
  };

  // =========================================================================
  // INITIALIZATION
  // =========================================================================
  initQuickFilters();
  initEventListeners();
  renderSchedule();

  // =========================================================================
  // EVENT LISTENERS SETUP
  // =========================================================================
  const HAMBURGER_ICON_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>`;

  const CLOSE_ICON_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>`;

  function setMobileNavOpen(isOpen) {
    state.isMobileMenuOpen = isOpen;
    if (elements.navToggle) {
      elements.navToggle.setAttribute("aria-expanded", String(isOpen));
      elements.navToggle.innerHTML = isOpen ? CLOSE_ICON_SVG : HAMBURGER_ICON_SVG;
    }
    if (elements.mastheadNav) {
      elements.mastheadNav.classList.toggle("is-open", isOpen);
    }
  }

  function initEventListeners() {
    // Mobile navigation toggle
    if (elements.navToggle) {
      elements.navToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setMobileNavOpen(!state.isMobileMenuOpen);
      });
    }

    // Close mobile nav when clicking a link
    if (elements.mastheadNav) {
      elements.mastheadNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
          if (state.isMobileMenuOpen) {
            setMobileNavOpen(false);
          }
        });
      });
    }

    // Close mobile nav on outside click
    document.addEventListener("click", (e) => {
      if (state.isMobileMenuOpen) {
        const header = document.querySelector(".site-header");
        if (header && !header.contains(e.target)) {
          setMobileNavOpen(false);
        }
      }
    });

    // Close mobile nav on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.isMobileMenuOpen) {
        setMobileNavOpen(false);
        if (elements.navToggle) elements.navToggle.focus();
      }
    });

    // Close mobile nav when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && state.isMobileMenuOpen) {
        setMobileNavOpen(false);
      }
    });

    // Category filter tabs
    elements.categoryPills.forEach(pill => {
      pill.addEventListener("click", (e) => {
        const cat = e.currentTarget.getAttribute("data-category-filter");
        if (cat) {
          state.activeCategory = cat;
          state.activeCcaId = "all";
          updateFilterTabs();
          updateQuickFilterPills();
          renderSchedule();
        }
      });
    });

    // Search input
    if (elements.searchInput) {
      elements.searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        if (elements.searchClearBtn) {
          elements.searchClearBtn.style.display = state.searchQuery ? "inline-flex" : "none";
        }
        renderSchedule();
      });
    }

    if (elements.searchClearBtn) {
      elements.searchClearBtn.addEventListener("click", () => {
        if (elements.searchInput) {
          elements.searchInput.value = "";
          state.searchQuery = "";
          elements.searchClearBtn.style.display = "none";
          elements.searchInput.focus();
          renderSchedule();
        }
      });
    }

    // Schedule Mode Toggle (Official vs Demonstration Slots)
    if (elements.scheduleModeToggle) {
      elements.scheduleModeToggle.checked = state.isDemoMode;
      updateModeText(state.isDemoMode);

      elements.scheduleModeToggle.addEventListener("change", (e) => {
        state.isDemoMode = e.target.checked;
        updateModeText(state.isDemoMode);
        renderSchedule();
      });
    }
  }

  function updateModeText(isDemo) {
    if (elements.modeIndicatorText) {
      if (isDemo) {
        elements.modeIndicatorText.innerHTML = `<strong>Interactive Slots Active:</strong> Displaying all confirmed timings, topics &amp; debate motions.`;
      } else {
        elements.modeIndicatorText.innerHTML = `<strong>Official School Schedule Mode:</strong> Viewing verified Founder's Day exhibition schedule.`;
      }
    }
  }

  // =========================================================================
  // QUICK FILTER PILLS (HORIZONTAL SUB-NAV)
  // =========================================================================
  function initQuickFilters() {
    if (!elements.ccaQuickFilterList) return;

    elements.ccaQuickFilterList.innerHTML = "";

    // "All CCAs" pill
    const allPill = document.createElement("button");
    allPill.type = "button";
    allPill.className = "cca-filter-chip is-active";
    allPill.setAttribute("data-cca-id", "all");
    allPill.innerHTML = `<span>All Showcases</span> <span class="chip-count">${CCA_DATA.length}</span>`;
    allPill.addEventListener("click", () => onSelectCcaFilter("all"));
    elements.ccaQuickFilterList.appendChild(allPill);

    // Individual CCA pills
    CCA_DATA.forEach(cca => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "cca-filter-chip";
      chip.setAttribute("data-cca-id", cca.id);
      chip.setAttribute("data-cca-category", cca.category);
      chip.innerHTML = `<span>${cca.name}</span>`;
      chip.addEventListener("click", () => onSelectCcaFilter(cca.id));
      elements.ccaQuickFilterList.appendChild(chip);
    });
  }

  function onSelectCcaFilter(ccaId) {
    state.activeCcaId = ccaId;
    updateQuickFilterPills();
    renderSchedule();

    if (ccaId !== "all") {
      const targetCard = document.getElementById(`cca-card-${ccaId}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function updateFilterTabs() {
    elements.categoryPills.forEach(pill => {
      const cat = pill.getAttribute("data-category-filter");
      const isActive = cat === state.activeCategory;
      pill.classList.toggle("is-active", isActive);
      pill.setAttribute("aria-selected", String(isActive));
    });
  }

  function updateQuickFilterPills() {
    if (!elements.ccaQuickFilterList) return;

    const chips = elements.ccaQuickFilterList.querySelectorAll(".cca-filter-chip");
    chips.forEach(chip => {
      const chipCcaId = chip.getAttribute("data-cca-id");
      const chipCategory = chip.getAttribute("data-cca-category");

      if (chipCcaId === "all") {
        chip.style.display = "inline-flex";
        chip.classList.toggle("is-active", state.activeCcaId === "all");
      } else {
        const matchesCategory = state.activeCategory === "all" || chipCategory === state.activeCategory;
        chip.style.display = matchesCategory ? "inline-flex" : "none";
        chip.classList.toggle("is-active", state.activeCcaId === chipCcaId);
      }
    });
  }

  // =========================================================================
  // SCHEDULE RENDERING
  // =========================================================================
  function renderSchedule() {
    if (!elements.scheduleGrid) return;

    const filteredCcas = CCA_DATA.filter(cca => {
      if (state.activeCategory !== "all" && cca.category !== state.activeCategory) {
        return false;
      }
      if (state.activeCcaId !== "all" && cca.id !== state.activeCcaId) {
        return false;
      }
      if (state.searchQuery) {
        const q = state.searchQuery;
        const matchesName = cca.name.toLowerCase().includes(q);
        const matchesTic = cca.tic.toLowerCase().includes(q);
        const matchesDesc = cca.description.toLowerCase().includes(q);
        const activeSessions = getActiveSessionsForCca(cca);
        const matchesSession = activeSessions.some(s => 
          s.title.toLowerCase().includes(q) || 
          s.venue.toLowerCase().includes(q) ||
          (s.performer && s.performer.toLowerCase().includes(q)) ||
          (s.description && s.description.toLowerCase().includes(q))
        );
        return matchesName || matchesTic || matchesDesc || matchesSession;
      }
      return true;
    });

    if (filteredCcas.length === 0) {
      elements.scheduleGrid.innerHTML = "";
      if (elements.scheduleEmptyNotice) {
        elements.scheduleEmptyNotice.style.display = "block";
      }
      return;
    }

    if (elements.scheduleEmptyNotice) {
      elements.scheduleEmptyNotice.style.display = "none";
    }

    elements.scheduleGrid.innerHTML = filteredCcas.map(cca => {
      return buildCcaCardHtml(cca);
    }).join("");

    attachMotionsToggleListeners();
  }

  function attachMotionsToggleListeners() {
    if (!elements.scheduleGrid) return;
    elements.scheduleGrid.querySelectorAll(".btn-toggle-motions").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const ccaId = e.currentTarget.getAttribute("data-cca-id");
        if (state.expandedMotions.has(ccaId)) {
          state.expandedMotions.delete(ccaId);
        } else {
          state.expandedMotions.add(ccaId);
        }
        renderSchedule();

        // Smooth scroll back to card top if collapsing
        if (!state.expandedMotions.has(ccaId)) {
          const card = document.getElementById(`cca-card-${ccaId}`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    });
  }

  function getActiveSessionsForCca(cca) {
    if (cca.sessions && cca.sessions.length > 0) {
      return cca.sessions;
    }
    if (state.isDemoMode && cca.demoSessions && cca.demoSessions.length > 0) {
      return cca.demoSessions;
    }
    return [];
  }

  function buildCcaCardHtml(cca) {
    const activeSessions = getActiveSessionsForCca(cca);
    const categoryMeta = CCA_CATEGORIES[cca.category.toUpperCase()] || CCA_CATEGORIES.DEBATING;
    const hasSessions = activeSessions.length > 0;

    // View More logic for English & Hindi Debating Societies
    const isDebating = cca.category === "debating";
    const hasOverflow = isDebating && activeSessions.length > MOTIONS_PREVIEW_LIMIT;
    const isExpanded = state.expandedMotions.has(cca.id);

    // Show only 6-7 motions unless expanded or searching
    const sessionsToDisplay = (hasOverflow && !isExpanded && !state.searchQuery)
      ? activeSessions.slice(0, MOTIONS_PREVIEW_LIMIT)
      : activeSessions;
    const remainingCount = activeSessions.length - MOTIONS_PREVIEW_LIMIT;

    return `
      <article class="cca-showcase-card ${cca.category}-card" id="cca-card-${cca.id}" data-cca-id="${cca.id}">
        <!-- Top Editorial Masthead of the CCA Card -->
        <header class="cca-card-header">
          <div class="cca-card-meta-row">
            <div class="meta-badges-group">
              <span class="cca-category-badge ${cca.category}">
                <span class="badge-dot" aria-hidden="true"></span>
                ${categoryMeta.shortTitle}
              </span>

              <!-- Mode Badges -->
              ${cca.category === 'debating' ? `
                <span class="cca-mode-badge selectable">
                  <span class="pulse-dot" aria-hidden="true"></span>
                  Debate Motions (${activeSessions.length} Topics)
                </span>
              ` : cca.isOnDemand ? `
                <span class="cca-mode-badge on-demand">
                  <span class="live-dot" aria-hidden="true"></span>
                  On-Demand (No Fixed Slots)
                </span>
              ` : cca.isContinuous || cca.isContinuousOrder ? `
                <span class="cca-mode-badge continuous">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
                  Continuous Sequence
                </span>
              ` : `
                <span class="cca-mode-badge timed">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  Scheduled Slots
                </span>
              `}
            </div>

            <span class="cca-tic-badge" title="Teacher-in-Charge">
              <strong>TIC:</strong> ${cca.tic}
            </span>
          </div>

          <div class="cca-title-group">
            <h3 class="cca-card-title">${cca.name}</h3>
            <p class="cca-session-definition">
              <span class="def-label">Format:</span>
              <span class="def-text">${cca.sessionMeaning}</span>
            </p>
          </div>

          <p class="cca-card-description">${cca.description}</p>

          <!-- SPECIAL HIGHLIGHT BOXES -->
          ${cca.continuousNotice ? `
            <div class="special-feature-callout continuous-callout">
              <div class="callout-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div class="callout-text">
                <strong>Continuous Recital Cycle &amp; Replay on Demand:</strong>
                <p>${cca.continuousNotice}</p>
              </div>
            </div>
          ` : ''}

          ${cca.instrumentsList ? `
            <div class="instrument-tags-strip">
              <span class="tags-strip-label">Instruments Featured:</span>
              <div class="tags-row">
                ${cca.instrumentsList.map(inst => `<span class="instrument-tag">${escapeHtml(inst)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${cca.onDemandNotice ? `
            <div class="special-feature-callout ondemand-callout">
              <div class="callout-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              </div>
              <div class="callout-text">
                <strong>Live Jukebox on Parent Demand:</strong>
                <p>${cca.onDemandNotice}</p>
              </div>
            </div>
          ` : ''}

          ${cca.repertoireGenres ? `
            <div class="instrument-tags-strip">
              <span class="tags-strip-label">Band Repertoire:</span>
              <div class="tags-row">
                ${cca.repertoireGenres.map(g => `<span class="genre-tag">${escapeHtml(g)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </header>

        <!-- Sessions Showcase Container -->
        <div class="cca-sessions-container">
          <div class="sessions-header-strip">
            <span class="sessions-strip-title">
              ${hasSessions ? `Scheduled Timings &amp; Topics (${hasOverflow && !isExpanded && !state.searchQuery ? `Showing ${sessionsToDisplay.length} of ${activeSessions.length}` : activeSessions.length})` : 'Schedule Status'}
            </span>
          </div>

          ${hasSessions ? `
            <div class="sessions-grid">
              ${sessionsToDisplay.map(session => buildSessionItemHtml(cca, session)).join('')}
            </div>
            ${hasOverflow && !state.searchQuery ? `
              <div class="motions-toggle-bar">
                <button type="button" class="btn-toggle-motions" data-cca-id="${cca.id}" aria-expanded="${String(isExpanded)}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    ${isExpanded ? '<polyline points="18 15 12 9 6 15"></polyline>' : '<polyline points="6 9 12 15 18 9"></polyline>'}
                  </svg>
                  <span>${isExpanded ? 'Show Fewer Motions ↑' : `View More Motions (${remainingCount} Remaining) ↓`}</span>
                </button>
              </div>
            ` : ''}
          ` : `
            <div class="session-pending-state">
              <div class="pending-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div class="pending-content">
                <h4 class="pending-title">Session schedules will be announced shortly.</h4>
                <p class="pending-subtext">
                  The Teacher-in-Charge (<strong>${cca.tic}</strong>) is currently finalizing individual timings, topics and exact venues.
                </p>
                <div class="pending-meta-row">
                  <span class="pending-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    Venue: ${cca.venuePlaceholder}
                  </span>
                  <span class="pending-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    Expected: Founder's Day Morning
                  </span>
                </div>
              </div>
            </div>
          `}
        </div>
      </article>
    `;
  }

  function buildSessionItemHtml(cca, session) {
    return `
      <div 
        class="session-card" 
        id="session-card-${session.id}"
        data-session-id="${session.id}"
        data-cca-id="${cca.id}"
        data-cca-name="${cca.name}"
      >
        <div class="session-card-top">
          <div class="session-indicators">
            <span class="session-label-badge">${escapeHtml(session.sessionLabel || 'Scheduled Slot')}</span>
            <span class="session-time-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              ${session.startTime} – ${session.endTime}
            </span>
          </div>
        </div>

        <h4 class="session-title">${escapeHtml(session.title)}</h4>

        ${session.performer ? `
          <div class="session-performer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span><strong>Performed by:</strong> ${escapeHtml(session.performer)}</span>
          </div>
        ` : ''}

        ${session.description ? `
          <p class="session-description">${escapeHtml(session.description)}</p>
        ` : ''}

        <div class="session-footer-meta">
          <span class="session-venue">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${escapeHtml(session.venue)}
          </span>
          <span class="session-tic">
            <strong>TIC:</strong> ${cca.tic}
          </span>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // UTILITIES
  // =========================================================================
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
