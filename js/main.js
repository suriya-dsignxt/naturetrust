(function () {
  "use strict";

  var menuButton = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", function () {
      var header = document.getElementById("site-header");
      if (header) {
        mobileNav.style.setProperty("--mobile-nav-top", header.getBoundingClientRect().bottom + "px");
      }
      var open = mobileNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.tagName !== "A") return;
      mobileNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  }

  document.querySelectorAll("a[href*='#']").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      var target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      var header = document.getElementById("site-header");
      var offset = header ? header.offsetHeight + 18 : 92;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "smooth"
      });
    });
  });

  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightbox-image");
  var lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-item[data-full]").forEach(function (item) {
    item.addEventListener("click", function () {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = item.querySelector("img") ? item.querySelector("img").alt : "";
      lightbox.classList.add("open");
      document.body.classList.add("menu-open");
    });
  });

  function closeLightbox() {
    if (!lightbox || !lightboxImage) return;
    lightbox.classList.remove("open");
    lightboxImage.removeAttribute("src");
    document.body.classList.remove("menu-open");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });

  // Custom Select Dropdowns
  document.querySelectorAll("select").forEach(function (select) {
    select.style.display = "none";

    var container = document.createElement("div");
    container.className = "custom-select-container";
    select.parentNode.insertBefore(container, select.nextSibling);

    var trigger = document.createElement("div");
    trigger.className = "custom-select-trigger";
    trigger.setAttribute("tabindex", "0");
    trigger.setAttribute("role", "button");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    
    var triggerText = document.createElement("span");
    triggerText.textContent = select.options[select.selectedIndex] ? select.options[select.selectedIndex].textContent : "";
    trigger.appendChild(triggerText);

    var arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrow.setAttribute("class", "custom-select-arrow");
    arrow.setAttribute("viewBox", "0 0 24 24");
    var polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", "6 9 12 15 18 9");
    arrow.appendChild(polyline);
    trigger.appendChild(arrow);
    container.appendChild(trigger);

    var optionsList = document.createElement("div");
    optionsList.className = "custom-select-options";
    optionsList.setAttribute("role", "listbox");
    container.appendChild(optionsList);

    var customOptions = [];
    Array.from(select.options).forEach(function (option, index) {
      var customOption = document.createElement("div");
      customOption.className = "custom-select-option";
      if (index === select.selectedIndex) {
        customOption.classList.add("selected");
      }
      customOption.textContent = option.textContent;
      customOption.setAttribute("data-value", option.value);
      customOption.setAttribute("role", "option");
      customOption.setAttribute("aria-selected", index === select.selectedIndex ? "true" : "false");
      
      customOption.addEventListener("click", function () {
        selectOption(index);
      });
      
      optionsList.appendChild(customOption);
      customOptions.push(customOption);
    });

    function selectOption(index) {
      select.selectedIndex = index;
      triggerText.textContent = select.options[index] ? select.options[index].textContent : "";
      
      customOptions.forEach(function (opt, i) {
        opt.classList.toggle("selected", i === index);
        opt.setAttribute("aria-selected", i === index ? "true" : "false");
      });
      
      var event = document.createEvent("HTMLEvents");
      event.initEvent("change", true, true);
      select.dispatchEvent(event);
      
      closeDropdown();
    }

    function toggleDropdown() {
      var isOpen = container.classList.toggle("open");
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    function closeDropdown() {
      container.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      document.querySelectorAll(".custom-select-container").forEach(function (c) {
        if (c !== container) {
          c.classList.remove("open");
          c.querySelector(".custom-select-trigger").setAttribute("aria-expanded", "false");
        }
      });
      toggleDropdown();
    });

    document.addEventListener("click", function (e) {
      if (!container.contains(e.target)) {
        closeDropdown();
      }
    });

    var focusedIndex = -1;
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!container.classList.contains("open")) {
          toggleDropdown();
          focusedIndex = select.selectedIndex;
          updateFocusedOption();
        } else {
          if (e.key === "Enter" || e.key === " ") {
            if (focusedIndex >= 0 && focusedIndex < customOptions.length) {
              selectOption(focusedIndex);
            }
          } else if (e.key === "ArrowDown") {
            focusedIndex = (focusedIndex + 1) % customOptions.length;
            updateFocusedOption();
          } else if (e.key === "ArrowUp") {
            focusedIndex = (focusedIndex - 1 + customOptions.length) % customOptions.length;
            updateFocusedOption();
          }
        }
      } else if (e.key === "Escape") {
        closeDropdown();
        trigger.focus();
      }
    });

    function updateFocusedOption() {
      customOptions.forEach(function (opt, i) {
        opt.classList.toggle("focused", i === focusedIndex);
        if (i === focusedIndex) {
          opt.scrollIntoView({ block: "nearest" });
        }
      });
    }

    var parentForm = select.form;
    if (parentForm) {
      parentForm.addEventListener("reset", function () {
        setTimeout(function () {
          selectOption(select.selectedIndex);
        }, 0);
      });
    }
  });

  // About Page Leadership Tab Showcase Switcher
  var tabButtons = document.querySelectorAll(".lead-tab-btn");
  var contentPanes = document.querySelectorAll(".lead-content-pane");

  if (tabButtons.length && contentPanes.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-target");

        // Update active tab buttons
        tabButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });

        // Update active content panes
        contentPanes.forEach(function (pane) {
          pane.classList.toggle("active", pane.id === targetId);
        });
      });
    });
  }

  function wireForm(formId, successId) {
    var form = document.getElementById(formId);
    var success = document.getElementById(successId);
    if (!form || !success) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.reset();
      success.style.display = "block";
    });
  }

  wireForm("contactForm", "contactSuccess");
  wireForm("volunteerForm", "volunteerSuccess");

  // Dynamic Scroll Reveal & Lazy Loading Setup
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: "0px 0px -80px 0px",
      threshold: 0.05
    });

    var revealTargets = document.querySelectorAll(
      ".section h2, .section .rule, .grid-2 > div, .grid-3 > div, .grid-4 > div, .card, .media-card, .gallery-item, .programs-grid article, #objectives article, .partners-list, .partners-list span, .table-wrap, .site-footer"
    );

    revealTargets.forEach(function (el) {
      if (el.closest("#site-header") || el.closest(".hero") || el.closest(".page-hero") || el.closest("#page-loader")) {
        return;
      }
      el.classList.add("fade-up");
      revealObserver.observe(el);
    });
  }

  // Ensure lazy loading on all non-above-the-fold images
  document.querySelectorAll("img").forEach(function (img) {
    if (img.closest("#site-header") || img.closest(".hero") || img.closest(".page-hero") || img.closest("#page-loader")) {
      return;
    }
    if (!img.getAttribute("loading")) {
      img.setAttribute("loading", "lazy");
    }
  });
})();
