/**
 * Udaan Table Tennis Club — Core UI Interactions
 * Mobile drawer navigation, Map Lightbox modal, and module initialization.
 */
(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      nav.classList.toggle("is-open", !expanded);
    });

    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        if (window.innerWidth < 1024) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        }
      });
    }
  }

  function initMapLightbox() {
    var mapModal = document.getElementById("mapModal");
    var openBtn = document.getElementById("btnExpandMap");
    if (!mapModal || !openBtn) return;

    var frame = document.getElementById("mapModalFrame");
    var mapUrl =
      "https://maps.google.com/maps?q=23.196911173094072,77.1057932054133&z=16&output=embed";

    function openMap() {
      if (frame && !frame.getAttribute("src")) {
        frame.setAttribute("src", mapUrl);
      }
      mapModal.classList.add("is-open");
      mapModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeMap() {
      mapModal.classList.remove("is-open");
      mapModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openMap);

    var closers = mapModal.querySelectorAll("[data-close-map]");
    for (var i = 0; i < closers.length; i++) {
      closers[i].addEventListener("click", closeMap);
    }

    mapModal.addEventListener("click", function (e) {
      if (e.target === mapModal) closeMap();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mapModal.classList.contains("is-open")) {
        closeMap();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.UdaanI18n) window.UdaanI18n.init();
    initMobileNav();
    initMapLightbox();
    if (window.UdaanTrialBooking) window.UdaanTrialBooking.init();
  });
})();
