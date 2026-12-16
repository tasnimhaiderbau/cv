/* ==========================================================================
   Tasnim Haider — Academic Portfolio Data & Interactive Controls
   To update publications, manuscripts, or glimpse photos later, edit SITE_DATA.
   ========================================================================== */

const SITE_DATA = {
  cvPdfPath: "assets/cv/Tasnim_Haider_Academic_CV.pdf",

  publications: [
    {
      status: "published",
      statusLabel: "Published",
      title:
        "Draft genome sequence of <em>Micrococcus terreus</em> strain MoMeLi_LAM_BAU_01 isolated from textile effluents of Narsingdi, Bangladesh",
      role: "Co-author",
      venue: "PubMed Indexed Record (PMID: 43136224)",
      recordUrl: "https://pubmed.ncbi.nlm.nih.gov/43136224/",
      recordLabel: "PubMed: 43136224",
      note: ""
    },
    {
      status: "published",
      statusLabel: "Published",
      title:
        "Ethnoveterinary potentials of medicinal and aromatic plants in Bangladesh: A narrative review",
      role: "Co-author",
      venue: "PubMed Indexed Record (PMID: 43115939)",
      recordUrl: "https://pubmed.ncbi.nlm.nih.gov/43115939/",
      recordLabel: "PubMed: 43115939",
      note: ""
    },
    {
      status: "accepted",
      statusLabel: "Accepted",
      title:
        "Draft Genome Sequence of <em>Klebsiella pneumoniae</em> Strain KPN_LAM_BAU_01 Isolated from the Oropharynx of a Domestic Cat in Bangladesh",
      role: "First / Main Author",
      venue: "Microbiology Resource Announcements (MRA), American Society for Microbiology (ASM)",
      recordUrl: "",
      recordLabel: "",
      note: "Accepted for publication; online publication pending."
    },
    {
      status: "under-review",
      statusLabel: "Under Review",
      title:
        "Draft genome sequence of <em>Pseudomonas aeruginosa</em> strain LAM05BAU, isolated from domestic cats in Mymensingh, Bangladesh",
      role: "Co-author",
      venue: "Microbiology Resource Announcements (MRA), American Society for Microbiology (ASM)",
      recordUrl: "",
      recordLabel: "",
      note: "Currently under peer review."
    },
    {
      status: "submitted",
      statusLabel: "Submitted",
      title:
        "Genomic characteristics and probiotic potential of <em>Ligilactobacillus salivarius</em> SZ_LAM_BAU isolated from indigenous chicken cecum in Bangladesh",
      role: "Second Author",
      venue: "Manuscript submitted for publication",
      recordUrl: "",
      recordLabel: "",
      note: ""
    },
    {
      status: "ongoing",
      statusLabel: "Ongoing Research",
      title:
        "Isolation and molecular detection of <em>Mycoplasmataceae</em> from feline isolates in Bangladesh",
      role: "Lead / Main Researcher",
      venue: "Ongoing Research Project (Manuscript in preparation)",
      recordUrl: "",
      recordLabel: "",
      note: ""
    },
    {
      status: "ongoing",
      statusLabel: "Ongoing Research",
      title: "Collaborative Investigation on Plastic-Degrading Bacteria",
      role: "Co-author / Collaborative Researcher",
      venue: "Ongoing Environmental Microbiology Collaboration",
      recordUrl: "",
      recordLabel: "",
      note: ""
    },
    {
      status: "ongoing",
      statusLabel: "Ongoing Research",
      title: "Collaborative Investigation on Industrial Dye-Degrading Bacteria",
      role: "Co-author / Collaborative Researcher",
      venue: "Ongoing Environmental Microbiology Collaboration",
      recordUrl: "",
      recordLabel: "",
      note: ""
    }
  ],

  glimpses: [
    {
      src: "assets/images/conference-poster-p81.jpg",
      alt: "Scientific poster presentation on Klebsiella pneumoniae from domestic cats"
    },
    {
      src: "assets/images/glimpse-work-01.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 1"
    },
    {
      src: "assets/images/glimpse-work-02.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 2"
    },
    {
      src: "assets/images/glimpse-work-03.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 3"
    },
    {
      src: "assets/images/glimpse-work-04.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 4"
    },
    {
      src: "assets/images/glimpse-work-05.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 5"
    },
    {
      src: "assets/images/glimpse-work-06.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 6"
    },
    {
      src: "assets/images/glimpse-work-07.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 7"
    },
    {
      src: "assets/images/glimpse-work-08.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 8"
    },
    {
      src: "assets/images/glimpse-work-09.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 9"
    },
    {
      src: "assets/images/glimpse-work-10.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 10"
    },
    {
      src: "assets/images/glimpse-work-11.jpg",
      alt: "Laboratory, clinical, seminar, and conference work glimpse 11"
    },
    {
      src: "assets/images/lab-microscopy-cx41.jpg",
      alt: "Microscopic examination of bacterial slides using a compound light microscope"
    },
    {
      src: "assets/images/lab-biosafety-culture.jpg",
      alt: "Handling bacterial agar culture plates inside a biosafety cabinet"
    },
    {
      src: "assets/images/lab-molecular-pipetting-1.jpg",
      alt: "Micropipetting reagents inside a biosafety cabinet"
    },
    {
      src: "assets/images/lab-molecular-pipetting-2.jpg",
      alt: "Precision sample preparation in the molecular microbiology laboratory"
    },
    {
      src: "assets/images/clinical-world-rabies-day-2025.jpg",
      alt: "Veterinary clinical examination of a feline patient during World Rabies Day 2025"
    },
    {
      src: "assets/images/clinical-auscultation-monitoring.jpg",
      alt: "Clinical auscultation and patient monitoring during small-animal veterinary practice"
    },
    {
      src: "assets/images/clinical-surgical-procedure.jpg",
      alt: "Supervised aseptic veterinary surgical procedure during DVM clinical training"
    },
    {
      src: "assets/images/conference-basava-summit.jpg",
      alt: "Attending the 1st Bangladesh Small Animal Veterinary Association (BASAVA) Pet Summit"
    }
  ]
};

