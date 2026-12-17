/**
 * ============================================================================
 * CTPRFISS Student E-Portfolio — Main Rendering & Interactions
 * Reads all copy and assets from window.PORTFOLIO_CONTENT (js/content.js).
 * ============================================================================
 */
(function () {
  "use strict";

  const C = window.PORTFOLIO_CONTENT;
  if (!C) return;

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderValue(val) {
    const safe = escapeHtml(val);
    if (safe.startsWith("[") && safe.includes("]")) {
      return `<span class="placeholder-pill">${safe}</span>`;
    }
    return safe;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  /* ---------- SEO & Brand ---------- */
  document.title = C.seo.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", C.seo.description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", C.seo.ogTitle);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", C.seo.ogDescription);

  setText("brand-title", C.brand.shortTitle);
  setText("brand-subtitle", C.brand.subtitle);

  /* ---------- Navigation ---------- */
  const navList = document.getElementById("nav-list");
  if (navList) {
    navList.innerHTML = C.navigation
      .map((item, idx) => {
        if (item.children && item.children.length) {
          const menuId = `dropdown-menu-${idx}`;
          const childrenHtml = item.children
            .map(
              (sub) =>
                `<li><a class="dropdown-link" href="${escapeHtml(
                  sub.href
                )}">${escapeHtml(sub.label)}</a></li>`
            )
            .join("");
          return `
            <li class="nav-item has-dropdown">
              <button
                class="nav-dropdown-trigger"
                type="button"
                aria-expanded="false"
                aria-haspopup="true"
                aria-controls="${menuId}"
              >
                <span>${escapeHtml(item.label)}</span>
                <span class="nav-caret" aria-hidden="true">▾</span>
              </button>
              <ul class="dropdown-menu" id="${menuId}">
                ${childrenHtml}
              </ul>
            </li>
          `;
        }
        return `
          <li class="nav-item">
            <a class="nav-link" href="${escapeHtml(item.href)}">${escapeHtml(
          item.label
        )}</a>
          </li>
        `;
      })
      .join("");
  }

  /* ---------- Hero Section ---------- */
  setText("hero-eyebrow", C.home.eyebrow);
  setText("hero-headline", C.home.headline);
  setText("hero-description", C.home.description);

  const primaryCta = document.getElementById("hero-primary-cta");
  if (primaryCta) {
    primaryCta.textContent = C.home.primaryCta.label;
    primaryCta.setAttribute("href", C.home.primaryCta.href);
  }
  const secondaryCta = document.getElementById("hero-secondary-cta");
  if (secondaryCta) {
    secondaryCta.textContent = C.home.secondaryCta.label;
    secondaryCta.setAttribute("href", C.home.secondaryCta.href);
  }

  const metaStrip = document.getElementById("hero-meta-strip");
  if (metaStrip) {
    metaStrip.innerHTML = `
      <span><strong>Course:</strong> ${escapeHtml(C.course.code)} · ${escapeHtml(
      C.course.units
    )} (${escapeHtml(C.course.hours)})</span>
      <span><strong>Professor:</strong> ${escapeHtml(C.professor.name)}</span>
    `;
  }

  const portraitFrame = document.getElementById("hero-portrait-frame");
  if (portraitFrame) {
    if (C.student.portraitSrc) {
      portraitFrame.classList.add("has-photo");
      portraitFrame.innerHTML = `<img src="${escapeHtml(
        C.student.portraitSrc
      )}" alt="${escapeHtml(C.student.portraitAlt)}" />`;
    } else {
      portraitFrame.innerHTML = `
        <div class="portrait-placeholder">
          <div class="portrait-avatar-ring" aria-hidden="true">JC</div>
          <p>Portrait Photo Pending</p>
          <small>[ADD PORTRAIT PHOTO]</small>
        </div>
      `;
    }
  }

  setText("hero-program-badge", C.student.programBadge);
  setText("hero-student-name", C.student.name);
  setText(
    "hero-student-school",
    `${C.student.school} · ${C.student.department}`
  );
  const heroStudentNo = document.getElementById("hero-student-number");
  if (heroStudentNo) {
    heroStudentNo.innerHTML = `Student No.: ${renderValue(C.student.studentNo)}`;
  }

  /* ---------- Home Overview Cards & Philosophy ---------- */
  const overviewCards = document.getElementById("home-overview-cards");
  if (overviewCards) {
    overviewCards.innerHTML = `
      <article class="card">
        <span class="card-tag">Course Information</span>
        <h2 class="card-title">${escapeHtml(C.course.code)}: ${escapeHtml(
      C.course.title
    )}</h2>
        <div class="stat-pills">
          <span class="stat-pill">${escapeHtml(C.course.units)}</span>
          <span class="stat-pill">${escapeHtml(C.course.hours)}</span>
          <span class="stat-pill">${escapeHtml(C.student.section)}</span>
        </div>
        <p class="card-text">${escapeHtml(C.course.description)}</p>
      </article>

      <article class="card">
        <span class="card-tag">Course Professor</span>
        <h2 class="card-title">${escapeHtml(C.professor.name)}</h2>
        <div class="stat-pills">
          <span class="stat-pill">Tagline: ${escapeHtml(
            C.professor.tagline
          )}</span>
        </div>
        <ul class="card-list">
          ${C.professor.highlights
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join("")}
        </ul>
      </article>
    `;
  }

  const philosophyBanner = document.getElementById("home-philosophy-banner");
  if (philosophyBanner) {
    philosophyBanner.innerHTML = `
      <span class="philosophy-label">Course Philosophy</span>
      <p class="philosophy-quote">${escapeHtml(C.course.philosophy)}</p>
      <cite class="philosophy-cite">— ${escapeHtml(C.professor.name)}</cite>
    `;
  }

  /* ---------- Portfolio Directory ---------- */
  setText("directory-heading", C.home.directoryTitle);
  setText("directory-subtitle", C.home.directorySubtitle);
  const directoryGrid = document.getElementById("portfolio-directory");
  if (directoryGrid) {
    directoryGrid.innerHTML = C.home.directory
      .map(
        (card, idx) => `
        <a class="directory-card reveal" style="transition-delay: ${
          idx * 70
        }ms" href="${escapeHtml(card.href)}">
          <div>
            <span class="directory-tag">${escapeHtml(card.tag)}</span>
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.description)}</p>
          </div>
          <span class="directory-arrow">Open section →</span>
        </a>
      `
      )
      .join("");
  }

  /* ---------- Video Section Renderer ---------- */
  function renderVideoBlock(containerId, videoObj, headingId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const stageHtml = videoObj.videoSrc
      ? `<div class="video-stage has-video">
           <video controls preload="metadata">
             <source src="${escapeHtml(videoObj.videoSrc)}" />
             Your browser does not support HTML5 video playback.
           </video>
         </div>`
      : `<div class="video-stage">
           <div class="video-empty-icon" aria-hidden="true">▶</div>
           <p class="video-empty-title">${escapeHtml(videoObj.emptyTitle)}</p>
           <p class="video-empty-note">${escapeHtml(videoObj.emptyNote)}</p>
         </div>`;

    el.innerHTML = `
      <div>
        <p class="eyebrow">${escapeHtml(videoObj.eyebrow)}</p>
        <h2 class="section-title" id="${escapeHtml(headingId)}">${escapeHtml(
      videoObj.title
    )}</h2>
        <p class="card-text">${escapeHtml(videoObj.description)}</p>
      </div>
      ${stageHtml}
    `;
  }

  renderVideoBlock("testimonial-section", C.home.testimonial, "testimonial-heading");

  /* ---------- About Section (4 Cards) ---------- */
  setText("about-eyebrow", C.about.eyebrow);
  setText("about-heading", C.about.title);
  setText("about-subtitle", C.about.subtitle);

  const aboutGrid = document.getElementById("about-cards-grid");
  if (aboutGrid) {
    aboutGrid.innerHTML = `
      <article class="card reveal">
        <span class="card-tag">01 · Student Profile</span>
        <h3 class="card-title">${escapeHtml(C.student.name)}</h3>
        <p class="card-text">${escapeHtml(C.student.program)} · ${escapeHtml(
      C.student.section
    )}</p>
        <dl class="profile-dl">
          <div class="profile-dl-row">
            <dt>Student Number</dt>
            <dd>${renderValue(C.student.studentNo)}</dd>
          </div>
          <div class="profile-dl-row">
            <dt>Institution &amp; Campus</dt>
            <dd>${escapeHtml(C.student.school)} · ${escapeHtml(
      C.student.department
    )}, ${escapeHtml(C.student.address)}</dd>
          </div>
          ${
            C.student.bio
              ? `<div class="profile-dl-row">
            <dt>Personal Bio</dt>
            <dd>${renderValue(C.student.bio)}</dd>
          </div>`
              : ""
          }
          ${
            C.student.corePrinciple
              ? `<div class="profile-dl-row">
            <dt>Core Principle</dt>
            <dd>${renderValue(C.student.corePrinciple)}</dd>
          </div>`
              : ""
          }
          <div class="profile-dl-row">
            <dt>Personal Motto</dt>
            <dd>${renderValue(C.student.personalMotto)}</dd>
          </div>
        </dl>
      </article>

      <article class="card reveal">
        <span class="card-tag">02 · The Course</span>
        <h3 class="card-title">${escapeHtml(C.course.code)} — ${escapeHtml(
      C.course.title
    )}</h3>
        <div class="stat-pills">
          <span class="stat-pill">${escapeHtml(C.course.units)}</span>
          <span class="stat-pill">${escapeHtml(C.course.hours)}</span>
        </div>
        <p class="card-text">${escapeHtml(C.course.description)}</p>
        <dl class="profile-dl">
          <div class="profile-dl-row">
            <dt>Course Philosophy</dt>
            <dd>${escapeHtml(C.course.philosophy)}</dd>
          </div>
        </dl>
      </article>

      <article class="card reveal">
        <span class="card-tag">03 · Course Professor</span>
        <h3 class="card-title">${escapeHtml(C.professor.name)}</h3>
        <div class="stat-pills">
          <span class="stat-pill">${escapeHtml(C.professor.tagline)}</span>
        </div>
        <ul class="card-list">
          ${C.professor.highlights
            .map((h) => `<li>${escapeHtml(h)}</li>`)
            .join("")}
        </ul>
      </article>

      <article class="card reveal">
        <span class="card-tag">04 · Institutional Heritage</span>
        <h3 class="card-title">${escapeHtml(C.institution.name)}</h3>
        <p class="card-text">
          Founded on <strong>${escapeHtml(
            C.institution.founded
          )}</strong> by <strong>${escapeHtml(
      C.institution.founder
    )}</strong> as <em>${escapeHtml(C.institution.originalName)}</em>.
          Mission: <strong>${escapeHtml(
            C.institution.mission
          )}</strong> · Cultural Heritage: <strong>${escapeHtml(
      C.institution.culturalHeritage
    )}</strong>.
        </p>
        <div class="core-values-grid">
          ${C.institution.coreValues
            .map(
              (v) => `
            <div class="core-value-item">
              <strong>${escapeHtml(v.name)}</strong>
              <span>${escapeHtml(v.description)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </article>
    `;
  }

  /* ---------- Midterm Lessons ---------- */
  const ML = C.midtermLessons;
  setText("midterm-lessons-eyebrow", ML.eyebrow);
  setText("midterm-lessons-heading", ML.title);
  setText("midterm-lessons-subtitle", ML.subtitle);

  const lessonBanner = document.getElementById("midterm-lesson-banner");
  if (lessonBanner) {
    const pdfAction = ML.slidesPdfUrl
      ? `<a class="btn btn-primary" href="${escapeHtml(
          ML.slidesPdfUrl
        )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          ML.slidesButtonLabel
        )}</a>`
      : `<button class="btn btn-disabled" type="button" aria-disabled="true" title="PDF will be linked once uploaded">${escapeHtml(
          ML.slidesButtonLabel
        )} · ${escapeHtml(ML.slidesMissingNote)}</button>`;

    lessonBanner.innerHTML = `
      <div>
        <span class="card-tag">${escapeHtml(ML.weekLabel)}</span>
        <h3 class="card-title" style="margin-bottom:4px;">${escapeHtml(
          ML.lessonTitle
        )}</h3>
        <p class="card-text">Foundations, branches of ethics, and comparative ethical theories.</p>
      </div>
      <div>${pdfAction}</div>
    `;
  }

  const outcomesCard = document.getElementById("lesson-outcomes-card");
  if (outcomesCard) {
    outcomesCard.innerHTML = `
      <span class="card-tag">Module Goals</span>
      <h3 class="card-title">${escapeHtml(ML.outcomesTitle)}</h3>
      <ul class="card-list">
        ${ML.outcomes.map((o) => `<li>${renderValue(o)}</li>`).join("")}
      </ul>
    `;
  }

  const foundationsStack = document.getElementById("lesson-foundations-stack");
  if (foundationsStack) {
    foundationsStack.innerHTML = ML.foundations
      .map(
        (f) => `
      <article class="card">
        <span class="card-tag">Foundation</span>
        <h3 class="card-title">${escapeHtml(f.title)}</h3>
        <p class="card-text">${renderValue(f.body)}</p>
      </article>
    `
      )
      .join("");
  }

  setText("branches-heading", ML.branchesTitle);
  const branchesGrid = document.getElementById("lesson-branches-grid");
  if (branchesGrid) {
    branchesGrid.innerHTML = ML.branches
      .map(
        (b) => `
      <article class="branch-card">
        <h4>${escapeHtml(b.name)}</h4>
        <p>${renderValue(b.summary)}</p>
      </article>
    `
      )
      .join("");
  }

  setText("comparison-heading", ML.comparisonTitle);
  setText("comparison-subtitle", ML.comparisonSubtitle);
  const comparisonTable = document.getElementById("ethics-comparison-table");
  if (comparisonTable) {
    comparisonTable.innerHTML = `
      <thead>
        <tr>
          ${ML.comparisonHeaders
            .map((h) => `<th scope="col">${escapeHtml(h)}</th>`)
            .join("")}
        </tr>
      </thead>
      <tbody>
        ${ML.comparisonRows
          .map(
            (r) => `
          <tr>
            <td>${escapeHtml(r.theory)}</td>
            <td>${renderValue(r.coreIdea)}</td>
            <td>${renderValue(r.strength)}</td>
            <td>${renderValue(r.limitation)}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    `;
  }

  const orientationBlock = document.getElementById("orientation-video-block");
  if (orientationBlock) {
    orientationBlock.innerHTML = `<div class="video-feature-card" id="orientation-video-inner"></div>`;
    renderVideoBlock(
      "orientation-video-inner",
      ML.orientationVideo,
      "orientation-video-heading"
    );
  }

  /* ---------- Midterm Activities ---------- */
  setText("midterm-activities-eyebrow", C.midtermActivities.eyebrow);
  setText("midterm-activities-heading", C.midtermActivities.title);
  setText("midterm-activities-subtitle", C.midtermActivities.subtitle);

  const activitiesGrid = document.getElementById("midterm-activities-grid");
  if (activitiesGrid) {
    activitiesGrid.innerHTML = C.midtermActivities.items
      .map((item, actIdx) => {
        let mediaHtml = "";

        if (item.isCollage && item.images.length) {
          const tiles = [];
          for (let i = 0; i < (item.collageSlots || 3); i++) {
            const img = item.images[i];
            if (img) {
              tiles.push(`
                <button
                  class="collage-tile"
                  type="button"
                  data-activity-index="${actIdx}"
                  data-image-index="${i}"
                  aria-label="Expand ${escapeHtml(item.title)} image ${i + 1}"
                >
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(
                img.alt
              )}" />
                </button>
              `);
            } else {
              tiles.push(`
                <div class="collage-slot-empty">
                  <span>Day ${i + 1}</span>
                  <span>[ADD PHOTO]</span>
                </div>
              `);
            }
          }
          mediaHtml = `<div class="collage-grid">${tiles.join("")}</div>
            <span class="expand-badge" aria-hidden="true">Click to Expand</span>`;
        } else if (item.images && item.images.length === 1) {
          const img = item.images[0];
          mediaHtml = `
            <button
              class="activity-single-btn"
              type="button"
              data-activity-index="${actIdx}"
              data-image-index="0"
              aria-label="Click to expand ${escapeHtml(item.title)}"
            >
              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(
            img.alt
          )}" />
              <span class="expand-badge">Click to Expand</span>
            </button>
          `;
        } else {
          mediaHtml = `
            <div class="activity-placeholder">
              <strong>Screenshot Pending</strong>
              <span>[ADD SCREENSHOT]</span>
            </div>
          `;
        }

        const expandAction =
          item.images && item.images.length
            ? `<div class="activity-actions">
                 <button
                   class="btn btn-outline-navy"
                   style="width:100%; padding:10px 16px; font-size:0.86rem;"
                   type="button"
                   data-activity-index="${actIdx}"
                   data-image-index="0"
                 >
                   Click to Expand
                 </button>
               </div>`
            : "";

        const metrics = [
          item.date ? { label: "Date", value: item.date } : null,
          item.status ? { label: "Status", value: item.status } : null,
          item.score ? { label: "Score", value: item.score } : null,
          item.accuracy ? { label: "Accuracy", value: item.accuracy } : null,
          item.rank ? { label: "Rank", value: item.rank } : null,
        ].filter(Boolean);

        const metricsHtml = metrics.length
          ? `<div class="metrics-grid">
              ${metrics
                .map(
                  (m) => `
                <div class="metric-box">
                  <span class="metric-label">${escapeHtml(m.label)}</span>
                  <span class="metric-value">${renderValue(m.value)}</span>
                </div>`
                )
                .join("")}
            </div>`
          : "";

        return `
          <article class="activity-card reveal">
            <div class="activity-media">${mediaHtml}</div>
            <div class="activity-body">
              <span class="card-tag">${escapeHtml(item.type)}</span>
              <h3 class="activity-title">${escapeHtml(item.title)}</h3>
              <p class="activity-note">${escapeHtml(item.note)}</p>
              ${metricsHtml}
              ${expandAction}
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Midterm Self-Reflection ---------- */
  const MR = C.midtermReflection;
  setText("midterm-reflection-eyebrow", MR.eyebrow);
  setText("midterm-reflection-heading", MR.title);
  setText("midterm-reflection-subtitle", MR.subtitle);

  const reflectionCard = document.getElementById("midterm-reflection-card");
  if (reflectionCard) {
    const dateSpan = MR.date ? `<span>Date: ${renderValue(MR.date)}</span>` : "";
    reflectionCard.innerHTML = `
      <span class="card-tag">Reading Card</span>
      <h3 class="card-title">${escapeHtml(MR.essayTitle)}</h3>
      <div class="reading-meta">
        <span>${escapeHtml(MR.authorLabel)}</span>
        ${dateSpan}
      </div>
      <div class="reading-body">
        ${MR.paragraphs.map((p) => `<p>${renderValue(p)}</p>`).join("")}
      </div>
    `;
  }

  /* ---------- Finals Empty States ---------- */
  function renderFinalsEmpty(prefix, data) {
    setText(`${prefix}-eyebrow`, data.eyebrow);
    setText(`${prefix}-heading`, data.title);
    setText(`${prefix}-subtitle`, data.subtitle);
    const box = document.getElementById(`${prefix}-empty`);
    if (box) {
      box.innerHTML = `
        <span class="empty-badge">Finals Term · Upcoming</span>
        <h3>${escapeHtml(data.emptyTitle)}</h3>
        <p>${escapeHtml(data.emptyDescription)}</p>
      `;
    }
  }

  renderFinalsEmpty("finals-lessons", C.finals.lessons);
  renderFinalsEmpty("finals-activities", C.finals.activities);
  renderFinalsEmpty("finals-reflections", C.finals.reflections);

  /* ---------- References ---------- */
  setText("references-eyebrow", C.references.eyebrow);
  setText("references-heading", C.references.title);
  setText("references-subtitle", C.references.subtitle);

  const refsGrid = document.getElementById("references-grid");
  if (refsGrid) {
    refsGrid.innerHTML = C.references.items
      .map((ref) => {
        const cta = ref.url
          ? `<a class="btn btn-primary" href="${escapeHtml(
              ref.url
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
              ref.ctaLabel
            )} ↗</a>`
          : `<button class="btn btn-disabled" type="button" aria-disabled="true">${escapeHtml(
              ref.ctaLabel
            )}</button>`;

        return `
          <article class="card reference-card reveal">
            <div>
              <span class="card-tag">${escapeHtml(ref.kind)}</span>
              <h3 class="card-title">${escapeHtml(ref.title)}</h3>
              <p class="reference-author">${escapeHtml(ref.author)}</p>
              <p class="card-text">${escapeHtml(ref.description)}</p>
            </div>
            <div class="reference-cta-wrap">${cta}</div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Footer ---------- */
  setText("footer-copyright", C.footer.copyright);
  setText("footer-meta", C.footer.metaLine);
  const footerStudentNo = document.getElementById("footer-student-no");
  if (footerStudentNo) {
    footerStudentNo.innerHTML = `Student No.: ${renderValue(
      C.student.studentNo
    )}`;
  }

  /* ---------- Sticky Header Scroll Behavior ---------- */
  const header = document.getElementById("site-header");
  const primaryNav = document.getElementById("primary-nav");
  const navToggle = document.getElementById("nav-toggle");

  function updateHeaderState() {
    if (!header) return;
    const isMenuOpen = primaryNav && primaryNav.classList.contains("is-mobile-open");
    if (window.scrollY > 36 || isMenuOpen) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ---------- Dropdown & Mobile Navigation Interactions ---------- */
  const dropdownItems = Array.from(document.querySelectorAll(".nav-item.has-dropdown"));

  function closeAllDropdowns() {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open", "is-pinned");
      const btn = item.querySelector(".nav-dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function closeMobileMenu() {
    if (!primaryNav || !navToggle) return;
    primaryNav.classList.remove("is-mobile-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    updateHeaderState();
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const opening = !primaryNav.classList.contains("is-mobile-open");
      primaryNav.classList.toggle("is-mobile-open", opening);
      navToggle.setAttribute("aria-expanded", String(opening));
      navToggle.setAttribute(
        "aria-label",
        opening ? "Close navigation menu" : "Open navigation menu"
      );
      if (!opening) closeAllDropdowns();
      updateHeaderState();
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isPinned = item.classList.contains("is-pinned");
      const isOpen = item.classList.contains("is-open");
      closeAllDropdowns();
      if (!isPinned) {
        if (!isOpen || window.innerWidth > 900) {
          item.classList.add("is-open", "is-pinned");
          trigger.setAttribute("aria-expanded", "true");
        }
      }
    });

    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 900) {
        dropdownItems.forEach((other) => {
          if (other !== item && !other.classList.contains("is-pinned")) {
            other.classList.remove("is-open");
            const btn = other.querySelector(".nav-dropdown-trigger");
            if (btn) btn.setAttribute("aria-expanded", "false");
          }
        });
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 900 && !item.classList.contains("is-pinned")) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.querySelectorAll(".nav-link, .dropdown-link").forEach((link) => {
    link.addEventListener("click", () => {
      closeAllDropdowns();
      closeMobileMenu();
    });
  });

  document.addEventListener("click", (e) => {
    if (header && !header.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  /* ---------- Lightbox Modal ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxMeta = document.getElementById("lightbox-meta");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activeActivity = null;
  let activeImageIdx = 0;
  let lastFocusedTrigger = null;

  function renderLightboxSlide() {
    if (!activeActivity || !activeActivity.images.length) return;
    const imgObj = activeActivity.images[activeImageIdx];
    if (lightboxImg) {
      lightboxImg.src = imgObj.src;
      lightboxImg.alt = imgObj.alt;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = `${activeActivity.type}: ${activeActivity.title}`;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = imgObj.caption || "";
    }
    if (lightboxMeta) {
      const lbPills = [
        activeActivity.date ? `Date: ${renderValue(activeActivity.date)}` : null,
        activeActivity.status ? `Status: ${renderValue(activeActivity.status)}` : null,
        activeActivity.score ? `Score: ${renderValue(activeActivity.score)}` : null,
        activeActivity.accuracy ? `Accuracy: ${renderValue(activeActivity.accuracy)}` : null,
        activeActivity.rank ? `Rank: ${renderValue(activeActivity.rank)}` : null,
      ].filter(Boolean);
      lightboxMeta.innerHTML = lbPills
        .map((pill) => `<span class="stat-pill">${pill}</span>`)
        .join("");
    }
    const multi = activeActivity.images.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
  }

  function openLightbox(activityIdx, imageIdx, triggerEl) {
    const item = C.midtermActivities.items[activityIdx];
    if (!item || !item.images || !item.images.length || !lightbox) return;
    activeActivity = item;
    activeImageIdx = imageIdx || 0;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!activeActivity || activeActivity.images.length <= 1) return;
    const total = activeActivity.images.length;
    activeImageIdx = (activeImageIdx + delta + total) % total;
    renderLightboxSlide();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-activity-index]");
    if (trigger) {
      const aIdx = Number(trigger.getAttribute("data-activity-index"));
      const iIdx = Number(trigger.getAttribute("data-image-index") || 0);
      openLightbox(aIdx, iIdx, trigger);
      return;
    }

    if (e.target.closest("[data-lightbox-close]")) {
      closeLightbox();
    }
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => stepLightbox(1));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeMobileMenu();
      closeLightbox();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  /* ---------- Entrance Reveal Animation (respects prefers-reduced-motion) ---------- */
  const revealNodes = Array.from(document.querySelectorAll(".reveal"));
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealAboveFold() {
    revealNodes.forEach((node) => {
      if (node.classList.contains("is-visible")) return;
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        node.classList.add("is-visible");
      }
    });
  }

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealNodes.forEach((n) => n.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealNodes.forEach((node) => observer.observe(node));
    revealAboveFold();
    window.addEventListener("hashchange", () => setTimeout(revealAboveFold, 60));
    window.addEventListener("scroll", revealAboveFold, { passive: true });
  }
})();
