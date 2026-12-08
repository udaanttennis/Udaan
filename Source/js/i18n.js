/**
 * Udaan Table Tennis Club — Bilingual Dictionary & Switcher (English / Hindi)
 * Persists language selection in browser localStorage ("udaan_lang").
 */
(function () {
  "use strict";

  var STORAGE_KEY = "udaan_lang";

  var TRANSLATIONS = {
    en: {
      nav_home: "Home",
      nav_programs: "Training Programs",
      nav_facilities: "Facilities",
      nav_contact: "Contact",

      hero_welcome: "WELCOME TO",
      hero_title_sub: "Table Tennis Club",
      hero_tag_1: "Train",
      hero_tag_2: "Improve",
      hero_tag_3: "Compete",
      hero_tag_4: "Achieve",
      hero_subtitle:
        "A dedicated Table Tennis Academy for budding and competitive players.",
      cta_book_trial: "Book Free Trial",

      about_heading: "About the Academy",
      about_desc:
        "Udaan Table Tennis Club is a professionally managed academy committed to developing table tennis skills at all levels. We provide structured coaching, modern training facilities, and a supportive environment for beginners, school players and aspiring competitive athletes.",
      card_coaching: "Professional Coaching",
      card_skill: "Skill Development",
      card_tournament: "Tournament Preparation",
      card_age: "All Age Groups",
      card_safe: "Safe & Friendly Environment",

      contact_heading: "Get in Touch",
      label_mobile: "Mobile:",
      label_email: "Email:",
      label_address: "Address:",
      label_timings: "Timings:",
      val_address_short:
        "Anjani Dham Phase-1, Sherpur, Sehore, MP (466001)",
      val_timings: "Saturday & Sunday, 11:00 AM – 7:00 PM",
      trial_prompt_line1: "Start your table tennis journey today!",
      trial_prompt_line2:
        "Book a free trial session and experience our training environment.",
      trial_hours_badge: "Weekend Trial Slots: Sat & Sun, 11:00 AM – 7:00 PM",

      footer_club_name: "Udaan Table Tennis Club",
      footer_address:
        "Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001",
      footer_timings: "Open: Saturday & Sunday, 11:00 AM – 7:00 PM",
      footer_copyright:
        "© 2026 Udaan Table Tennis Club, Sehore. All rights reserved.",
      map_expand_label: "Expand Google Map",
      map_modal_title: "Club Location — Anjani Dham Phase-1, Sherpur, Sehore",
      map_directions_btn: "Open in Google Maps (Directions)",

      modal_trial_title: "Book Your Free Trial Session",
      modal_trial_notice:
        "Club & Trial Sessions operate on Saturday and Sunday from 11:00 AM to 7:00 PM.",
      field_name: "Player Full Name *",
      ph_name: "Enter full name",
      field_mobile: "Mobile / WhatsApp Number *",
      ph_mobile: "10-digit mobile number",
      field_age: "Age Group *",
      opt_select: "Select...",
      opt_age_u10: "Under 10 Years",
      opt_age_10_15: "10 – 15 Years",
      opt_age_16_25: "16 – 25 Years",
      opt_age_25p: "Above 25 Years",
      field_level: "Skill Level *",
      opt_lvl_beginner: "Beginner",
      opt_lvl_inter: "Intermediate",
      opt_lvl_comp: "Competitive",
      field_date: "Preferred Weekend Date (Sat / Sun) *",
      quick_next_sat: "Next Saturday",
      quick_next_sun: "Next Sunday",
      field_slot: "Preferred Time Slot (11 AM – 7 PM) *",
      field_notes: "Notes / Parent Name (Optional)",
      ph_notes: "Any questions or parent/guardian name",
      btn_confirm_trial: "Confirm Free Trial",
      btn_sending: "Sending...",

      err_name: "Please enter the player's full name (at least 2 characters).",
      err_mobile: "Please enter a valid 10-digit Indian mobile number.",
      err_age: "Please select an age group.",
      err_level: "Please select a skill level.",
      err_date_required: "Please choose a preferred trial date.",
      err_date_past: "Please choose today or an upcoming weekend date.",
      err_date_weekend:
        "Trial sessions are available only on Saturday and Sunday (11:00 AM – 7:00 PM).",
      err_slot: "Please select a preferred time slot.",

      success_title: "Trial Request Ready!",
      success_subtitle:
        "Please tap below to send your booking details directly to Coach on WhatsApp or Email.",
      success_emailed_title: "Free Trial Booked & Emailed!",
      success_emailed_subtitle:
        "Your booking details have been emailed directly to Coach (udaan.ttennis@gmail.com). You can also send a quick message on WhatsApp below.",
      success_fallback_subtitle:
        "Auto-email could not be completed right now. Please tap below to send your booking directly via WhatsApp or Email.",
      sum_name: "Player:",
      sum_mobile: "Mobile:",
      sum_age: "Age Group:",
      sum_level: "Skill Level:",
      sum_date: "Weekend Date:",
      sum_slot: "Time Slot:",
      btn_send_whatsapp: "Send Booking on WhatsApp",
      btn_send_email: "Send via Email",
      btn_close: "Close",

      programs_badge: "Coming Soon",
      programs_title: "Training Programs",
      programs_desc:
        "Detailed training curriculum, batch schedules, and coaching tiers will be published here shortly. Meanwhile, visit us on Saturday or Sunday (11:00 AM – 7:00 PM) or book a free trial session.",
      facilities_badge: "Coming Soon",
      facilities_title: "Club Facilities",
      facilities_desc:
        "Complete information on our tables, playing arena, lighting, and equipment will be updated soon. Book a free weekend trial to experience the training floor in person.",
      btn_back_home: "Back to Home"
    },

    hi: {
      nav_home: "होम",
      nav_programs: "प्रशिक्षण कार्यक्रम",
      nav_facilities: "सुविधाएं",
      nav_contact: "संपर्क करें",

      hero_welcome: "आपका स्वागत है",
      hero_title_sub: "टेबल टेनिस क्लब",
      hero_tag_1: "प्रशिक्षण",
      hero_tag_2: "सुधार",
      hero_tag_3: "प्रतिस्पर्धा",
      hero_tag_4: "सफलता",
      hero_subtitle:
        "उभरते और प्रतिस्पर्धी खिलाड़ियों के लिए एक समर्पित टेबल टेनिस अकादमी।",
      cta_book_trial: "निःशुल्क ट्रायल बुक करें",

      about_heading: "अकादमी के बारे में",
      about_desc:
        "उड़ान टेबल टेनिस क्लब एक पेशेवर रूप से संचालित अकादमी है, जो हर स्तर के खिलाड़ियों के कौशल को निखारने के लिए प्रतिबद्ध है। हम शुरुआती, स्कूली खिलाड़ियों और उभरते प्रतिस्पर्धी एथलीटों के लिए व्यवस्थित कोचिंग, आधुनिक प्रशिक्षण सुविधाएं और सहयोगी वातावरण प्रदान करते हैं।",
      card_coaching: "पेशेवर कोचिंग",
      card_skill: "कौशल विकास",
      card_tournament: "टूर्नामेंट की तैयारी",
      card_age: "सभी आयु वर्ग",
      card_safe: "सुरक्षित एवं मित्रवत माहौल",

      contact_heading: "संपर्क करें",
      label_mobile: "मोबाइल:",
      label_email: "ईमेल:",
      label_address: "पता:",
      label_timings: "समय:",
      val_address_short:
        "अंजनी धाम फेज-1, शेरपुर, सीहोर, मध्य प्रदेश (466001)",
      val_timings: "शनिवार और रविवार, सुबह 11:00 से शाम 7:00 बजे तक",
      trial_prompt_line1: "आज ही अपनी टेबल टेनिस यात्रा शुरू करें!",
      trial_prompt_line2:
        "निःशुल्क ट्रायल सत्र बुक करें और हमारे प्रशिक्षण माहौल का अनुभव करें।",
      trial_hours_badge:
        "वीकेंड ट्रायल स्लॉट: शनिवार एवं रविवार, सुबह 11:00 – शाम 7:00",

      footer_club_name: "उड़ान टेबल टेनिस क्लब",
      footer_address:
        "अंजनी धाम फेज-1, शेरपुर, सीहोर, मध्य प्रदेश – 466001",
      footer_timings: "खुला समय: शनिवार व रविवार, सुबह 11:00 – शाम 7:00",
      footer_copyright:
        "© 2026 उड़ान टेबल टेनिस क्लब, सीहोर। सर्वाधिकार सुरक्षित।",
      map_expand_label: "गूगल मैप बड़ा देखें",
      map_modal_title: "क्लब लोकेशन — अंजनी धाम फेज-1, शेरपुर, सीहोर",
      map_directions_btn: "गूगल मैप्स में दिशा-निर्देश खोलें",

      modal_trial_title: "निःशुल्क ट्रायल सत्र बुक करें",
      modal_trial_notice:
        "क्लब और ट्रायल सत्र केवल शनिवार और रविवार को सुबह 11:00 से शाम 7:00 बजे तक चलते हैं।",
      field_name: "खिलाड़ी का पूरा नाम *",
      ph_name: "पूरा नाम लिखें",
      field_mobile: "मोबाइल / व्हाट्सएप नंबर *",
      ph_mobile: "10 अंकों का मोबाइल नंबर",
      field_age: "आयु वर्ग *",
      opt_select: "चुनें...",
      opt_age_u10: "10 वर्ष से कम",
      opt_age_10_15: "10 – 15 वर्ष",
      opt_age_16_25: "16 – 25 वर्ष",
      opt_age_25p: "25 वर्ष से अधिक",
      field_level: "कौशल स्तर *",
      opt_lvl_beginner: "शुरुआती (Beginner)",
      opt_lvl_inter: "मध्यम (Intermediate)",
      opt_lvl_comp: "प्रतिस्पर्धी (Competitive)",
      field_date: "पसंदीदा वीकेंड तारीख (शनि / रवि) *",
      quick_next_sat: "अगला शनिवार",
      quick_next_sun: "अगला रविवार",
      field_slot: "पसंदीदा समय स्लॉट (11 AM – 7 PM) *",
      field_notes: "टिप्पणी / अभिभावक का नाम (वैकल्पिक)",
      ph_notes: "कोई प्रश्न या माता-पिता/अभिभावक का नाम",
      btn_confirm_trial: "निःशुल्क ट्रायल कन्फर्म करें",
      btn_sending: "भेजा जा रहा है...",

      err_name: "कृपया खिलाड़ी का पूरा नाम लिखें (कम से कम 2 अक्षर)।",
      err_mobile: "कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
      err_age: "कृपया आयु वर्ग चुनें।",
      err_level: "कृपया कौशल स्तर चुनें।",
      err_date_required: "कृपया पसंदीदा ट्रायल तारीख चुनें।",
      err_date_past: "कृपया आज या आने वाले वीकेंड की तारीख चुनें।",
      err_date_weekend:
        "ट्रायल सत्र केवल शनिवार और रविवार (सुबह 11:00 – शाम 7:00) को उपलब्ध हैं।",
      err_slot: "कृपया पसंदीदा समय स्लॉट चुनें।",

      success_title: "ट्रायल बुकिंग विवरण तैयार है!",
      success_subtitle:
        "कोच को अपनी बुकिंग भेजने के लिए नीचे व्हाट्सएप या ईमेल बटन पर क्लिक करें।",
      success_emailed_title: "निःशुल्क ट्रायल बुक और ईमेल हो गया!",
      success_emailed_subtitle:
        "आपकी बुकिंग का विवरण सीधे कोच के ईमेल (udaan.ttennis@gmail.com) पर भेज दिया गया है। आप चाहें तो नीचे व्हाट्सएप से भी संदेश भेज सकते हैं।",
      success_fallback_subtitle:
        "ऑटो-ईमेल अभी पूरा नहीं हो सका। कृपया नीचे दिए व्हाट्सएप या ईमेल बटन से अपनी बुकिंग सीधे भेजें।",
      sum_name: "खिलाड़ी:",
      sum_mobile: "मोबाइल:",
      sum_age: "आयु वर्ग:",
      sum_level: "कौशल स्तर:",
      sum_date: "वीकेंड तारीख:",
      sum_slot: "समय स्लॉट:",
      btn_send_whatsapp: "व्हाट्सएप पर बुकिंग भेजें",
      btn_send_email: "ईमेल से भेजें",
      btn_close: "बंद करें",

      programs_badge: "जल्द आ रहा है",
      programs_title: "प्रशिक्षण कार्यक्रम",
      programs_desc:
        "प्रशिक्षण पाठ्यक्रम, बैच समय और कोचिंग विवरण जल्द ही यहाँ उपलब्ध होंगे। तब तक आप शनिवार या रविवार (सुबह 11:00 – शाम 7:00) को क्लब आ सकते हैं या निःशुल्क ट्रायल बुक कर सकते हैं।",
      facilities_badge: "जल्द आ रहा है",
      facilities_title: "क्लब सुविधाएं",
      facilities_desc:
        "हमारे टेबल्स, प्लेइंग एरिना, लाइटिंग और उपकरणों की पूरी जानकारी जल्द ही अपडेट की जाएगी। प्रशिक्षण हॉल का अनुभव लेने के लिए निःशुल्क वीकेंड ट्रायल बुक करें।",
      btn_back_home: "होम पेज पर वापस जाएं"
    }
  };

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "hi" ? "hi" : "en";
    } catch (e) {
      return "en";
    }
  }

  function applyLanguage(lang) {
    var safeLang = lang === "hi" ? "hi" : "en";
    var dict = TRANSLATIONS[safeLang];

    document.documentElement.setAttribute("lang", safeLang);
    document.body.classList.add("is-lang-switching");

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    }

    var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < placeholderNodes.length; j++) {
      var input = placeholderNodes[j];
      var pKey = input.getAttribute("data-i18n-placeholder");
      if (dict[pKey] !== undefined) {
        input.setAttribute("placeholder", dict[pKey]);
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var aEl = ariaNodes[k];
      var aKey = aEl.getAttribute("data-i18n-aria");
      if (dict[aKey] !== undefined) {
        aEl.setAttribute("aria-label", dict[aKey]);
      }
    }

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      var isCurrent = btn.getAttribute("data-lang-btn") === safeLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {
      /* Ignore storage quota / private mode issues */
    }

    window.setTimeout(function () {
      document.body.classList.remove("is-lang-switching");
    }, 150);
  }

  function initI18n() {
    var currentLang = getSavedLang();
    applyLanguage(currentLang);

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var nextLang = this.getAttribute("data-lang-btn");
        applyLanguage(nextLang);
      });
    }
  }

  window.UdaanI18n = {
    init: initI18n,
    getLang: getSavedLang,
    t: function (key) {
      var lang = getSavedLang();
      return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || key;
    }
  };
})();
