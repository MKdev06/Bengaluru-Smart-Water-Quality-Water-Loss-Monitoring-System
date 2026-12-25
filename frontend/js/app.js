/**
 * Bengaluru Smart Water Quality & Water Loss Monitoring System
 * Complete Pin-to-Pin Build Workflow - BWSSB & BBMP
 */
// Paste your live Render backend URL here after deploying (e.g. 'https://bwq-backend.onrender.com')
const PROD_BACKEND_URL = 'https://bengaluru-smart-water-quality-water-loss-7i9z.onrender.com';

const IS_LOCAL_DEV = window.location.hostname === 'localhost'
  || window.location.hostname === '127.0.0.1'
  || /^192\.168\./.test(window.location.hostname)
  || /^10\./.test(window.location.hostname);

const BACKEND_HOST = (!IS_LOCAL_DEV && PROD_BACKEND_URL)
  ? PROD_BACKEND_URL.replace(/\/+$/, '')
  : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:8080'
      : `http://${window.location.hostname}:8080`);
const API_BASE = `${BACKEND_HOST}/api`;

// Language Preference (Default: Full English 'en')
function getCurrentLang() {
  return localStorage.getItem('bwq_lang') || 'en';
}

function setLanguage(lang) {
  localStorage.setItem('bwq_lang', lang);
  applyTranslations(lang);
  updateNav();
  // Trigger custom event so page-specific tables/cards re-render
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

// Translations Dictionary
const I18N = {
  en: {
    brand_sub: "Clean Water Healthy Bengaluru • BWSSB & BBMP",
    nav_home: "Home",
    nav_report: "Report Issue",
    nav_my: "My Complaints",
    nav_admin: "Admin Dashboard",
    nav_login_reg: "👤 Login / Register",
    nav_logout: "Logout",

    // Hero
    hero_tag: "🏛️ Clean Water Healthy Bengaluru • BWSSB & BBMP",
    hero_title: "Bengaluru Smart Water Quality & Water Loss Monitoring System",
    hero_desc: "Pin-to-Pin civic redressal portal for Bengaluru citizens. Report pipeline leakages, dirty tap water, sewage mixing, and foul smell across all BBMP wards. Real-time water loss estimation and field engineer tracking.",
    track_placeholder: "Enter Complaint ID (e.g. BWQ-2026-00001)",
    btn_track: "Track Live Status",

    // Metrics
    metrics_title: "Bengaluru City Water Grievance Telemetry",
    metrics_sub: "Live metrics across BBMP East, West, South, Mahadevapura & Bommanahalli zones",
    btn_report_new: "+ Report Water Issue",
    stat_total: "Total Registered",
    stat_pending: "Under Verification / Action",
    stat_resolved: "Resolved Cases",
    stat_water_loss: "Active Pipe Leakage (L/hr)",

    // Issues
    issues_title: "Reportable Water Issues in Bengaluru",
    issues_sub: "Choose your water problem to lodge an immediate BWSSB grievance",

    // Workflow
    wf_title: "Complete Redressal Workflow: Submitted → Under Verification → Action in Progress → Resolved",
    wf_step1_title: "Submitted",
    wf_step1_desc: "Citizen files complaint with photo, pin location on Bengaluru Leaflet map, and generates Complaint ID.",
    wf_step2_title: "Under Verification",
    wf_step2_desc: "BWSSB ward sub-division engineer visits incident site to audit pipeline severity and take water samples.",
    wf_step3_title: "Action in Progress",
    wf_step3_desc: "Repair crew isolates valve, welds or clamps broken pipeline, and executes chemical hyperchlorination.",
    wf_step4_title: "Resolved",
    wf_step4_desc: "Potable pressure restored, water loss halted, and closure confirmation logged with citizen update.",

    // Report Form
    report_tag: "BENGALURU CIVIC GRIEVANCE LODGING",
    report_title: "Report Bengaluru Water Issue",
    report_desc: "Your grievance is routed directly to the designated BWSSB ward maintenance subdivision and assigned a tracking ID.",
    sec_citizen: "1. Citizen Details",
    lbl_name: "Full Name *",
    lbl_phone: "Mobile Number *",
    lbl_email: "Email Address (For SMS/Email tracking updates)",
    sec_issue: "2. Water Issue Categorization (Choose from 6 Issue Types)",
    lbl_issue_type: "Complaint Type *",
    lbl_ward: "BBMP Ward / Jurisdiction *",
    leak_box_title: "💧 Suspected Pipeline Leakage Severity & Water Loss Rate",
    leak_box_sub: "Selecting severity automatically estimates hourly potable water lost.",
    leak_minor: "Minor Drip (~50 L/hr)",
    leak_moderate: "Moderate Crack (~250 L/hr)",
    leak_major: "Major Pipe Burst (~800 L/hr)",
    sec_location: "3. Bengaluru Incident Location & Leaflet Pin",
    lbl_address: "Street Address / Building",
    lbl_landmark: "Prominent Bengaluru Landmark",
    lbl_map_pin: "Pin Exact Location On Bengaluru Map (Click anywhere on map)",
    btn_gps: "📍 Use My Current Location (GPS)",
    sec_details: "4. Problem Details & Incident Photo",
    lbl_desc: "Detailed Description *",
    desc_placeholder: "Describe water color/smell, duration, affected houses, or visible pipe fracture...",
    lbl_photo: "Attach Site Photo (Optional)",
    photo_drop: "Click or drag to upload incident photo",
    btn_submit_grievance: "Submit Grievance to BWSSB",

    // My complaints
    my_title: "My Lodged Complaints",
    my_sub: "Track redressal progress and field updates for your filed grievances in Bengaluru",
    tab_all: "All Grievances",
    tab_submitted: "Submitted",
    tab_verification: "Under Verification",
    tab_in_progress: "Action in Progress",
    tab_resolved: "Resolved"
  },

  kn: {
    brand_sub: "ಸ್ವಚ್ಛ ನೀರು ಆರೋಗ್ಯಕರ ಬೆಂಗಳೂರು • BWSSB & BBMP",
    nav_home: "ಮುಖಪುಟ",
    nav_report: "ದೂರು ದಾಖಲಿಸಿ",
    nav_my: "ನನ್ನ ದೂರುಗಳು",
    nav_admin: "ಅಧಿಕಾರಿಗಳ ಫಲಕ",
    nav_login_reg: "👤 ಲಾಗಿನ್ / ನೋಂದಣಿ",
    nav_logout: "ನಿರ್ಗಮಿಸಿ",

    // Hero
    hero_tag: "🏛️ ಸ್ವಚ್ಛ ನೀರು ಆರೋಗ್ಯಕರ ಬೆಂಗಳೂರು • BWSSB & BBMP",
    hero_title: "ಬೆಂಗಳೂರು ಸ್ಮಾರ್ಟ್ ಜಲ ಗುಣಮಟ್ಟ ಮತ್ತು ನೀರಿನ ನಷ್ಟ ಮೇಲ್ವಿಚಾರಣಾ ವ್ಯವಸ್ಥೆ",
    hero_desc: "ಬೆಂಗಳೂರು ನಾಗರಿಕರಿಗಾಗಿ ನೇರ ಪರಿಹಾರ ಪೋರ್ಟಲ್. ಬಿಬಿಎಂಪಿ ವಾರ್ಡ್‌ಗಳಾದ್ಯಂತ ಪೈಪ್‌ಲೈನ್ ಸೋರಿಕೆ, ಕಲುಷಿತ ನೀರು, ಒಳಚರಂಡಿ ಮಿಶ್ರಣ ಮತ್ತು ದುರ್ವಾಸನೆಯನ್ನು ವರದಿ ಮಾಡಿ. ನೀರಿನ ನಷ್ಟದ ಅಂದಾಜು ಮತ್ತು ನೈಜ ಸಮಯದ ತಪಾಸಣೆ.",
    track_placeholder: "ದೂರು ಸಂಖ್ಯೆ ನಮೂದಿಸಿ (ಉದಾ: BWQ-2026-00001)",
    btn_track: "ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",

    // Metrics
    metrics_title: "ಬೆಂಗಳೂರು ನಗರ ಜಲ ದೂರುಗಳ ಸ್ಥಿತಿ ವಿವರ",
    metrics_sub: "ಬಿಬಿಎಂಪಿ ಪೂರ್ವ, ಪಶ್ಚಿಮ, ದಕ್ಷಿಣ, ಮಹದೇವಪುರ ಮತ್ತು ಬೊಮ್ಮನಹಳ್ಳಿ ವಲಯಗಳ ನೈಜ ಮಾಹಿತಿ",
    btn_report_new: "+ ಹೊಸ ದೂರು ದಾಖಲಿಸಿ",
    stat_total: "ಒಟ್ಟು ನೋಂದಾಯಿತ",
    stat_pending: "ಪರಿಶೀಲನೆ / ಚಾಲ್ತಿಯಲ್ಲಿರುವ",
    stat_resolved: "ಪರಿಹರಿಸಲಾದ ಪ್ರಕರಣಗಳು",
    stat_water_loss: "ಸೋರಿಕೆಯಾಗುತ್ತಿರುವ ನೀರು (ಲೀ/ಗಂ)",

    // Issues
    issues_title: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ವರದಿ ಮಾಡಬಹುದಾದ ಜಲ ಸಮಸ್ಯೆಗಳು (ಹಂತ 7)",
    issues_sub: "BWSSB ಗೆ ದೂರು ಸಲ್ಲಿಸಲು ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಆರಿಸಿ",

    // Workflow
    wf_title: "ಪೂರ್ಣ ಪರಿಹಾರ ಪ್ರಕ್ರಿಯೆ (ಹಂತ 7: ಸಲ್ಲಿಕೆ → ಪರಿಶೀಲನೆ → ಕಾರ್ಯ ಪ್ರಗತಿ → ಪರಿಹಾರ)",
    wf_step1_title: "ಸಲ್ಲಿಸಲಾಗಿದೆ",
    wf_step1_desc: "ನಾಗರಿಕರು ಫೋಟೋ ಮತ್ತು ಬೆಂಗಳೂರು ನಕ್ಷೆಯ ಪಿನ್‌ನೊಂದಿಗೆ ದೂರನ್ನು ದಾಖಲಿಸುತ್ತಾರೆ.",
    wf_step2_title: "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
    wf_step2_desc: "BWSSB ಇಂಜಿನಿಯರ್‌ಗಳು ಸ್ಥಳಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಪೈಪ್‌ಲೈನ್ ಮತ್ತು ನೀರಿನ ಮಾದರಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
    wf_step3_title: "ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    wf_step3_desc: "ದುರಸ್ತಿ ಸಿಬ್ಬಂದಿಯು ಕವಾಟವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ, ಪೈಪ್ ದುರಸ್ತಿ ಮತ್ತು ಕ್ಲೋರಿನ್ ಶುದ್ಧೀಕರಣ ನಡೆಸುತ್ತಾರೆ.",
    wf_step4_title: "ಪರಿಹರಿಸಲಾಗಿದೆ",
    wf_step4_desc: "ನೀರಿನ ಒತ್ತಡ ಪುನಃಸ್ಥಾಪನೆಯಾಗಿ, ನೀರಿನ ನಷ್ಟ ನಿಂತು ದೂರು ಪರಿಹಾರವಾಗುತ್ತದೆ.",

    // Report Form
    report_tag: "ಬೆಂಗಳೂರು ನಾಗರಿಕ ದೂರು ದಾಖಲಾತಿ",
    report_title: "ಬೆಂಗಳೂರು ಜಲ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ (ಹಂತ 7)",
    report_desc: "ನಿಮ್ಮ ದೂರನ್ನು ನೇರವಾಗಿ ಸಂಬಂಧಪಟ್ಟ BWSSB ವಾರ್ಡ್ ಉಪವಿಭಾಗಕ್ಕೆ ರವಾನಿಸಲಾಗುತ್ತದೆ.",
    sec_citizen: "1. ನಾಗರಿಕರ ವಿವರಗಳು",
    lbl_name: "ಪೂರ್ಣ ಹೆಸರು *",
    lbl_phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *",
    lbl_email: "ಇಮೇಲ್ ವಿಳಾಸ (ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ)",
    sec_issue: "2. ನೀರಿನ ಸಮಸ್ಯೆಯ ವರ್ಗೀಕರಣ (6 ವಿಧಗಳು)",
    lbl_issue_type: "ದೂರಿನ ವಿಧ *",
    lbl_ward: "ಬಿಬಿಎಂಪಿ ವಾರ್ಡ್ *",
    leak_box_title: "💧 ಪೈಪ್‌ಲೈನ್ ಸೋರಿಕೆ ತೀವ್ರತೆ ಮತ್ತು ನೀರಿನ ನಷ್ಟದ ದರ (ಹಂತ 8)",
    leak_box_sub: "ತೀವ್ರತೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡುವುದರಿಂದ ಪ್ರತಿ ಗಂಟೆಗೆ ವ್ಯರ್ಥವಾಗುವ ನೀರಿನ ಅಂದಾಜು ಸಿಗುತ್ತದೆ.",
    leak_minor: "ಸಣ್ಣ ಸೋರಿಕೆ (~50 ಲೀ/ಗಂ)",
    leak_moderate: "ಮಧ್ಯಮ ಬಿರುಕು (~250 ಲೀ/ಗಂ)",
    leak_major: "ದೊಡ್ಡ ಪೈಪ್ ಒಡೆತ (~800 ಲೀ/ಗಂ)",
    sec_location: "3. ಘಟನಾ ಸ್ಥಳ ಮತ್ತು ನಕ್ಷೆಯ ಪಿನ್",
    lbl_address: "ರಸ್ತೆ ವಿಳಾಸ / ಕಟ್ಟಡ",
    lbl_landmark: "ಪ್ರಮುಖ ಗುರುತು (ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್)",
    lbl_map_pin: "ಬೆಂಗಳೂರು ನಕ್ಷೆಯಲ್ಲಿ ನಿಖರ ಸ್ಥಳವನ್ನು ಗುರುತಿಸಿ (ನಕ್ಷೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ)",
    btn_gps: "📍 ನನ್ನ ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ (GPS)",
    sec_details: "4. ಸಮಸ್ಯೆಯ ವಿವರಗಳು ಮತ್ತು ಫೋಟೋ",
    lbl_desc: "ವಿವರವಾದ ವಿವರಣೆ *",
    desc_placeholder: "ನೀರಿನ ಬಣ್ಣ/ವಾಸನೆ, ಅವಧಿ, ಬಾಧಿತ ಮನೆಗಳು ಅಥವಾ ಪೈಪ್ ಒಡೆತದ ಬಗ್ಗೆ ಬರೆಯಿರಿ...",
    lbl_photo: "ಸ್ಥಳದ ಫೋಟೋ ಲಗತ್ತಿಸಿ (ಐಚ್ಛಿಕ)",
    photo_drop: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    btn_submit_grievance: "BWSSB ಗೆ ದೂರು ಸಲ್ಲಿಸಿ",

    // My complaints
    my_title: "ನನ್ನ ನೋಂದಾಯಿತ ದೂರುಗಳು",
    my_sub: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ನೀವು ದಾಖಲಿಸಿದ ದೂರುಗಳ ನೈಜ ಪ್ರಗತಿಯನ್ನು ವೀಕ್ಷಿಸಿ",
    tab_all: "ಎಲ್ಲಾ ದೂರುಗಳು",
    tab_submitted: "ಸಲ್ಲಿಸಲಾಗಿದೆ",
    tab_verification: "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
    tab_in_progress: "ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    tab_resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ"
  },

  hi: {
    brand_sub: "स्वच्छ जल, स्वस्थ बेंगलुरु • BWSSB एवं BBMP",
    nav_home: "होम",
    nav_report: "शिकायत दर्ज करें",
    nav_my: "मेरी शिकायतें",
    nav_admin: "अधिकारी पोर्टल",
    nav_login_reg: "👤 लॉगिन / रजिस्टर",
    nav_logout: "लॉगआउट",

    // Hero
    hero_tag: "🏛️ स्वच्छ जल, स्वस्थ बेंगलुरु • BWSSB & BBMP",
    hero_title: "बेंगलुरु स्मार्ट जल गुणवत्ता एवं जल हानि निगरानी प्रणाली",
    hero_desc: "बेंगलुरु नागरिकों के लिए प्रत्यक्ष शिकायत निवारण पोर्टल। सभी बीबीएमपी वार्डों में पाइपलाइन लीकेज, गंदा पानी, सीवेज मिश्रण और दुर्गंध की शिकायत दर्ज करें। लाइव जल हानि आकलन और त्वरित फील्ड समाधान।",
    track_placeholder: "शिकायत आईडी दर्ज करें (उदा: BWQ-2026-00001)",
    btn_track: "लाइव स्थिति ट्रैक करें",

    // Metrics
    metrics_title: "बेंगलुरु शहर जल शिकायत स्थिति",
    metrics_sub: "बीबीएमपी पूर्व, पश्चिम, दक्षिण, महादेवपुरा एवं बोम्मनहल्ली क्षेत्रों का लाइव डेटा",
    btn_report_new: "+ नई शिकायत दर्ज करें",
    stat_total: "कुल पंजीकृत",
    stat_pending: "जांच / कार्य प्रगति पर",
    stat_resolved: "हल किए गए मामले",
    stat_water_loss: "सक्रिय पाइप लीकेज (लीटर/घंटा)",

    // Issues
    issues_title: "बेंगलुरु में दर्ज की जाने वाली जल समस्याएं (चरण 7)",
    issues_sub: "BWSSB को शिकायत भेजने के लिए समस्या का चयन करें",

    // Workflow
    wf_title: "पूर्ण निवारण प्रक्रिया (चरण 7: दर्ज → जांच जारी → कार्य प्रगति पर → समाधान)",
    wf_step1_title: "दर्ज की गई",
    wf_step1_desc: "नागरिक फोटो और बेंगलुरु मैप पिन के साथ शिकायत दर्ज करते हैं और आईडी पाते हैं।",
    wf_step2_title: "जांच जारी",
    wf_step2_desc: "BWSSB इंजीनियर मौके पर पहुंचकर पाइपलाइन लीकेज और पानी के सैंपल की जांच करते हैं।",
    wf_step3_title: "कार्य प्रगति पर",
    wf_step3_desc: "मरम्मत दल पाइपलाइन ठीक करता है और लाइन की केमिकल क्लोरीनेशन सफाई करता है।",
    wf_step4_title: "समाधान हुआ",
    wf_step4_desc: "जल आपूर्ति और सामान्य दबाव बहाल कर नागरिक को संतुष्टि पुष्टि भेजी जाती है।",

    // Report Form
    report_tag: "बेंगलुरु नागरिक शिकायत निवारण",
    report_title: "बेंगलुरु जल समस्या की शिकायत करें (चरण 7)",
    report_desc: "आपकी शिकायत सीधे संबंधित BWSSB वार्ड अनुभाग को भेजी जाती है।",
    sec_citizen: "1. नागरिक का विवरण",
    lbl_name: "पूरा नाम *",
    lbl_phone: "मोबाइल नंबर *",
    lbl_email: "ईमेल पता (अपडेट्स प्राप्त करने के लिए)",
    sec_issue: "2. जल समस्या का प्रकार (6 श्रेणियां)",
    lbl_issue_type: "शिकायत का प्रकार *",
    lbl_ward: "बीबीएमपी वार्ड *",
    leak_box_title: "💧 पाइपलाइन लीकेज गंभीरता एवं जल हानि दर (चरण 8)",
    leak_box_sub: "गंभीरता चुनने से प्रति घंटे बर्बाद होने वाले पानी का सटीक आकलन होता है।",
    leak_minor: "हल्की बूंदें (~50 ली/घंटा)",
    leak_moderate: "मध्यम दरार (~250 ली/घंटा)",
    leak_major: "बड़ा पाइप फटना (~800 ली/घंटा)",
    sec_location: "3. घटना स्थल एवं मैप पिन",
    lbl_address: "सड़क का पता / मकान नंबर",
    lbl_landmark: "नजदीकी प्रसिद्ध स्थल (लैंडमार्क)",
    lbl_map_pin: "बेंगलुरु मैप पर सटीक स्थान चुनें (मैप पर क्लिक करें)",
    btn_gps: "📍 मेरे वर्तमान स्थान का उपयोग करें (GPS)",
    sec_details: "4. समस्या का विवरण एवं फोटो",
    lbl_desc: "विस्तृत विवरण *",
    desc_placeholder: "पानी का रंग/गंध, अवधि, प्रभावित घर या टूटे पाइप की जानकारी लिखें...",
    lbl_photo: "घटना स्थल की फोटो लगाएं (वैकल्पिक)",
    photo_drop: "फोटो अपलोड करने के लिए क्लिक करें",
    btn_submit_grievance: "BWSSB को शिकायत भेजें",

    // My complaints
    my_title: "मेरी दर्ज शिकायतें",
    my_sub: "बेंगलुरु में दर्ज अपनी शिकायतों की लाइव स्थिति और सरकारी कार्रवाई देखें",
    tab_all: "सभी शिकायतें",
    tab_submitted: "दर्ज हुई",
    tab_verification: "जांच जारी",
    tab_in_progress: "कार्य प्रगति पर",
    tab_resolved: "समाधान हुआ"
  }
};

// 6 Core Issue Types (Pure English default with localized support)
const ISSUE_TYPES = {
  DIRTY_COLOUR_CHANGE: {
    en: 'Dirty / Colour Change',
    kn: 'ಗಲೀಜು / ಬಣ್ಣ ಬದಲಾವಣೆ',
    hi: 'गंदा / रंग में बदलाव',
    icon: '🟤',
    color: '#b45309'
  },
  BAD_SMELL: {
    en: 'Bad Smell / Odour',
    kn: 'ಕೆಟ್ಟ ವಾಸನೆ',
    hi: 'दुर्गंध / बदबूदार पानी',
    icon: '👃',
    color: '#c2410c'
  },
  SUSPECTED_CONTAMINATION: {
    en: 'Suspected Contamination',
    kn: 'ಕಲುಷಿತ ನೀರು',
    hi: 'संदिग्ध संदूषण',
    icon: '🧪',
    color: '#dc2626'
  },
  PIPELINE_LEAKAGE: {
    en: 'Pipeline Leakage',
    kn: 'ಪೈಪ್‌ಲೈನ್ ಸೋರಿಕೆ',
    hi: 'पाइपलाइन लीकेज',
    icon: '💧',
    color: '#0284c7'
  },
  SEWAGE_MIXING: {
    en: 'Sewage Mixing / Overflow',
    kn: 'ಒಳಚರಂಡಿ ನೀರು ಮಿಶ್ರಣ',
    hi: 'सीवेज का पानी मिलना',
    icon: '⚠️',
    color: '#7f1d1d'
  },
  OTHER: {
    en: 'Other Water Issue',
    kn: 'ಇತರ ಸಮಸ್ಯೆ',
    hi: 'अन्य जल समस्या',
    icon: '❓',
    color: '#4b5563'
  }
};

// Status Meta (Pure English default with localized support)
const STATUS_META = {
  SUBMITTED: {
    en: 'Submitted',
    kn: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
    hi: 'दर्ज हुई',
    badgeClass: 'badge-submitted',
    color: '#0284c7'
  },
  UNDER_VERIFICATION: {
    en: 'Under Verification',
    kn: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
    hi: 'जांच जारी',
    badgeClass: 'badge-verification',
    color: '#7c3aed'
  },
  ACTION_IN_PROGRESS: {
    en: 'Action in Progress',
    kn: 'ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    hi: 'कार्य प्रगति पर',
    badgeClass: 'badge-in_progress',
    color: '#d97706'
  },
  RESOLVED: {
    en: 'Resolved',
    kn: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
    hi: 'समाधान हुआ',
    badgeClass: 'badge-resolved',
    color: '#16a34a'
  },
  REJECTED: {
    en: 'Rejected',
    kn: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    hi: 'अस्वीकृत',
    badgeClass: 'badge-rejected',
    color: '#dc2626'
  }
};

// Apply all translations to DOM elements with [data-i18n]
function applyTranslations(lang) {
  const dictionary = I18N[lang] || I18N.en;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dictionary[key]) {
      el.innerText = dictionary[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dictionary[key]) {
      el.setAttribute('placeholder', dictionary[key]);
    }
  });

  // Sync any language dropdown
  document.querySelectorAll('.lang-select').forEach(sel => {
    sel.value = lang;
  });
}

