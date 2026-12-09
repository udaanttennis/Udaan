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
      nav_about: "About Us",
      nav_contact: "Contact",

      hero_welcome: "WELCOME TO",
      hero_seo_prefix: "Table Tennis Academy in Sehore –",
      hero_title_sub: "Table Tennis Club",
      hero_tag_1: "Train",
      hero_tag_2: "Improve",
      hero_tag_3: "Compete",
      hero_tag_4: "Achieve",
      hero_subtitle:
        "A dedicated Table Tennis Academy for budding and competitive players.",
      cta_book_trial: "Book Free Trial",
      cta_apply_coach: "Apply for Table Tennis Coach",
      coach_callout_text:
        "Passionate about coaching? Apply to join our coaching team at Sehore.",
      cta_whatsapp_enquiry: "Enquire on WhatsApp",
      cta_call_now: "Call +91 7879469811",

      about_heading: "About उड़ान Table Tennis Club",
      about_desc:
        "Udaan Table Tennis Club is a professionally managed academy in Sehore, Madhya Pradesh committed to developing table tennis skills at all levels. We provide structured coaching, modern training facilities, and a supportive environment for beginners, school players and aspiring competitive athletes.",
      card_coaching: "Professional Coaching",
      card_skill: "Skill Development",
      card_tournament: "Tournament Preparation",
      card_age: "All Age Groups",
      card_safe: "Safe & Friendly Environment",

      local_coaching_heading: "Table Tennis Coaching in Sehore",
      local_coaching_intro:
        "Looking for structured table tennis coaching or table tennis classes in Sehore? Located at Anjani Dham Phase-1, Sherpur, Sehore, उड़ान Table Tennis Club welcomes players from across Sehore city and nearby areas for weekend coaching sessions every Saturday and Sunday from 11:00 AM to 7:00 PM.",
      programs_heading: "Table Tennis Training Programs",
      prog_beginner_title: "Table Tennis Coaching for Beginners",
      prog_beginner_desc:
        "Structured guidance covering grip, footwork, basic strokes, and rally consistency in a supportive environment. Contact us or book a free weekend trial to join an upcoming beginner session.",
      prog_kids_title: "Table Tennis Classes for Kids",
      prog_kids_desc:
        "Dedicated training focused on school players and young learners across age groups, building hand-eye coordination, discipline, and confidence in a safe and friendly environment.",
      prog_comp_title: "Tournament Preparation",
      prog_comp_desc:
        "Focused skill development and match practice for aspiring competitive athletes preparing for school, district, and higher-level competitions.",
      link_explore_programs: "Explore Training Programs →",
      link_explore_facilities: "View Club Facilities →",
      link_about_club: "Learn More About the Academy →",

      why_heading: "Why Choose उड़ान Table Tennis Club?",
      why_intro:
        "We combine structured coaching with a safe, motivating indoor training space in Sehore so players of all age groups can steadily improve their game.",

      contact_heading: "Contact Table Tennis Academy in Sehore",
      label_mobile: "Mobile:",
      label_email: "Email:",
      label_address: "Address:",
      label_timings: "Timings:",
      val_address_short:
        "Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001",
      val_timings: "Saturday & Sunday, 11:00 AM – 7:00 PM",
      trial_prompt_line1: "Start your table tennis journey today!",
      trial_prompt_line2:
        "Book a free trial session and experience our training environment.",
      trial_hours_badge: "Weekend Trial Slots: Sat & Sun, 11:00 AM – 7:00 PM",

      faq_heading: "Frequently Asked Questions",
      faq_q1: "Where can I learn table tennis in Sehore?",
      faq_a1:
        "You can learn table tennis at उड़ान Table Tennis Club, located at Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001. Weekend sessions run every Saturday and Sunday from 11:00 AM to 7:00 PM.",
      faq_q2: "Does उड़ान Table Tennis Club provide beginner training?",
      faq_a2:
        "Yes. We provide structured coaching for beginners as well as school players and aspiring competitive athletes. You can book a free trial session to get started.",
      faq_q3: "How can I enquire about table tennis coaching?",
      faq_a3:
        "You can enquire by calling or messaging +91 7879469811 on WhatsApp, emailing udaan.ttennis@gmail.com, or submitting the Book Free Trial form on this portal.",
      faq_q4: "Is table tennis training available for children?",
      faq_a4:
        "Yes, our academy welcomes all age groups, including school players and children, in a safe and friendly training environment.",
      faq_q5: "Where is उड़ान Table Tennis Club located?",
      faq_a5:
        "The club is located at Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001. You can use the Google Map in the footer or Contact page for exact directions.",
      faq_q6: "How can I contact the academy?",
      faq_a6:
        "Call or WhatsApp +91 7879469811, email udaan.ttennis@gmail.com, or visit us on Saturday or Sunday between 11:00 AM and 7:00 PM.",

      footer_club_name: "उड़ान Table Tennis Club",
      footer_address:
        "Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001",
      footer_timings: "Open: Saturday & Sunday, 11:00 AM – 7:00 PM",
      footer_copyright:
        "© 2026 उड़ान Table Tennis Club, Sehore. All rights reserved.",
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

      modal_coach_title: "Apply for Table Tennis Coach",
      modal_coach_notice:
        "Submit your playing & coaching background to join उड़ान Table Tennis Club, Sehore.",
      coach_field_name: "Coach Full Name *",
      coach_ph_name: "Enter your full name",
      coach_field_email: "Email Address *",
      coach_ph_email: "Enter your email address",
      coach_field_city: "City / Location *",
      coach_ph_city: "e.g., Sehore, Bhopal",
      coach_field_exp: "Coaching / Playing Experience *",
      opt_exp_u1: "Less than 1 Year",
      opt_exp_1_3: "1 – 3 Years",
      opt_exp_3_5: "3 – 5 Years",
      opt_exp_5p: "5+ Years",
      coach_field_level: "Highest Playing / Coaching Level *",
      opt_coach_district: "District Level",
      opt_coach_state: "State Level",
      opt_coach_national: "National / University Level",
      opt_coach_certified: "NIS / Certified Coach",
      coach_field_avail: "Preferred Availability *",
      avail_weekend: "Weekends (Sat & Sun)",
      avail_weekday: "Weekdays",
      avail_flexible: "Flexible / Both",
      coach_field_bio: "Certifications / Achievements / Bio (Optional)",
      coach_ph_bio: "Briefly mention your coaching certifications, tournaments, or training focus",
      btn_submit_coach: "Submit Coach Application",
      err_coach_name: "Please enter your full name (at least 2 characters).",
      err_coach_email: "Please enter a valid email address.",
      err_coach_city: "Please enter your city or location.",
      err_coach_exp: "Please select your experience.",
      err_coach_level: "Please select your playing or coaching level.",
      err_coach_avail: "Please select your availability.",
      coach_success_title: "Coach Application Ready!",
      coach_success_subtitle:
        "Please tap below to send your coach application directly on WhatsApp or Email.",
      coach_success_emailed_title: "Coach Application Submitted & Emailed!",
      coach_success_emailed_subtitle:
        "Your application has been emailed directly to उड़ान Table Tennis Club (udaan.ttennis@gmail.com). You can also send a quick message on WhatsApp below.",
      coach_sum_name: "Applicant:",
      coach_sum_mobile: "Mobile:",
      coach_sum_email: "Email:",
      coach_sum_city: "City:",
      coach_sum_exp: "Experience:",
      coach_sum_level: "Level:",
      coach_sum_avail: "Availability:",
      btn_send_coach_whatsapp: "Send Application on WhatsApp",

      programs_badge: "Training Overview",
      programs_page_h1: "Table Tennis Training Programs in Sehore",
      programs_desc:
        "Our coaching covers beginners, school players, and aspiring competitive athletes during weekend sessions (Saturday & Sunday, 11:00 AM – 7:00 PM). Detailed batch timings and curriculum details are shared directly upon enquiry.",
      facilities_badge: "Academy Environment",
      facilities_page_h1: "Indoor Table Tennis Facilities in Sehore",
      facilities_desc:
        "उड़ान Table Tennis Club offers modern training facilities in a safe and friendly indoor environment at Anjani Dham Phase-1, Sherpur, Sehore. Detailed equipment and hall specifications will be updated soon—book a free trial to visit in person.",
      about_page_h1: "About उड़ान Table Tennis Club, Sehore",
      contact_page_h1: "Contact उड़ान Table Tennis Club in Sehore",
      btn_back_home: "Back to Home"
    },

    hi: {
      nav_home: "होम",
      nav_programs: "प्रशिक्षण कार्यक्रम",
      nav_facilities: "सुविधाएं",
      nav_about: "हमारे बारे में",
      nav_contact: "संपर्क करें",

      hero_welcome: "आपका स्वागत है",
      hero_seo_prefix: "टेबल टेनिस अकादमी सीहोर –",
      hero_title_sub: "टेबल टेनिस क्लब",
      hero_tag_1: "प्रशिक्षण",
      hero_tag_2: "सुधार",
      hero_tag_3: "प्रतिस्पर्धा",
      hero_tag_4: "सफलता",
      hero_subtitle:
        "उभरते और प्रतिस्पर्धी खिलाड़ियों के लिए एक समर्पित टेबल टेनिस अकादमी।",
      cta_book_trial: "निःशुल्क ट्रायल बुक करें",
      cta_apply_coach: "टेबल टेनिस कोच के लिए आवेदन करें",
      coach_callout_text:
        "क्या आप कोचिंग देना चाहते हैं? सीहोर में हमारी कोचिंग टीम से जुड़ने के लिए आवेदन करें।",
      cta_whatsapp_enquiry: "व्हाट्सएप पर पूछताछ करें",
      cta_call_now: "कॉल करें +91 7879469811",

      about_heading: "उड़ान टेबल टेनिस क्लब के बारे में",
      about_desc:
        "उड़ान टेबल टेनिस क्लब सीहोर, मध्य प्रदेश में एक पेशेवर रूप से संचालित अकादमी है, जो हर स्तर के खिलाड़ियों के कौशल को निखारने के लिए प्रतिबद्ध है। हम शुरुआती, स्कूली खिलाड़ियों और उभरते प्रतिस्पर्धी एथलीटों के लिए व्यवस्थित कोचिंग, आधुनिक प्रशिक्षण सुविधाएं और सहयोगी वातावरण प्रदान करते हैं।",
      card_coaching: "पेशेवर कोचिंग",
      card_skill: "कौशल विकास",
      card_tournament: "टूर्नामेंट की तैयारी",
      card_age: "सभी आयु वर्ग",
      card_safe: "सुरक्षित एवं मित्रवत माहौल",

      local_coaching_heading: "सीहोर में टेबल टेनिस कोचिंग",
      local_coaching_intro:
        "क्या आप सीहोर में व्यवस्थित टेबल टेनिस कोचिंग या क्लास खोज रहे हैं? अंजनी धाम फेज-1, शेरपुर, सीहोर में स्थित उड़ान टेबल टेनिस क्लब में हर शनिवार और रविवार सुबह 11:00 बजे से शाम 7:00 बजे तक प्रशिक्षण सत्र आयोजित किए जाते हैं।",
      programs_heading: "टेबल टेनिस प्रशिक्षण कार्यक्रम",
      prog_beginner_title: "शुरुआती खिलाड़ियों के लिए कोचिंग",
      prog_beginner_desc:
        "ग्रिप, फुटवर्क, बेसिक स्ट्रोक्स और रैली नियंत्रण का व्यवस्थित अभ्यास। आने वाले बैच से जुड़ने के लिए निःशुल्क वीकेंड ट्रायल बुक करें।",
      prog_kids_title: "बच्चों के लिए टेबल टेनिस प्रशिक्षण",
      prog_kids_desc:
        "स्कूली छात्रों और बच्चों के लिए सुरक्षित व मित्रवत माहौल में प्रशिक्षण, जिससे फोकस, फिटनेस और आत्मविश्वास बढ़ता है।",
      prog_comp_title: "टूर्नामेंट की तैयारी",
      prog_comp_desc:
        "स्कूल, जिला और उच्च स्तरीय प्रतियोगिताओं की तैयारी करने वाले प्रतिस्पर्धी खिलाड़ियों के लिए विशेष कौशल विकास।",
      link_explore_programs: "प्रशिक्षण कार्यक्रम देखें →",
      link_explore_facilities: "क्लब सुविधाएं देखें →",
      link_about_club: "अकादमी के बारे में अधिक जानें →",

      why_heading: "उड़ान टेबल टेनिस क्लब क्यों चुनें?",
      why_intro:
        "सीहोर में सुरक्षित और उत्साहवर्धक इनडोर वातावरण के साथ व्यवस्थित कोचिंग, ताकि हर आयु वर्ग के खिलाड़ी लगातार आगे बढ़ सकें।",

      contact_heading: "सीहोर में टेबल टेनिस अकादमी से संपर्क करें",
      label_mobile: "मोबाइल:",
      label_email: "ईमेल:",
      label_address: "पता:",
      label_timings: "समय:",
      val_address_short:
        "अंजनी धाम फेज-1, शेरपुर, सीहोर, मध्य प्रदेश – 466001",
      val_timings: "शनिवार और रविवार, सुबह 11:00 से शाम 7:00 बजे तक",
      trial_prompt_line1: "आज ही अपनी टेबल टेनिस यात्रा शुरू करें!",
      trial_prompt_line2:
        "निःशुल्क ट्रायल सत्र बुक करें और हमारे प्रशिक्षण माहौल का अनुभव करें।",
      trial_hours_badge:
        "वीकेंड ट्रायल स्लॉट: शनिवार एवं रविवार, सुबह 11:00 – शाम 7:00",

      faq_heading: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
      faq_q1: "सीहोर में टेबल टेनिस कहाँ सीख सकते हैं?",
      faq_a1:
        "आप अंजनी धाम फेज-1, शेरपुर, सीहोर (मध्य प्रदेश – 466001) स्थित उड़ान टेबल टेनिस क्लब में शनिवार और रविवार सुबह 11:00 से शाम 7:00 बजे तक सीख सकते हैं।",
      faq_q2: "क्या उड़ान टेबल टेनिस क्लब शुरुआती प्रशिक्षण देता है?",
      faq_a2:
        "हाँ, यहाँ शुरुआती खिलाड़ियों, स्कूली छात्रों और प्रतिस्पर्धी खिलाड़ियों सभी के लिए व्यवस्थित कोचिंग उपलब्ध है।",
      faq_q3: "टेबल टेनिस कोचिंग के बारे में पूछताछ कैसे करें?",
      faq_a3:
        "आप +91 7879469811 पर कॉल/व्हाट्सएप करके, udaan.ttennis@gmail.com पर ईमेल भेजकर या इस वेबसाइट से निःशुल्क ट्रायल बुक करके संपर्क कर सकते हैं।",
      faq_q4: "क्या बच्चों के लिए टेबल टेनिस प्रशिक्षण उपलब्ध है?",
      faq_a4:
        "हाँ, अकादमी में सभी आयु वर्ग के बच्चों और स्कूली खिलाड़ियों के लिए सुरक्षित व मित्रवत माहौल में प्रशिक्षण उपलब्ध है।",
      faq_q5: "उड़ान टेबल टेनिस क्लब कहाँ स्थित है?",
      faq_a5:
        "क्लब का पता अंजनी धाम फेज-1, शेरपुर, सीहोर, मध्य प्रदेश – 466001 है। सटीक लोकेशन के लिए नीचे दिए गूगल मैप का उपयोग करें।",
      faq_q6: "अकादमी से संपर्क कैसे करें?",
      faq_a6:
        "संपर्क के लिए +91 7879469811 पर कॉल/व्हाट्सएप करें, udaan.ttennis@gmail.com पर ईमेल करें, या शनिवार-रविवार को 11 AM से 7 PM के बीच क्लब आएं।",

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

      modal_coach_title: "टेबल टेनिस कोच के लिए आवेदन करें",
      modal_coach_notice:
        "उड़ान टेबल टेनिस क्लब, सीहोर से जुड़ने के लिए अपना खेल और कोचिंग विवरण सबमिट करें।",
      coach_field_name: "कोच का पूरा नाम *",
      coach_ph_name: "अपना पूरा नाम लिखें",
      coach_field_email: "ईमेल पता *",
      coach_ph_email: "अपना ईमेल दर्ज करें",
      coach_field_city: "शहर / स्थान *",
      coach_ph_city: "जैसे: सीहोर, भोपाल",
      coach_field_exp: "कोचिंग / खेलने का अनुभव *",
      opt_exp_u1: "1 वर्ष से कम",
      opt_exp_1_3: "1 – 3 वर्ष",
      opt_exp_3_5: "3 – 5 वर्ष",
      opt_exp_5p: "5+ वर्ष",
      coach_field_level: "उच्चतम खेल / कोचिंग स्तर *",
      opt_coach_district: "जिला स्तर (District)",
      opt_coach_state: "राज्य स्तर (State)",
      opt_coach_national: "राष्ट्रीय / विश्वविद्यालय स्तर",
      opt_coach_certified: "NIS / प्रमाणित कोच",
      coach_field_avail: "पसंदीदा उपलब्धता *",
      avail_weekend: "वीकेंड (शनि व रवि)",
      avail_weekday: "सप्ताह के दिन",
      avail_flexible: "दोनों / लचीला",
      coach_field_bio: "प्रमाणपत्र / उपलब्धियां / परिचय (वैकल्पिक)",
      coach_ph_bio: "अपने कोचिंग सर्टिफिकेट, टूर्नामेंट या प्रशिक्षण अनुभव के बारे में लिखें",
      btn_submit_coach: "कोच आवेदन सबमिट करें",
      err_coach_name: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
      err_coach_email: "कृपया मान्य ईमेल पता दर्ज करें।",
      err_coach_city: "कृपया अपना शहर या स्थान लिखें।",
      err_coach_exp: "कृपया अपना अनुभव चुनें।",
      err_coach_level: "कृपया खेल या कोचिंग स्तर चुनें।",
      err_coach_avail: "कृपया अपनी उपलब्धता चुनें।",
      coach_success_title: "कोच आवेदन विवरण तैयार है!",
      coach_success_subtitle:
        "अपना कोच आवेदन सीधे व्हाट्सएप या ईमेल पर भेजने के लिए नीचे क्लिक करें।",
      coach_success_emailed_title: "कोच आवेदन सबमिट और ईमेल हो गया!",
      coach_success_emailed_subtitle:
        "आपका आवेदन सीधे उड़ान टेबल टेनिस क्लब (udaan.ttennis@gmail.com) पर ईमेल कर दिया गया है। आप चाहें तो नीचे व्हाट्सएप से भी संदेश भेज सकते हैं।",
      coach_sum_name: "आवेदक:",
      coach_sum_mobile: "मोबाइल:",
      coach_sum_email: "ईमेल:",
      coach_sum_city: "शहर:",
      coach_sum_exp: "अनुभव:",
      coach_sum_level: "स्तर:",
      coach_sum_avail: "उपलब्धता:",
      btn_send_coach_whatsapp: "व्हाट्सएप पर आवेदन भेजें",

      programs_badge: "प्रशिक्षण विवरण",
      programs_page_h1: "सीहोर में टेबल टेनिस प्रशिक्षण कार्यक्रम",
      programs_desc:
        "हमारी कोचिंग में शुरुआती, स्कूली खिलाड़ी और प्रतिस्पर्धी एथलीट शनिवार और रविवार (सुबह 11:00 – शाम 7:00) को प्रशिक्षण प्राप्त कर सकते हैं। विस्तृत बैच जानकारी पूछताछ पर साझा की जाती है।",
      facilities_badge: "अकादमी वातावरण",
      facilities_page_h1: "सीहोर में इनडोर टेबल टेनिस सुविधाएं",
      facilities_desc:
        "अंजनी धाम फेज-1, शेरपुर, सीहोर में उड़ान टेबल टेनिस क्लब सुरक्षित व मित्रवत इनडोर माहौल में आधुनिक प्रशिक्षण सुविधाएं प्रदान करता है।",
      about_page_h1: "उड़ान टेबल टेनिस क्लब, सीहोर के बारे में",
      contact_page_h1: "सीहोर में उड़ान टेबल टेनिस क्लब से संपर्क करें",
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
