(function () {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    document.documentElement.classList.add("js-reveal");
  }

  const projects = Array.isArray(window.AGENCY_PROJECTS)
    ? window.AGENCY_PROJECTS
    : [];

  // ---------------------------------------------------------------------------
  // 1. Header Scroll State, Progress Bar, Active Nav & Subtle Hero Parallax
  // ---------------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const heroParallaxFrame = document.getElementById("hero-parallax-frame");
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a[href^='#']")) : [];
  const observedSections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setMenuOpen(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("active", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  let scrollTicking = false;
  function updateScrollUI() {
    scrollTicking = false;
    const scrollTop = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 24);
    }

    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      scrollProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    if (heroParallaxFrame && !prefersReducedMotion && window.innerWidth > 1024) {
      const offset = Math.min(28, Math.max(0, scrollTop * 0.045));
      heroParallaxFrame.style.transform =
        "translate3d(0, " + offset.toFixed(1) + "px, 0)";
    } else if (heroParallaxFrame) {
      heroParallaxFrame.style.transform = "";
    }

    if (observedSections.length > 0) {
      let currentId = "";
      const offset = scrollTop + 150;
      for (let i = 0; i < observedSections.length; i += 1) {
        const sec = observedSections[i];
        if (sec.offsetTop <= offset) {
          currentId = sec.id;
        }
      }
      navLinks.forEach(function (link) {
        const match = link.getAttribute("href") === "#" + currentId;
        link.classList.toggle("is-active", match);
        if (match) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = nav.classList.contains("active");
      setMenuOpen(!isOpen);
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Smooth Scroll Reveal (IntersectionObserver + Zero-Stuck Fallback)
  // ---------------------------------------------------------------------------
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));

  function revealAllFallback() {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window &&
    revealNodes.length > 0
  ) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    revealNodes.forEach(function (node) {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        node.classList.add("is-visible");
      } else {
        observer.observe(node);
      }
    });

    window.setTimeout(function () {
      revealNodes.forEach(function (node) {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight + 140) {
          node.classList.add("is-visible");
        }
      });
    }, 1000);
  } else {
    revealAllFallback();
  }

  // ---------------------------------------------------------------------------
  // 3. Subtle Pointer Spotlight on Glass & Matrix Cells
  // ---------------------------------------------------------------------------
  const hasFinePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      let rafId = 0;
      card.addEventListener(
        "mousemove",
        function (e) {
          if (rafId) return;
          const clientX = e.clientX;
          const clientY = e.clientY;
          rafId = window.requestAnimationFrame(function () {
            rafId = 0;
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", clientX - rect.left + "px");
            card.style.setProperty("--my", clientY - rect.top + "px");
          });
        },
        { passive: true }
      );
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Interactive Services Studio Index & Spotlight Switcher
  // ---------------------------------------------------------------------------
  const serviceRows = document.querySelectorAll(".service-row");
  const spotlightKicker = document.getElementById("spotlight-kicker");
  const spotlightTitle = document.getElementById("spotlight-title");
  const spotlightDesc = document.getElementById("spotlight-desc");
  const spotlightDeliverables = document.getElementById("spotlight-deliverables");
  const spotlightInquireBtn = document.getElementById("spotlight-inquire-btn");

  function activateServiceRow(row) {
    if (!row) return;
    serviceRows.forEach(function (r) {
      r.classList.toggle("is-active", r === row);
    });

    const num = row.getAttribute("data-num") || "";
    const type = row.getAttribute("data-type") || "";
    const title = row.getAttribute("data-title") || "";
    const desc = row.getAttribute("data-desc") || "";
    const deliverables = row.getAttribute("data-deliverables") || "";
    const serviceKey = row.getAttribute("data-service") || title;

    if (spotlightKicker) spotlightKicker.textContent = num + " · " + type;
    if (spotlightTitle) spotlightTitle.textContent = title;
    if (spotlightDesc) spotlightDesc.textContent = desc;
    if (spotlightDeliverables) spotlightDeliverables.textContent = deliverables;
    if (spotlightInquireBtn) {
      spotlightInquireBtn.setAttribute("data-service", serviceKey);
    }
  }

  serviceRows.forEach(function (row) {
    row.addEventListener("mouseenter", function () {
      activateServiceRow(row);
    });
    row.addEventListener("focus", function () {
      activateServiceRow(row);
    });
    row.addEventListener("click", function (e) {
      if (e.target.closest(".service-action")) return;
      activateServiceRow(row);
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Project Category Filtering
  // ---------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selected = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (item) {
        const isActive = item === btn;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const visible = selected === "all" || category === selected;
        card.hidden = !visible;
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // 6. Dedicated Project Details Dialog + Hash Routing
  // ---------------------------------------------------------------------------
  const modalBackdrop = document.getElementById("project-modal");
  const modalDialog = modalBackdrop
    ? modalBackdrop.querySelector(".project-modal")
    : null;
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalStatusEl = document.getElementById("modal-project-status");
  const modalTitleEl = document.getElementById("modal-project-title");
  const modalSubtitleEl = document.getElementById("modal-project-subtitle");
  const modalBodyEl = document.getElementById("modal-project-body");

  let lastFocusedEl = null;

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProjectModal(project) {
    if (!modalBackdrop || !modalBodyEl) return;

    modalStatusEl.textContent = project.status + " · " + project.year;
    modalTitleEl.textContent = project.title;
    modalSubtitleEl.textContent = project.subtitle;

    const parts = [];

    if (project.image) {
      parts.push(
        '<div class="modal-media">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt) +
          '" referrerPolicy="no-referrer">' +
          "</div>"
      );
    }

    parts.push(
      '<div class="modal-section">' +
        "<h3>Overview</h3>" +
        "<p>" +
        escapeHtml(project.summary) +
        "</p>" +
        "</div>"
    );

    if (project.caseStudy) {
      parts.push(
        '<div class="modal-two-col">' +
          "<div>" +
          "<h3>Problem</h3>" +
          "<p>" +
          escapeHtml(project.caseStudy.problem) +
          "</p>" +
          "</div>" +
          "<div>" +
          "<h3>Solution</h3>" +
          "<p>" +
          escapeHtml(project.caseStudy.solution) +
          "</p>" +
          "</div>" +
          "</div>"
      );
    }

    const hasImplemented =
      Array.isArray(project.implementedFeatures) &&
      project.implementedFeatures.length > 0;
    const hasPlanned =
      Array.isArray(project.plannedFeatures) &&
      project.plannedFeatures.length > 0;

    if (hasImplemented && hasPlanned) {
      parts.push(
        '<div class="modal-two-col">' +
          "<div>" +
          "<h3>Implemented / Existing</h3>" +
          '<ul class="modal-list">' +
          project.implementedFeatures
            .map(function (f) {
              return "<li>" + escapeHtml(f) + "</li>";
            })
            .join("") +
          "</ul>" +
          "</div>" +
          "<div>" +
          "<h3>Planned Roadmap</h3>" +
          '<ul class="modal-list">' +
          project.plannedFeatures
            .map(function (f) {
              return "<li>" + escapeHtml(f) + "</li>";
            })
            .join("") +
          "</ul>" +
          "</div>" +
          "</div>"
      );
    } else if (hasImplemented) {
      parts.push(
        '<div class="modal-section">' +
          "<h3>Verified Features</h3>" +
          '<ul class="modal-list">' +
          project.implementedFeatures
            .map(function (f) {
              return "<li>" + escapeHtml(f) + "</li>";
            })
            .join("") +
          "</ul>" +
          "</div>"
      );
    }

    parts.push(
      '<div class="modal-section">' +
        "<h3>Technology Stack</h3>" +
        '<p class="mono-stack">' +
        escapeHtml(project.techStack.join(" · ")) +
        "</p>" +
        "</div>"
    );

    const actionLinks = [];
    if (project.liveUrl) {
      actionLinks.push(
        '<a href="' +
          escapeHtml(project.liveUrl) +
          '" target="_blank" rel="noopener noreferrer" class="primary-btn">Live Demo &#8599;</a>'
      );
    }
    if (project.githubUrl) {
      actionLinks.push(
        '<a href="' +
          escapeHtml(project.githubUrl) +
          '" target="_blank" rel="noopener noreferrer" class="secondary-btn">View GitHub Repository</a>'
      );
    }
    if (project.referenceProject) {
      actionLinks.push(
        '<a href="' +
          escapeHtml(project.referenceProject.liveUrl) +
          '" target="_blank" rel="noopener noreferrer" class="secondary-btn">' +
          escapeHtml(project.referenceProject.title) +
          "</a>"
      );
      if (project.referenceProject.githubUrl) {
        actionLinks.push(
          '<a href="' +
            escapeHtml(project.referenceProject.githubUrl) +
            '" target="_blank" rel="noopener noreferrer" class="text-btn">Prototype GitHub</a>'
        );
      }
    }

    actionLinks.push(
      '<button type="button" class="text-btn" id="modal-inquire-btn" data-project-title="' +
        escapeHtml(project.title) +
        '">Discuss a Similar Build &rarr;</button>'
    );

    parts.push('<div class="modal-actions">' + actionLinks.join("") + "</div>");
    modalBodyEl.innerHTML = parts.join("");

    const inquireBtn = document.getElementById("modal-inquire-btn");
    if (inquireBtn) {
      inquireBtn.addEventListener("click", function () {
        closeProjectModal(false);
        preFillEnquiry(
          "Custom Business Software",
          "Interested in a project similar to " + project.title + "."
        );
      });
    }
  }

  function openProjectModal(projectId, updateHash) {
    const project = projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project || !modalBackdrop) return;

    lastFocusedEl = document.activeElement;
    renderProjectModal(project);
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";

    window.requestAnimationFrame(function () {
      modalBackdrop.classList.add("is-open");
    });

    if (updateHash !== false) {
      try {
        history.replaceState(null, "", "#project=" + project.id);
      } catch (_err) {
        window.location.hash = "project=" + project.id;
      }
    }

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    } else if (modalDialog) {
      modalDialog.focus();
    }
  }

  function closeProjectModal(restoreHash) {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";

    const hideModal = function () {
      modalBackdrop.hidden = true;
    };

    if (prefersReducedMotion) {
      hideModal();
    } else {
      window.setTimeout(hideModal, 220);
    }

    if (restoreHash !== false && window.location.hash.startsWith("#project=")) {
      try {
        history.replaceState(null, "", "#projects");
      } catch (_err) {
        window.location.hash = "projects";
      }
    }

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach(function (card) {
    const projectId = card.getAttribute("data-project-id");
    if (!projectId) return;

    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      openProjectModal(projectId, true);
    });

    card.addEventListener("keydown", function (e) {
      if (e.target.closest("a")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(projectId, true);
      }
    });
  });

  document.querySelectorAll("[data-open-project]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const id = trigger.getAttribute("data-open-project");
      if (id) openProjectModal(id, true);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", function () {
      closeProjectModal(true);
    });
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) {
        closeProjectModal(true);
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenuOpen(false);
      closeProjectModal(true);
    }
  });

  function checkInitialHash() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#project=")) {
      const id = hash.slice("#project=".length);
      openProjectModal(id, false);
    }
  }

  window.addEventListener("hashchange", checkInitialHash);
  checkInitialHash();

  // ---------------------------------------------------------------------------
  // 7. Service-to-Enquiry Pre-fill & Contact Form Validation
  // ---------------------------------------------------------------------------
  const enquiryForm = document.getElementById("enquiry-form");
  const nameInput = document.getElementById("enquiry-name");
  const emailInput = document.getElementById("enquiry-email");
  const businessInput = document.getElementById("enquiry-business");
  const serviceSelect = document.getElementById("enquiry-service");
  const messageInput = document.getElementById("enquiry-message");
  const formError = document.getElementById("form-error");
  const formConfirmation = document.getElementById("form-confirmation");
  const briefPreview = document.getElementById("brief-preview");
  const whatsappLink = document.getElementById("send-whatsapp-link");
  const emailLink = document.getElementById("send-email-link");
  const copyBriefBtn = document.getElementById("copy-brief-btn");
  const resetFormBtn = document.getElementById("reset-form-btn");

  function preFillEnquiry(serviceName, starterNote) {
    const contactSection = document.getElementById("contact");
    if (enquiryForm && formConfirmation) {
      enquiryForm.hidden = false;
      formConfirmation.hidden = true;
    }
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
    if (messageInput && starterNote && !messageInput.value.trim()) {
      messageInput.value = starterNote;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
    window.setTimeout(function () {
      if (nameInput) nameInput.focus();
    }, 300);
  }

  document.querySelectorAll("[data-service]").forEach(function (btn) {
    if (!btn.classList.contains("service-row")) {
      btn.addEventListener("click", function () {
        const serviceName = btn.getAttribute("data-service");
        preFillEnquiry(serviceName, "");
      });
    }
  });

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = (nameInput.value || "").trim();
      const email = (emailInput.value || "").trim();
      const business = (businessInput.value || "").trim();
      const service = (serviceSelect.value || "").trim();
      const message = (messageInput.value || "").trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        formError.textContent = "Please enter your full name.";
        formError.hidden = false;
        nameInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        formError.textContent = "Please enter a valid email address.";
        formError.hidden = false;
        emailInput.focus();
        return;
      }

      if (!service) {
        formError.textContent = "Please select the service you need.";
        formError.hidden = false;
        serviceSelect.focus();
        return;
      }

      if (message.length < 10) {
        formError.textContent =
          "Please share at least a brief description of your project (10+ characters).";
        formError.hidden = false;
        messageInput.focus();
        return;
      }

      formError.hidden = true;

      const briefLines = [
        "New Project Enquiry — Adil Khan Studio",
        "Name: " + name,
        "Email: " + email,
        business ? "Company: " + business : null,
        "Service: " + service,
        "Project Details: " + message
      ].filter(Boolean);

      const briefText = briefLines.join("\n");
      briefPreview.textContent = briefText;

      whatsappLink.href =
        "https://wa.me/918639943613?text=" + encodeURIComponent(briefText);
      emailLink.href =
        "mailto:pathanadil2004@gmail.com?subject=" +
        encodeURIComponent("Project Enquiry: " + service + " (" + name + ")") +
        "&body=" +
        encodeURIComponent(briefText);

      enquiryForm.hidden = true;
      formConfirmation.hidden = false;
    });
  }

  if (copyBriefBtn && briefPreview) {
    copyBriefBtn.addEventListener("click", function () {
      const text = briefPreview.textContent || "";
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        copyBriefBtn.textContent = "Copied!";
        window.setTimeout(function () {
          copyBriefBtn.textContent = "Copy Brief";
        }, 2000);
      });
    });
  }

  if (resetFormBtn && enquiryForm && formConfirmation) {
    resetFormBtn.addEventListener("click", function () {
      formConfirmation.hidden = true;
      enquiryForm.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }
})();