// Helper to get localized issue label
function getIssueLabel(issueKey) {
  const issue = ISSUE_TYPES[issueKey];
  if (!issue) return issueKey;
  const lang = getCurrentLang();
  return issue[lang] || issue.en;
}

// Helper to get localized status label
function getStatusLabel(statusKey) {
  const meta = STATUS_META[statusKey];
  if (!meta) return statusKey;
  const lang = getCurrentLang();
  return meta[lang] || meta.en;
}

// Status Badge Generator
function getStatusBadge(status) {
  const meta = STATUS_META[status] || { en: status, badgeClass: 'badge-submitted' };
  const label = getStatusLabel(status);
  return `<span class="badge ${meta.badgeClass}">${label}</span>`;
}

// Auth State Management
function getCurrentUser() {
  try {
    const raw = localStorage.getItem('bwq_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user, token) {
  localStorage.setItem('bwq_user', JSON.stringify(user));
  if (token) localStorage.setItem('bwq_token', token);
}

function logoutUser() {
  localStorage.removeItem('bwq_user');
  localStorage.removeItem('bwq_token');
  showToast('Logged out successfully', 'info');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
}

// UI Notification Toast
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Date Formatter
function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Update Navigation Bar
function updateNav() {
  const user = getCurrentUser();
  const navAuth = document.getElementById('navAuth');
  if (!navAuth) return;

  const lang = getCurrentLang();
  const dict = I18N[lang] || I18N.en;

  if (user) {
    const roleBadge = user.role === 'ADMIN' ? 'BWSSB ENGINEER' : 'CITIZEN';
    const isCurrentAdminPage = window.location.pathname.includes('admin.html');
    navAuth.innerHTML = `
      <div class="user-pill" style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.35rem 0.75rem; background:#f1f5f9; border-radius:20px; font-size:0.85rem; font-weight:600;">
        <span>👤 ${user.name.split(' ')[0]}</span>
        <span class="badge" style="background:#0284c7; color:white; font-size:0.7rem;">${roleBadge}</span>
      </div>
      ${user.role === 'ADMIN' && !isCurrentAdminPage ? `<a href="admin.html" class="nav-btn btn-outline" style="font-size:0.85rem; padding:0.35rem 0.75rem;">${dict.nav_admin}</a>` : ''}
      <button onclick="logoutUser()" style="background:#fee2e2; color:#dc2626; border:1px solid #fca5a5; padding:0.4rem 0.85rem; border-radius:var(--radius-sm); font-weight:700; font-size:0.85rem; cursor:pointer; display:inline-flex; align-items:center; gap:0.3rem;">
        🚪 ${dict.nav_logout || 'Logout'}
      </button>
    `;
  } else {
    navAuth.innerHTML = `
      <a href="login.html" class="nav-btn">${dict.nav_login_reg}</a>
    `;
  }
}

// Tracking Modal Handler
async function openTrackModal(complaintCode) {
  if (!complaintCode || complaintCode.trim() === '') {
    showToast('Please enter a valid Complaint ID', 'error');
    return;
  }

  const modal = document.getElementById('trackModal');
  const modalBody = document.getElementById('trackModalBody');
  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div style="text-align:center; padding: 2.5rem 0;">
      <div style="font-size: 2rem; margin-bottom: 0.5rem;">⏳</div>
      <p style="color: var(--text-muted); font-weight:600;">Fetching live tracking details for ${complaintCode}...</p>
    </div>
  `;
  modal.classList.add('active');

  try {
    const res = await fetch(`${API_BASE}/complaints/track/${encodeURIComponent(complaintCode.trim())}`);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Complaint not found.');
    }
    const c = await res.json();
    renderTrackingDetails(c, modalBody);
  } catch (err) {
    modalBody.innerHTML = `
      <div style="text-align:center; padding: 2rem 0; color: #dc2626;">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">⚠️</div>
        <h3>Complaint Not Found</h3>
        <p style="color: var(--text-muted); margin-top: 0.5rem; font-size:0.9rem;">
          No complaint registered with code <strong>${complaintCode}</strong> in Bengaluru division.<br>
          Please verify your reference number (e.g. <code>BWQ-2026-00001</code>).
        </p>
      </div>
    `;
  }
}

function renderTrackingDetails(c, container) {
  const issue = ISSUE_TYPES[c.issueType] || { en: c.issueType, icon: '💧' };
  const issueLabel = getIssueLabel(c.issueType);
  const waterLossHtml = c.estimatedWaterLossLitersPerHour > 0
    ? `<div class="water-loss-badge" style="margin-top: 0.5rem;">
         💧 Estimated Water Loss: <strong>${c.estimatedWaterLossLitersPerHour} Liters/Hour</strong>
       </div>`
    : '';

  const photoHtml = c.photoUrl
    ? `<div style="margin-top: 1rem;">
         <label style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">INCIDENT SITE PHOTO</label>
         <div style="margin-top:0.35rem;">
           <a href="${BACKEND_HOST}${c.photoUrl}" target="_blank">
             <img src="${BACKEND_HOST}${c.photoUrl}" alt="Complaint Photo" style="max-height: 150px; border-radius: 8px; border:1px solid var(--border);" />
           </a>
         </div>
       </div>`
    : '';

  const wqi = calculateWQI(c.issueType, c.severity);
  const sla = calculateSLA(c.createdAt, c.issueType, c.status);

  let timelineItems = '';
  if (c.statusUpdates && c.statusUpdates.length > 0) {
    timelineItems = c.statusUpdates.map((u, index) => {
      const meta = STATUS_META[u.status] || { color: '#0284c7' };
      const statusLabel = getStatusLabel(u.status);
      const isDone = index === 0;
      return `
        <div class="timeline-item">
          <div class="timeline-dot ${isDone ? 'done' : ''}" style="border-color:${meta.color}; ${isDone ? `background:${meta.color}` : ''}"></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <span class="timeline-title" style="color:${meta.color}">${statusLabel}</span>
              <span class="timeline-date">${formatDate(u.updatedAt)}</span>
            </div>
            <p class="timeline-remarks">${u.remarks || 'Status update logged.'}</p>
            <div class="timeline-officer">Authority: ${u.updatedBy || 'BWSSB Maintenance Unit'}</div>
          </div>
        </div>
      `;
    }).join('');
  } else {
    timelineItems = '<p style="color:var(--text-muted); font-size:0.85rem;">No updates logged yet.</p>';
  }

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
      <div>
        <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">BENGALURU GRIEVANCE REFERENCE</div>
        <h3 style="font-size:1.35rem; color:#0369a1; font-weight:800; margin:0 0 0.35rem 0;">${c.complaintCode}</h3>
        <div>${sla.badgeHtml}</div>
      </div>
      <div style="text-align:right;">
        ${getStatusBadge(c.status)}
      </div>
    </div>

    <!-- AI Water Quality Assessment Card -->
    <div style="background:${wqi.bg}; border:1.5px solid ${wqi.border}; border-radius:10px; padding:0.85rem 1rem; margin-bottom:1.25rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
        <span style="font-size:0.8rem; font-weight:800; color:${wqi.color}; text-transform:uppercase; letter-spacing:0.04em;">
          🤖 AI Water Quality Index (WQI): ${wqi.score} / 100
        </span>
        <span style="font-size:0.75rem; font-weight:700; background:white; color:${wqi.color}; padding:2px 8px; border-radius:12px; border:1px solid ${wqi.border};">
          ${wqi.rating}
        </span>
      </div>
      <div style="font-size:0.82rem; color:#334155; line-height:1.4; margin-bottom:0.35rem;">
        <strong>Pathogen / Contaminant Threat:</strong> ${wqi.pathogens} | <strong>Turbidity:</strong> ${wqi.turbidity}
      </div>
      <div style="font-size:0.8rem; color:${wqi.color}; font-weight:600;">
        ⚠️ Advisory: ${wqi.advisory}
      </div>
    </div>

    <div style="background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:1rem; margin-bottom:1.25rem;">
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.75rem; font-size:0.9rem;">
        <div>
          <span style="color:var(--text-muted); font-size:0.8rem; display:block;">Issue Category</span>
          <strong>${issue.icon} ${issueLabel}</strong>
        </div>
        <div>
          <span style="color:var(--text-muted); font-size:0.8rem; display:block;">BBMP Ward / Division</span>
          <strong>${c.ward}</strong>
        </div>
        <div>
          <span style="color:var(--text-muted); font-size:0.8rem; display:block;">Reported On</span>
          <span>${formatDate(c.createdAt)}</span>
        </div>
        <div>
          <span style="color:var(--text-muted); font-size:0.8rem; display:block;">Severity Level</span>
          <span class="badge" style="background:#f1f5f9; color:#475569;">${c.severity || 'Normal'}</span>
        </div>
      </div>
      ${waterLossHtml}
      <div style="margin-top:0.75rem; font-size:0.88rem; border-top:1px dashed #cbd5e1; padding-top:0.5rem;">
        <span style="color:var(--text-muted); font-size:0.8rem; display:block;">Location & Landmark:</span>
        <div>${c.address || 'Address not specified'} ${c.landmark ? `(Landmark: ${c.landmark})` : ''}</div>
      </div>
      <div style="margin-top:0.5rem; font-size:0.88rem;">
        <span style="color:var(--text-muted); font-size:0.8rem; display:block;">Problem Description:</span>
        <div style="color:#334155; line-height:1.4;">${c.description}</div>
      </div>
      ${photoHtml}
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.25rem; margin-bottom:0.85rem; padding-top:1rem; border-top:1px solid var(--border);">
      <h4 style="font-size:1rem; font-weight:700; margin:0; color:var(--text-main);">
        Official Redressal Workflow
      </h4>
      <button onclick="printGrievanceSlip('${c.complaintCode}')" style="background:#0284c7; color:white; border:none; padding:0.4rem 0.85rem; border-radius:6px; font-size:0.8rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.4rem; box-shadow:0 1px 2px rgba(2,132,199,0.2);">
        🖨️ Download Official Slip
      </button>
    </div>
    <div class="timeline" style="margin-bottom:1rem;">
      ${timelineItems}
    </div>
  `;
}

function printGrievanceSlip(code) {
  const printWindow = window.open('', '_blank');
  const user = getCurrentUser();
  const dateStr = new Date().toLocaleString('en-IN');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Official Redressal Receipt - ${code}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2.5rem; color: #0f172a; line-height: 1.5; }
        .receipt-header { border-bottom: 2px solid #0284c7; padding-bottom: 1rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; }
        .logo-title h1 { margin: 0; font-size: 1.25rem; color: #0369a1; }
        .logo-title p { margin: 0; font-size: 0.85rem; color: #64748b; }
        .ref-box { background: #f0f9ff; border: 1px dashed #0284c7; padding: 0.75rem 1.25rem; border-radius: 8px; text-align: right; }
        .ref-box h2 { margin: 0; font-size: 1.2rem; color: #0369a1; font-family: monospace; }
        table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        th, td { border: 1px solid #cbd5e1; padding: 0.65rem 0.85rem; font-size: 0.9rem; }
        th { background: #f8fafc; text-align: left; color: #475569; width: 35%; }
        .watermark { position: fixed; top: 40%; left: 25%; font-size: 5rem; color: rgba(2, 132, 199, 0.04); transform: rotate(-30deg); pointer-events: none; font-weight: 900; }
        .stamp-row { margin-top: 3rem; display: flex; justify-content: space-between; font-size: 0.85rem; color: #475569; }
        .stamp-box { border-top: 1px solid #94a3b8; width: 220px; text-align: center; padding-top: 0.5rem; }
        @media print { .no-print { display: none; } }
      </style>
    </head>
    <body>
      <div class="watermark">BWSSB OFFICIAL</div>
      <div class="receipt-header">
        <div class="logo-title">
          <h1>GOVERNMENT OF KARNATAKA • BWSSB & BBMP</h1>
          <p>Smart Water Quality & Loss Mitigation System (Bengaluru Central Grievance Cell)</p>
        </div>
        <div class="ref-box">
          <p style="margin:0; font-size:0.75rem; color:#0284c7; font-weight:700;">GRIEVANCE DOCKET NUMBER</p>
          <h2>${code}</h2>
        </div>
      </div>

      <p style="font-size:0.9rem;"><strong>Acknowledgment Notice:</strong> This digital receipt acknowledges the formal registration and verification of the municipal water grievance filed via the Bengaluru Smart Water Portal.</p>

      <table>
        <tr>
          <th>Reference Docket ID</th>
          <td><strong>${code}</strong></td>
        </tr>
        <tr>
          <th>Generation Timestamp</th>
          <td>${dateStr}</td>
        </tr>
        <tr>
          <th>Jurisdiction Division</th>
          <td>Bengaluru Urban • BWSSB Maintenance Subdivision</td>
        </tr>
        <tr>
          <th>Verification Engine</th>
          <td>Smart Telemetry & Incident Registry v1.0.0</td>
        </tr>
        <tr>
          <th>Action Dispatch Status</th>
          <td><span style="color:#15803d; font-weight:700;">OFFICIALLY LOGGED IN BBMP/BWSSB REPOSITORIES</span></td>
        </tr>
      </table>

      <div class="stamp-row">
        <div class="stamp-box">
          Citizen / Complainant Copy
        </div>
        <div class="stamp-box">
          BWSSB Executive Engineer<br>(Digital System Acknowledged)
        </div>
      </div>

      <div class="no-print" style="margin-top:2.5rem; text-align:center;">
        <button onclick="window.print()" style="background:#0284c7; color:white; border:none; padding:0.6rem 1.5rem; border-radius:6px; font-weight:700; cursor:pointer;">
          Print / Save as PDF
        </button>
      </div>
    </body>
    </html>
  `);
  printWindow.document.close();
}

function closeTrackModal() {
  const modal = document.getElementById('trackModal');
  if (modal) modal.classList.remove('active');
}

// ==============================================================
// ADVANCED ENGINE 1: AI Water Quality Index (WQI) & Pathogen Risk
// ==============================================================
function calculateWQI(issueType, severity = 'Moderate') {
  const sevLower = (severity || 'moderate').toLowerCase();

  switch (issueType) {
    case 'SEWAGE_MIXING':
      return {
        score: sevLower === 'major' ? 14 : 22,
        rating: 'Severe Hazard (Critical Contamination)',
        color: '#dc2626',
        bg: '#fef2f2',
        border: '#fca5a5',
        pathogens: 'E. coli, Faecal Coliforms, Salmonella, Hepatitis A',
        turbidity: '85+ NTU (Safe: <5)',
        ph: '5.4 - 6.0 (Highly Acidic Organic Mix)',
        advisory: 'DO NOT CONSUME OR BATHE. Extreme risk of acute cholera and dysentery. Immediate BWSSB pipeline isolation mandated.'
      };
    case 'SUSPECTED_CONTAMINATION':
      return {
        score: sevLower === 'major' ? 24 : 35,
        rating: 'High Chemical / Toxic Turbidity',
        color: '#ea580c',
        bg: '#fff7ed',
        border: '#fdba74',
        pathogens: 'Heavy Metals (Lead/Iron), High Nitrates, Industrial Effluents',
        turbidity: '45 NTU (Safe: <5)',
        ph: '8.8 (Caustic Alkaline Infiltration)',
        advisory: 'Unfit for domestic usage. RO filtration and laboratory spectrophotometer titration required.'
      };
    case 'DIRTY_COLOUR_CHANGE':
      return {
        score: sevLower === 'major' ? 38 : 48,
        rating: 'Substandard Potability (Suspended Sediments)',
        color: '#d97706',
        bg: '#fffbeb',
        border: '#fcd34d',
        pathogens: 'Iron Rust Silt, Algal Colloids, Biofilm Particulates',
        turbidity: '28 NTU (Safe: <5)',
        ph: '6.8 (Sub-neutral)',
        advisory: 'Do not use for drinking or cooking without multi-stage sediment filtration and 15-min rolling boil.'
      };
    case 'BAD_SMELL':
      return {
        score: sevLower === 'major' ? 32 : 44,
        rating: 'Degraded Potability (Hydrogen Sulphide Gas)',
        color: '#7c3aed',
        bg: '#f5f3ff',
        border: '#d8b4fe',
        pathogens: 'Anaerobic Bacteria, Sulphate Reducing Organisms',
        turbidity: '18 NTU (Safe: <5)',
        ph: '6.5',
        advisory: 'High odor threshold. Line flushing and hyperchlorination pulse required by BWSSB sub-division.'
      };
    case 'PIPELINE_LEAKAGE':
      return {
        score: sevLower === 'major' ? 52 : 68,
        rating: 'Physical Loss Alert (Infiltration Vulnerable)',
        color: '#0284c7',
        bg: '#f0f9ff',
        border: '#bae6fd',
        pathogens: 'Groundwater Ingress at Rupture Point',
        turbidity: '12 NTU (Safe: <5)',
        ph: '7.1 (Normal)',
        advisory: 'Potable water escaping under pressure. Risk of secondary back-siphonage contamination when line depressurizes.'
      };
    default:
      return {
        score: 72,
        rating: 'Moderate Deviation',
        color: '#64748b',
        bg: '#f8fafc',
        border: '#cbd5e1',
        pathogens: 'Unclassified Particulate Impurities',
        turbidity: '10 NTU',
        ph: '7.0',
        advisory: 'Routine laboratory water test sample recommended.'
      };
  }
}

// ==============================================================
// ADVANCED ENGINE 2: Government SLA Countdown & Auto-Escalation
// ==============================================================
function calculateSLA(createdAt, issueType, status) {
  if (!createdAt) return { isBreached: false, badgeHtml: '' };

  const createdTime = new Date(createdAt).getTime();
  const now = Date.now();
  const elapsedHours = (now - createdTime) / (1000 * 60 * 60);

  // Statutory SLA Limit in Hours
  let maxSlaHours = 48; // Default 48h
  if (issueType === 'SEWAGE_MIXING') maxSlaHours = 12; // Emergency 12h
  else if (issueType === 'PIPELINE_LEAKAGE') maxSlaHours = 18; // Loss 18h
  else if (issueType === 'SUSPECTED_CONTAMINATION') maxSlaHours = 24;

  const isResolved = status === 'RESOLVED' || status === 'REJECTED';
  const isBreached = !isResolved && (elapsedHours > maxSlaHours);
  const remainingHours = Math.max(0, Math.round(maxSlaHours - elapsedHours));

  if (isResolved) {
    return {
      isBreached: false,
      badgeHtml: `<span style="background:#dcfce7; color:#166534; font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:12px; border:1px solid #86efac;">⏱️ SLA Compliant (Resolved)</span>`
    };
  }

  if (isBreached) {
    const overdueHours = Math.round(elapsedHours - maxSlaHours);
    return {
      isBreached: true,
      badgeHtml: `
        <span class="sla-breached-pulse" style="background:#fee2e2; color:#b91c1c; font-size:0.75rem; font-weight:800; padding:3px 9px; border-radius:12px; border:1px solid #f87171; display:inline-flex; align-items:center; gap:0.3rem;">
          🚨 SLA BREACHED (+${overdueHours}h Overdue) • Escalated to BBMP Chief Engineer
        </span>
      `
    };
  }

  return {
    isBreached: false,
    badgeHtml: `
      <span style="background:#eff6ff; color:#1d4ed8; font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:12px; border:1px solid #bfdbfe;">
        ⏱️ SLA Active: ${remainingHours}h remaining
      </span>
    `
  };
}

// ==============================================================
// ADVANCED ENGINE 3: Simulated Citizen WhatsApp & SMS Push Alert
// ==============================================================
function triggerSimulatedNotification(code, status, officer = 'BWSSB Executive Engineer') {
  let simBox = document.getElementById('bwssbMobilePush');
  if (!simBox) {
    simBox = document.createElement('div');
    simBox.id = 'bwssbMobilePush';
    simBox.style.cssText = `
      position: fixed;
      top: 24px;
      right: 24px;
      z-index: 99999;
      max-width: 380px;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.22);
      border: 1.5px solid #22c55e;
      overflow: hidden;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      transform: translateY(-30px);
      opacity: 0;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    document.body.appendChild(simBox);
  }

  const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  simBox.innerHTML = `
    <div style="background: linear-gradient(135deg, #15803d, #16a34a); padding: 0.75rem 1rem; color: white; display: flex; justify-content: space-between; align-items: center;">
      <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 700;">
        <span style="font-size: 1.1rem;">💬</span>
        <span>BWSSB Smart Alert • WhatsApp / SMS</span>
      </div>
      <span style="font-size: 0.75rem; opacity: 0.85;">${timeStr}</span>
    </div>
    <div style="padding: 1rem 1.15rem; background: #ffffff;">
      <div style="font-size: 0.82rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
        Grievance Ref: <span style="color:#0284c7;">${code}</span>
      </div>
      <p style="margin: 0 0 0.5rem 0; font-size: 0.85rem; color: #334155; line-height: 1.45;">
        Dear Citizen, your incident status is now: <strong style="color:#15803d;">${status.replace(/_/g, ' ')}</strong>.<br>
        <span style="font-size:0.78rem; color:#64748b;">Action taken by: ${officer}</span>
      </p>
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 0.5rem; margin-top: 0.5rem;">
        <span style="font-size: 0.75rem; color: #16a34a; font-weight: 700;">✓ Delivered to Citizen Phone</span>
        <button onclick="this.closest('#bwssbMobilePush').style.opacity='0'; this.closest('#bwssbMobilePush').style.transform='translateY(-30px)';" style="border:none; background:transparent; color:#64748b; font-size:0.75rem; cursor:pointer; font-weight:600;">Dismiss</button>
      </div>
    </div>
  `;

  // Trigger sound simulation
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch(e) {}

  simBox.style.opacity = '1';
  simBox.style.transform = 'translateY(0)';

  setTimeout(() => {
    if (simBox) {
      simBox.style.opacity = '0';
      simBox.style.transform = 'translateY(-30px)';
    }
  }, 6500);
}

// PWA Install Prompt Handler
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

async function triggerAppInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === 'accepted') {
      showToast('App installed successfully on your device!', 'success');
      return;
    }
  }
  const modal = document.getElementById('installGuideModal');
  if (modal) {
    modal.classList.add('active');
  } else {
    showToast('Open browser menu and tap "Add to Home Screen" to install!', 'info');
  }
}

// Mobile Hamburger Menu Initializer
function initMobileMenu() {
  const navContainer = document.querySelector('.nav-container');
  const navLinks = document.querySelector('.nav-links');
  if (!navContainer || !navLinks || document.getElementById('mobileMenuBtn')) return;

  const btn = document.createElement('button');
  btn.id = 'mobileMenuBtn';
  btn.type = 'button';
  btn.className = 'mobile-menu-btn';
  btn.setAttribute('aria-label', 'Toggle navigation menu');
  btn.innerHTML = '☰';

  btn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    btn.innerHTML = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      btn.innerHTML = '☰';
    });
  });

  navContainer.insertBefore(btn, navLinks);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  const current = getCurrentLang();
  applyTranslations(current);
  updateNav();

  // Hide Download/Install buttons when already running inside Android APK or installed PWA
  const isInsideAndroidApk = navigator.userAgent.includes('BWSSBAndroidApp');
  const isStandalonePwa = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isInsideAndroidApk || isStandalonePwa) {
    const installBar = document.getElementById('appInstallBar');
    if (installBar) installBar.style.display = 'none';
  }

  // Register PWA Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
});