const STATUS_GROUPS = [
  { key: "published", heading: "Published Articles", badgeClass: "status-published" },
  { key: "accepted", heading: "Accepted (Publication Pending)", badgeClass: "status-accepted" },
  { key: "under-review", heading: "Under Review", badgeClass: "status-under-review" },
  { key: "submitted", heading: "Submitted Manuscripts", badgeClass: "status-submitted" },
  { key: "ongoing", heading: "Ongoing Research Projects", badgeClass: "status-ongoing" }
];

const lightboxState = {
  items: [],
  index: 0
};

let toastTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-enhanced");

  renderPublications("all");
  renderGlimpses();
  setupPublicationFilters();
  setupMobileNavigation();
  setupScrollSpy();
  setupScrollProgressAndTopBtn();
  setupScrollReveal();
  setupModalsAndLightbox();
  setupCopyEmail();
  setupCvDownload();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

/* Toast Notification Helper */
function showToast(message) {
  const toast = document.getElementById("toastBanner");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* Lock / Unlock Body Scroll when Modals are Open */
function syncBodyScrollLock() {
  const anyOpen = Array.from(document.querySelectorAll(".modal-overlay")).some(
    (overlay) => !overlay.hidden
  );
  document.body.style.overflow = anyOpen ? "hidden" : "";
}

/* Render Publications Grouped Strictly by Status */
function renderPublications(filterKey) {
  const container = document.getElementById("publicationsContainer");
  if (!container) return;

  container.innerHTML = "";

  STATUS_GROUPS.forEach((group) => {
    if (filterKey !== "all" && filterKey !== group.key) return;

    const items = SITE_DATA.publications.filter((p) => p.status === group.key);
    if (items.length === 0) return;

    const sectionEl = document.createElement("div");
    sectionEl.className = "pub-group-block";

    const headerEl = document.createElement("div");
    headerEl.className = "pub-group-header";
    headerEl.innerHTML = `
      <h3 class="pub-group-title">${group.heading}</h3>
      <span class="status-badge ${group.badgeClass}">${items.length} ${items.length === 1 ? "Item" : "Items"}</span>
    `;

    const listEl = document.createElement("ul");
    listEl.className = "pub-list";

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "pub-item";
      li.setAttribute("data-status", item.status);

      const recordLinkHtml = item.recordUrl
        ? `<a href="${item.recordUrl}" target="_blank" rel="noopener noreferrer" class="pub-record-link">
             ${item.recordLabel} &#8599;
           </a>`
        : "";

      const noteHtml = item.note ? `<span>${item.note}</span>` : "";
      const metaRowHtml =
        recordLinkHtml || noteHtml
          ? `<div class="pub-meta-row">${recordLinkHtml}${noteHtml}</div>`
          : "";

      li.innerHTML = `
        <div class="pub-item-top">
          <span class="status-badge ${group.badgeClass}">${item.statusLabel}</span>
          <span class="role-pill">${item.role}</span>
          <span class="venue-text">${item.venue}</span>
        </div>
        <p class="pub-title">${item.title}</p>
        ${metaRowHtml}
      `;
      listEl.appendChild(li);
    });

    sectionEl.appendChild(headerEl);
    sectionEl.appendChild(listEl);
    container.appendChild(sectionEl);
  });
}

