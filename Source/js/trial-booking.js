/**
 * Udaan Table Tennis Club — Free Trial Booking (Zero Backend / Zero DB)
 * Enforces Saturday & Sunday (11:00 AM - 7:00 PM) slot selection,
 * validates 10-digit Indian mobile numbers, submits automatically via Web3Forms,
 * and builds safe WhatsApp & mailto fallback links.
 */
(function () {
  "use strict";

  var CLUB_WHATSAPP = "917879469811";
  var CLUB_EMAIL = "udaan.ttennis@gmail.com";
  /* Replace with your public Web3Forms access key from https://web3forms.com */
  var WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
  var WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

  function pad2(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function formatDateISO(dateObj) {
    return (
      dateObj.getFullYear() +
      "-" +
      pad2(dateObj.getMonth() + 1) +
      "-" +
      pad2(dateObj.getDate())
    );
  }

  function parseLocalDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) {
      return null;
    }
    var parts = isoStr.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function getUpcomingWeekendDate(targetDay) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var diff = (targetDay - today.getDay() + 7) % 7;
    var result = new Date(today.getTime());
    result.setDate(today.getDate() + diff);
    return formatDateISO(result);
  }

  function initTrialBooking() {
    var modal = document.getElementById("trialModal");
    if (!modal) return;

    var form = document.getElementById("trialForm");
    var successBox = document.getElementById("trialSuccess");
    var dateInput = document.getElementById("trialDate");
    var slotInput = document.getElementById("trialSlot");
    var slotButtons = modal.querySelectorAll("[data-slot]");
    var quickSatBtn = document.getElementById("pickNextSat");
    var quickSunBtn = document.getElementById("pickNextSun");
    var whatsappLink = document.getElementById("btnWhatsAppBooking");
    var emailLink = document.getElementById("btnEmailBooking");
    var submitBtn = document.getElementById("trialSubmitBtn");
    var submitText = document.getElementById("trialSubmitText");
    var successTitle = document.getElementById("successTitle");
    var successSubtitle = document.getElementById("successSubtitle");
    var botcheckInput = document.getElementById("trialBotcheck");
    var isSubmitting = false;

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    dateInput.setAttribute("min", formatDateISO(today));

    function setWeekendChipLabels() {
      var satIso = getUpcomingWeekendDate(6);
      var sunIso = getUpcomingWeekendDate(0);
      if (quickSatBtn) quickSatBtn.setAttribute("data-date", satIso);
      if (quickSunBtn) quickSunBtn.setAttribute("data-date", sunIso);
    }

    function clearErrors() {
      var errors = form.querySelectorAll(".field-error");
      for (var i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
        errors[i].classList.remove("is-visible");
      }
      var invalids = form.querySelectorAll(".is-invalid");
      for (var j = 0; j < invalids.length; j++) {
        invalids[j].classList.remove("is-invalid");
      }
    }

    function showError(fieldId, errorId, messageKey) {
      var field = document.getElementById(fieldId);
      var err = document.getElementById(errorId);
      if (field) field.classList.add("is-invalid");
      if (err) {
        err.textContent = window.UdaanI18n.t(messageKey);
        err.classList.add("is-visible");
      }
    }

    function selectSlot(btn) {
      for (var i = 0; i < slotButtons.length; i++) {
        slotButtons[i].classList.remove("is-selected");
        slotButtons[i].setAttribute("aria-pressed", "false");
      }
      btn.classList.add("is-selected");
      btn.setAttribute("aria-pressed", "true");
      slotInput.value = btn.getAttribute("data-slot");
      var err = document.getElementById("errSlot");
      if (err) {
        err.textContent = "";
        err.classList.remove("is-visible");
      }
    }

    function openModal() {
      isSubmitting = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) {
        submitText.textContent = window.UdaanI18n.t("btn_confirm_trial");
      }
      setWeekendChipLabels();
      clearErrors();
      form.style.display = "block";
      successBox.classList.remove("is-visible");
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      var nameInput = document.getElementById("trialName");
      if (nameInput) nameInput.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    var triggers = document.querySelectorAll("[data-open-trial]");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function (e) {
        e.preventDefault();
        openModal();
      });
    }

    var closers = modal.querySelectorAll("[data-close-modal]");
    for (var c = 0; c < closers.length; c++) {
      closers[c].addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    for (var s = 0; s < slotButtons.length; s++) {
      slotButtons[s].addEventListener("click", function () {
        selectSlot(this);
      });
    }

    function handleQuickDate(btn) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        dateInput.value = btn.getAttribute("data-date");
        dateInput.classList.remove("is-invalid");
        var err = document.getElementById("errDate");
        if (err) {
          err.textContent = "";
          err.classList.remove("is-visible");
        }
      });
    }

    handleQuickDate(quickSatBtn);
    handleQuickDate(quickSunBtn);

    dateInput.addEventListener("change", function () {
      var picked = parseLocalDate(dateInput.value);
      var err = document.getElementById("errDate");
      if (!picked) return;
      var day = picked.getDay();
      if (day !== 0 && day !== 6) {
        showError("trialDate", "errDate", "err_date_weekend");
      } else if (err) {
        dateInput.classList.remove("is-invalid");
        err.textContent = "";
        err.classList.remove("is-visible");
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;
      if (botcheckInput && botcheckInput.checked) return;

      clearErrors();

      var name = document.getElementById("trialName").value.trim();
      var mobile = document.getElementById("trialMobile").value.trim();
      var ageSelect = document.getElementById("trialAge");
      var levelSelect = document.getElementById("trialLevel");
      var ageVal = ageSelect.value;
      var levelVal = levelSelect.value;
      var dateVal = dateInput.value;
      var slotVal = slotInput.value;
      var notes = document.getElementById("trialNotes").value.trim();

      var valid = true;

      if (name.length < 2) {
        showError("trialName", "errName", "err_name");
        valid = false;
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        showError("trialMobile", "errMobile", "err_mobile");
        valid = false;
      }

      if (!ageVal) {
        showError("trialAge", "errAge", "err_age");
        valid = false;
      }

      if (!levelVal) {
        showError("trialLevel", "errLevel", "err_level");
        valid = false;
      }

      var pickedDate = parseLocalDate(dateVal);
      var nowZero = new Date();
      nowZero.setHours(0, 0, 0, 0);

      if (!pickedDate) {
        showError("trialDate", "errDate", "err_date_required");
        valid = false;
      } else if (pickedDate < nowZero) {
        showError("trialDate", "errDate", "err_date_past");
        valid = false;
      } else if (pickedDate.getDay() !== 0 && pickedDate.getDay() !== 6) {
        showError("trialDate", "errDate", "err_date_weekend");
        valid = false;
      }

      if (!slotVal) {
        showError("trialSlot", "errSlot", "err_slot");
        valid = false;
      }

      if (!valid) return;

      var ageText = ageSelect.options[ageSelect.selectedIndex].textContent;
      var levelText = levelSelect.options[levelSelect.selectedIndex].textContent;

      /* Populate confirmation summary safely via textContent (never innerHTML) */
      document.getElementById("sumValName").textContent = name;
      document.getElementById("sumValMobile").textContent = mobile;
      document.getElementById("sumValAge").textContent = ageText;
      document.getElementById("sumValLevel").textContent = levelText;
      document.getElementById("sumValDate").textContent = dateVal;
      document.getElementById("sumValSlot").textContent = slotVal;

      var messageLines = [
        "Hello Udaan Table Tennis Club,",
        "I would like to book a Free Trial session:",
        "- Player Name: " + name,
        "- Mobile: " + mobile,
        "- Age Group: " + ageText,
        "- Skill Level: " + levelText,
        "- Preferred Date: " + dateVal,
        "- Time Slot: " + slotVal
      ];
      if (notes) {
        messageLines.push("- Notes: " + notes);
      }
      var plainMessage = messageLines.join("\n");

      whatsappLink.href =
        "https://wa.me/" +
        CLUB_WHATSAPP +
        "?text=" +
        encodeURIComponent(plainMessage);

      emailLink.href =
        "mailto:" +
        CLUB_EMAIL +
        "?subject=" +
        encodeURIComponent("Free Trial Booking - " + name) +
        "&body=" +
        encodeURIComponent(plainMessage);

      function showConfirmation(titleKey, subtitleKey) {
        if (successTitle) {
          successTitle.setAttribute("data-i18n", titleKey);
          successTitle.textContent = window.UdaanI18n.t(titleKey);
        }
        if (successSubtitle) {
          successSubtitle.setAttribute("data-i18n", subtitleKey);
          successSubtitle.textContent = window.UdaanI18n.t(subtitleKey);
        }
        form.style.display = "none";
        successBox.classList.add("is-visible");
      }

      function setSubmittingState(active) {
        isSubmitting = active;
        if (submitBtn) submitBtn.disabled = active;
        if (submitText) {
          submitText.textContent = window.UdaanI18n.t(
            active ? "btn_sending" : "btn_confirm_trial"
          );
        }
      }

      var hasWeb3Key =
        WEB3FORMS_ACCESS_KEY &&
        WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY";

      if (!hasWeb3Key) {
        showConfirmation("success_title", "success_subtitle");
        return;
      }

      setSubmittingState(true);

      fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Free Trial Booking - " + name,
          from_name: "Udaan Table Tennis Club Portal",
          name: name,
          mobile: mobile,
          age_group: ageText,
          skill_level: levelText,
          preferred_date: dateVal,
          time_slot: slotVal,
          notes: notes || "None",
          botcheck: false
        })
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          setSubmittingState(false);
          if (result.ok && result.data && result.data.success) {
            showConfirmation("success_emailed_title", "success_emailed_subtitle");
          } else {
            showConfirmation("success_title", "success_fallback_subtitle");
          }
        })
        .catch(function () {
          setSubmittingState(false);
          showConfirmation("success_title", "success_fallback_subtitle");
        });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    if (window.location.hash === "#book-trial") {
      openModal();
    }
  }

  window.UdaanTrialBooking = {
    init: initTrialBooking
  };
})();
