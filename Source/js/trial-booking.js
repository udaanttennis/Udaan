/**
 * Udaan Table Tennis Club — Student Free Trial & Coach Application (Zero Backend / Zero DB)
 * Shares modal lifecycle, error rendering, pill selection, Web3Forms AJAX relay,
 * and XSS-safe WhatsApp & mailto fallback helpers.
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

  function clearErrors(form) {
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

  function initPillSelector(container, selector, attrName, hiddenInput, errorId) {
    var buttons = container.querySelectorAll(selector);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].classList.remove("is-selected");
          buttons[j].setAttribute("aria-pressed", "false");
        }
        this.classList.add("is-selected");
        this.setAttribute("aria-pressed", "true");
        hiddenInput.value = this.getAttribute(attrName);
        var err = document.getElementById(errorId);
        if (err) {
          err.textContent = "";
          err.classList.remove("is-visible");
        }
      });
    }
  }

  function setupModalLifecycle(opts) {
    var modal = document.getElementById(opts.modalId);
    if (!modal) return null;

    var form = document.getElementById(opts.formId);
    var successBox = document.getElementById(opts.successId);
    var submitBtn = document.getElementById(opts.submitBtnId);
    var submitText = document.getElementById(opts.submitTextId);
    var focusEl = document.getElementById(opts.firstFocusId);
    var state = { isSubmitting: false };

    function openModal() {
      state.isSubmitting = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) {
        submitText.textContent = window.UdaanI18n.t(opts.submitLabelKey);
      }
      if (opts.onOpen) opts.onOpen();
      clearErrors(form);
      form.style.display = "block";
      successBox.classList.remove("is-visible");
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (focusEl) focusEl.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    var triggers = document.querySelectorAll(opts.triggerSelector);
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function (e) {
        e.preventDefault();
        openModal();
      });
    }

    var closers = modal.querySelectorAll(opts.closeSelector);
    for (var c = 0; c < closers.length; c++) {
      closers[c].addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    if (window.location.hash === opts.hashTrigger) {
      openModal();
    }

    return {
      modal: modal,
      form: form,
      successBox: successBox,
      submitBtn: submitBtn,
      submitText: submitText,
      state: state
    };
  }

  function deliverSubmission(ctx, config) {
    var whatsappLink = document.getElementById(config.whatsappLinkId);
    var emailLink = document.getElementById(config.emailLinkId);
    var successTitle = document.getElementById(config.successTitleId);
    var successSubtitle = document.getElementById(config.successSubtitleId);

    whatsappLink.href =
      "https://wa.me/" +
      CLUB_WHATSAPP +
      "?text=" +
      encodeURIComponent(config.plainMessage);

    emailLink.href =
      "mailto:" +
      CLUB_EMAIL +
      "?subject=" +
      encodeURIComponent(config.emailSubject) +
      "&body=" +
      encodeURIComponent(config.plainMessage);

    function showConfirmation(titleKey, subtitleKey) {
      if (successTitle) {
        successTitle.setAttribute("data-i18n", titleKey);
        successTitle.textContent = window.UdaanI18n.t(titleKey);
      }
      if (successSubtitle) {
        successSubtitle.setAttribute("data-i18n", subtitleKey);
        successSubtitle.textContent = window.UdaanI18n.t(subtitleKey);
      }
      ctx.form.style.display = "none";
      ctx.successBox.classList.add("is-visible");
    }

    function setSubmittingState(active) {
      ctx.state.isSubmitting = active;
      if (ctx.submitBtn) ctx.submitBtn.disabled = active;
      if (ctx.submitText) {
        ctx.submitText.textContent = window.UdaanI18n.t(
          active ? "btn_sending" : config.submitLabelKey
        );
      }
    }

    var hasWeb3Key =
      WEB3FORMS_ACCESS_KEY &&
      WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY";

    if (!hasWeb3Key) {
      showConfirmation(config.defaultTitleKey, config.defaultSubtitleKey);
      return;
    }

    setSubmittingState(true);
    config.payload.access_key = WEB3FORMS_ACCESS_KEY;
    config.payload.from_name = "Udaan Table Tennis Club Portal";
    config.payload.botcheck = false;

    fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(config.payload)
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        setSubmittingState(false);
        if (result.ok && result.data && result.data.success) {
          showConfirmation(config.emailedTitleKey, config.emailedSubtitleKey);
        } else {
          showConfirmation(config.defaultTitleKey, "success_fallback_subtitle");
        }
      })
      .catch(function () {
        setSubmittingState(false);
        showConfirmation(config.defaultTitleKey, "success_fallback_subtitle");
      });
  }

  function initTrialBooking() {
    var dateInput = document.getElementById("trialDate");
    var quickSatBtn = document.getElementById("pickNextSat");
    var quickSunBtn = document.getElementById("pickNextSun");

    var ctx = setupModalLifecycle({
      modalId: "trialModal",
      formId: "trialForm",
      successId: "trialSuccess",
      submitBtnId: "trialSubmitBtn",
      submitTextId: "trialSubmitText",
      submitLabelKey: "btn_confirm_trial",
      firstFocusId: "trialName",
      triggerSelector: "[data-open-trial]",
      closeSelector: "[data-close-modal]",
      hashTrigger: "#book-trial",
      onOpen: function () {
        if (quickSatBtn) quickSatBtn.setAttribute("data-date", getUpcomingWeekendDate(6));
        if (quickSunBtn) quickSunBtn.setAttribute("data-date", getUpcomingWeekendDate(0));
      }
    });
    if (!ctx) return;

    var slotInput = document.getElementById("trialSlot");
    var botcheckInput = document.getElementById("trialBotcheck");

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    dateInput.setAttribute("min", formatDateISO(today));

    initPillSelector(ctx.modal, "[data-slot]", "data-slot", slotInput, "errSlot");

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

    ctx.form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ctx.state.isSubmitting) return;
      if (botcheckInput && botcheckInput.checked) return;

      clearErrors(ctx.form);

      var name = document.getElementById("trialName").value.trim();
      var mobile = document.getElementById("trialMobile").value.trim();
      var ageSelect = document.getElementById("trialAge");
      var levelSelect = document.getElementById("trialLevel");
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
      if (!ageSelect.value) {
        showError("trialAge", "errAge", "err_age");
        valid = false;
      }
      if (!levelSelect.value) {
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

      deliverSubmission(ctx, {
        whatsappLinkId: "btnWhatsAppBooking",
        emailLinkId: "btnEmailBooking",
        successTitleId: "successTitle",
        successSubtitleId: "successSubtitle",
        submitLabelKey: "btn_confirm_trial",
        defaultTitleKey: "success_title",
        defaultSubtitleKey: "success_subtitle",
        emailedTitleKey: "success_emailed_title",
        emailedSubtitleKey: "success_emailed_subtitle",
        emailSubject: "Free Trial Booking - " + name,
        plainMessage: messageLines.join("\n"),
        payload: {
          subject: "New Free Trial Booking - " + name,
          type: "Student Free Trial",
          name: name,
          mobile: mobile,
          age_group: ageText,
          skill_level: levelText,
          preferred_date: dateVal,
          time_slot: slotVal,
          notes: notes || "None"
        }
      });
    });
  }

  function initCoachApplication() {
    var ctx = setupModalLifecycle({
      modalId: "coachModal",
      formId: "coachForm",
      successId: "coachSuccess",
      submitBtnId: "coachSubmitBtn",
      submitTextId: "coachSubmitText",
      submitLabelKey: "btn_submit_coach",
      firstFocusId: "coachName",
      triggerSelector: "[data-open-coach]",
      closeSelector: "[data-close-coach-modal]",
      hashTrigger: "#apply-coach"
    });
    if (!ctx) return;

    var availInput = document.getElementById("coachAvailability");
    var botcheckInput = document.getElementById("coachBotcheck");

    initPillSelector(ctx.modal, "[data-avail]", "data-avail", availInput, "errCoachAvail");

    ctx.form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ctx.state.isSubmitting) return;
      if (botcheckInput && botcheckInput.checked) return;

      clearErrors(ctx.form);

      var name = document.getElementById("coachName").value.trim();
      var mobile = document.getElementById("coachMobile").value.trim();
      var email = document.getElementById("coachEmail").value.trim();
      var city = document.getElementById("coachCity").value.trim();
      var expSelect = document.getElementById("coachExp");
      var levelSelect = document.getElementById("coachLevel");
      var availVal = availInput.value;
      var bio = document.getElementById("coachBio").value.trim();

      var valid = true;
      if (name.length < 2) {
        showError("coachName", "errCoachName", "err_coach_name");
        valid = false;
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        showError("coachMobile", "errCoachMobile", "err_mobile");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("coachEmail", "errCoachEmail", "err_coach_email");
        valid = false;
      }
      if (city.length < 2) {
        showError("coachCity", "errCoachCity", "err_coach_city");
        valid = false;
      }
      if (!expSelect.value) {
        showError("coachExp", "errCoachExp", "err_coach_exp");
        valid = false;
      }
      if (!levelSelect.value) {
        showError("coachLevel", "errCoachLevel", "err_coach_level");
        valid = false;
      }
      if (!availVal) {
        showError("coachAvailability", "errCoachAvail", "err_coach_avail");
        valid = false;
      }

      if (!valid) return;

      var expText = expSelect.options[expSelect.selectedIndex].textContent;
      var levelText = levelSelect.options[levelSelect.selectedIndex].textContent;
      var availText = window.UdaanI18n.t(availVal);

      /* Populate confirmation summary safely via textContent (never innerHTML) */
      document.getElementById("coachSumName").textContent = name;
      document.getElementById("coachSumMobile").textContent = mobile;
      document.getElementById("coachSumEmail").textContent = email;
      document.getElementById("coachSumCity").textContent = city;
      document.getElementById("coachSumExp").textContent = expText;
      document.getElementById("coachSumLevel").textContent = levelText;
      document.getElementById("coachSumAvail").textContent = availText;

      var messageLines = [
        "Hello Udaan Table Tennis Club,",
        "I would like to apply for the Table Tennis Coach position:",
        "- Applicant Name: " + name,
        "- Mobile: " + mobile,
        "- Email: " + email,
        "- City: " + city,
        "- Experience: " + expText,
        "- Highest Level: " + levelText,
        "- Availability: " + availText
      ];
      if (bio) {
        messageLines.push("- Background / Certifications: " + bio);
      }

      deliverSubmission(ctx, {
        whatsappLinkId: "btnWhatsAppCoach",
        emailLinkId: "btnEmailCoach",
        successTitleId: "coachSuccessTitle",
        successSubtitleId: "coachSuccessSubtitle",
        submitLabelKey: "btn_submit_coach",
        defaultTitleKey: "coach_success_title",
        defaultSubtitleKey: "coach_success_subtitle",
        emailedTitleKey: "coach_success_emailed_title",
        emailedSubtitleKey: "coach_success_emailed_subtitle",
        emailSubject: "Table Tennis Coach Application - " + name,
        plainMessage: messageLines.join("\n"),
        payload: {
          subject: "New Table Tennis Coach Application - " + name,
          type: "Table Tennis Coach Application",
          name: name,
          mobile: mobile,
          email: email,
          city: city,
          experience: expText,
          highest_level: levelText,
          availability: availText,
          bio: bio || "None"
        }
      });
    });
  }

  window.UdaanTrialBooking = {
    init: function () {
      initTrialBooking();
      initCoachApplication();
    }
  };
})();