function setupPublicationFilters() {
  const buttons = document.querySelectorAll("[data-pub-filter]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPublications(btn.getAttribute("data-pub-filter"));
    });
  });
}

/* Render Captionless Photo Glimpses */
function renderGlimpses() {
  const grid = document.getElementById("glimpseGrid");
  if (!grid) return;

  grid.innerHTML = "";

  SITE_DATA.glimpses.forEach((photo, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "glimpse-tile";
    btn.setAttribute("data-gallery", "glimpses");
    btn.setAttribute("data-gallery-index", String(idx));
    btn.setAttribute("data-img", photo.src);
    btn.setAttribute("aria-label", `View photograph: ${photo.alt}`);
    btn.innerHTML = `<img src="${photo.src}" alt="${photo.alt}" loading="lazy" />`;
    grid.appendChild(btn);
  });
}

/* Mobile Sidebar Drawer */
function setupMobileNavigation() {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("menuToggle");
  const backdrop = document.getElementById("sidebarBackdrop");
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

  if (!sidebar || !toggle || !backdrop) return;

  function openDrawer() {
    sidebar.classList.add("open");
    backdrop.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  backdrop.addEventListener("click", closeDrawer);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 840) {
        closeDrawer();
      }
    });
  });
}

/* ScrollSpy for Active Section Highlight */
function setupScrollSpy() {
  const sections = document.querySelectorAll("main .section-band");
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* Top Reading Progress Bar & Back-to-Top Button */
function setupScrollProgressAndTopBtn() {
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTopBtn");

  function updateOnScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio}%`;
    }

    if (backToTop) {
      backToTop.hidden = scrollTop < 520;
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* Subtle Scroll Reveal */
function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || elements.length === 0) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Lightbox Rendering & Gallery Navigation */
function renderLightboxFrame() {
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  const current = lightboxState.items[lightboxState.index];
  if (!current || !lightboxImg) return;

  lightboxImg.src = current.src;
  lightboxImg.alt = current.alt || "";

  const total = lightboxState.items.length;
  if (lightboxCounter) {
    lightboxCounter.textContent = total > 1 ? `${lightboxState.index + 1} / ${total}` : "Image Preview";
  }

  if (lightboxCaption) {
    if (current.caption) {
      lightboxCaption.textContent = current.caption;
      lightboxCaption.hidden = false;
    } else {
      lightboxCaption.textContent = "";
      lightboxCaption.hidden = true;
    }
  }

  if (prevBtn && nextBtn) {
    const showNav = total > 1;
    prevBtn.hidden = !showNav;
    nextBtn.hidden = !showNav;
  }
}

function openLightbox(items, startIndex = 0) {
  const lightboxModal = document.getElementById("lightboxModal");
  if (!lightboxModal || !items.length) return;

  lightboxState.items = items;
  lightboxState.index = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightboxFrame();
  lightboxModal.hidden = false;
  syncBodyScrollLock();
}

function stepLightbox(delta) {
  const total = lightboxState.items.length;
  if (total <= 1) return;
  lightboxState.index = (lightboxState.index + delta + total) % total;
  renderLightboxFrame();
}

/* Modals & Lightbox Wiring */
function setupModalsAndLightbox() {
  const thesisModal = document.getElementById("thesisModal");
  const thesisModalBody = document.getElementById("thesisModalBody");
  const openThesisBtn = document.getElementById("openThesisModalBtn");
  const lightboxModal = document.getElementById("lightboxModal");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (openThesisBtn && thesisModal) {
    openThesisBtn.addEventListener("click", () => {
      thesisModal.hidden = false;
      if (thesisModalBody) thesisModalBody.scrollTop = 0;
      syncBodyScrollLock();
    });
  }

  // Smooth jump scrolling inside Thesis Modal
  document.querySelectorAll(".modal-jump-nav .jump-pill").forEach((pill) => {
    pill.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = pill.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl && thesisModalBody) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest("[data-img]");
    if (zoomBtn) {
      const galleryType = zoomBtn.getAttribute("data-gallery");

      if (galleryType === "glimpses") {
        const idx = Number(zoomBtn.getAttribute("data-gallery-index") || 0);
        const items = SITE_DATA.glimpses.map((g) => ({
          src: g.src,
          alt: g.alt,
          caption: ""
        }));
        openLightbox(items, idx);
        return;
      }

      if (galleryType === "thesis") {
        const thesisTriggers = Array.from(
          document.querySelectorAll('#thesisModal [data-gallery="thesis"]')
        );
        const items = thesisTriggers.map((btn) => {
          const img = btn.querySelector("img");
          return {
            src: btn.getAttribute("data-img"),
            alt: img ? img.alt : "",
            caption: btn.getAttribute("data-caption") || ""
          };
        });
        const idx = thesisTriggers.indexOf(zoomBtn);
        openLightbox(items, idx >= 0 ? idx : 0);
        return;
      }

      const imgChild = zoomBtn.querySelector("img");
      openLightbox(
        [
          {
            src: zoomBtn.getAttribute("data-img"),
            alt: imgChild ? imgChild.alt : "",
            caption: zoomBtn.getAttribute("data-caption") || ""
          }
        ],
        0
      );
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const targetId = closeBtn.getAttribute("data-close-modal");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.hidden = true;
        syncBodyScrollLock();
      }
      return;
    }

    if (e.target.classList.contains("modal-overlay")) {
      e.target.hidden = true;
      syncBodyScrollLock();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
      if (e.key === "Escape") {
        lightboxModal.hidden = true;
        syncBodyScrollLock();
        return;
      }
    }

    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay").forEach((m) => {
        m.hidden = true;
      });
      syncBodyScrollLock();
    }
  });
}

/* Copy Email Helper */
function setupCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  const labelSpan = copyBtn.querySelector("span");

  copyBtn.addEventListener("click", async () => {
    const email = "tasnim.1901165@bau.edu.bd";
    try {
      await navigator.clipboard.writeText(email);
      if (labelSpan) labelSpan.textContent = "Copied!";
      showToast("Email address copied to clipboard");
      setTimeout(() => {
        if (labelSpan) labelSpan.textContent = "Copy Email";
      }, 2000);
    } catch (_) {
      showToast(`Email: ${email}`);
    }
  });
}

/* Academic CV PDF Button */
function setupCvDownload() {
  const cvBtn = document.getElementById("cvDownloadBtn");
  const cvModal = document.getElementById("cvModal");
  const printBtn = document.getElementById("printPortfolioBtn");

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      if (cvModal) {
        cvModal.hidden = true;
        syncBodyScrollLock();
      }
      window.print();
    });
  }

  if (!cvBtn) return;

  cvBtn.addEventListener("click", async () => {
    try {
      const response = await fetch(SITE_DATA.cvPdfPath, { method: "HEAD" });
      if (response.ok) {
        const a = document.createElement("a");
        a.href = SITE_DATA.cvPdfPath;
        a.download = "Tasnim_Haider_Academic_CV.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    } catch (_) {
      // Fallback modal when opened locally via file:// or before PDF is added
    }
    if (cvModal) {
      cvModal.hidden = false;
      syncBodyScrollLock();
    }
  });
}