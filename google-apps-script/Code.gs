/**
 * The Conscious Life — Unified Forms Backend (Google Apps Script)
 * ---------------------------------------------------------------
 * Handles all 3 forms:
 *   1. "early_access" -> Sheet: "Early Access"
 *   2. "brand"        -> Sheet: "Brand Applications"
 *   3. "franchise"    -> Sheet: "Franchise Applications"
 *
 * Actions performed on each submission:
 *   1. Saves row into the respective Google Sheet tab (creates tab + headers automatically).
 *   2. Sends a branded confirmation email to the person who submitted the form.
 *   3. Calls Interakt API for 2 company team members:
 *        Step A: Track / Create User  (POST /v1/public/track/users/)
 *        Step B: Track / Fire Event   (POST /v1/public/track/events/)
 */

var CONFIG = {
  // Leave blank if this script is bound directly inside your Google Sheet
  // (Extensions -> Apps Script). Otherwise paste the Spreadsheet ID from the URL.
  SPREADSHEET_ID: "",

  // Toggle WhatsApp (Interakt) notifications on/off without removing code
  ENABLE_WHATSAPP_NOTIFICATIONS: false,

  // Toggle confirmation email to form submitter on/off without removing code
  ENABLE_EMAIL_NOTIFICATIONS: false,

  // Interakt Secret Key (Interakt Dashboard -> Settings -> Developer Settings -> Secret Key)
  INTERAKT_API_KEY: "PASTE_YOUR_INTERAKT_SECRET_KEY_HERE",

  // Company team members who should receive the WhatsApp alert on every form submission
  INTERAKT_ADMIN_CONTACTS: [
    {
      name: "TCL Team Member 1",
      countryCode: "+91",
      phoneNumber: "9999999991", // <-- Replace with 10-digit WhatsApp number #1
    },
    {
      name: "TCL Team Member 2",
      countryCode: "+91",
      phoneNumber: "9999999992", // <-- Replace with 10-digit WhatsApp number #2
    },
  ],

  // Interakt Event Names (must match the Event Trigger name configured in your Interakt Campaign)
  // You can use the same event name for all 3 or 3 separate event names.
  INTERAKT_EVENT_NAMES: {
    early_access: "new_form_submission",
    brand: "new_form_submission",
    franchise: "new_form_submission",
  },

  // Email settings
  SENDER_NAME: "The Conscious Life",
  REPLY_TO_EMAIL: "info@theconsciouslife.in",
  TIMEZONE: "Asia/Kolkata",
};

var SHEET_SCHEMAS = {
  early_access: {
    sheetName: "Early Access",
    formLabel: "Early Access Form",
    headers: [
      "Timestamp",
      "Full Name",
      "WhatsApp Number",
      "Email Address",
      "Your City",
      "Most Excited About",
    ],
  },
  brand: {
    sheetName: "Brand Applications",
    formLabel: "Brand Onboarding Form",
    headers: [
      "Timestamp",
      "Brand Name",
      "Your Name & Designation",
      "Phone Number (WhatsApp)",
      "Email Address",
      "Website / Instagram Link",
      "Product Category",
      "Other Category",
      "How Did You Hear About Us?",
      "Anything Else",
    ],
  },
  franchise: {
    sheetName: "Franchise Applications",
    formLabel: "Franchise Inquiry Form",
    headers: [
      "Timestamp",
      "Full Name",
      "Phone Number",
      "Email Address",
      "City / Territory",
      "Investment Budget",
      "How Did You Hear About Us?",
      "Anything Else",
    ],
  },
};

/**
 * Health check endpoint (open Web App URL in browser to verify deployment)
 */
function doGet() {
  return jsonResponse({
    status: "ok",
    message: "The Conscious Life Forms API is running.",
    sheets: Object.keys(SHEET_SCHEMAS).map(function (k) {
      return SHEET_SCHEMAS[k].sheetName;
    }),
  });
}

/**
 * Main POST handler for all 3 website forms
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: "error", message: "Empty request body." });
    }

    var data = JSON.parse(e.postData.contents);
    var formType = data.formType;

    if (!SHEET_SCHEMAS[formType]) {
      return jsonResponse({
        status: "error",
        message: "Unknown formType: " + formType,
      });
    }

    var timestamp = Utilities.formatDate(
      new Date(),
      CONFIG.TIMEZONE,
      "dd-MMM-yyyy hh:mm:ss a",
    );

    // 1. Append to appropriate Google Sheet tab
    var sheetResult = appendSubmissionToSheet(formType, data, timestamp);

    // 2. Send confirmation email to the submitter
    var emailSent = sendSubmitterEmail(formType, data);

    // 3. Send WhatsApp notifications to the 2 company team members via Interakt
    var whatsappResults = notifyCompanyViaInterakt(formType, data, timestamp);

    return jsonResponse({
      status: "success",
      message: "Submission recorded successfully.",
      sheetName: sheetResult.sheetName,
      emailSent: emailSent,
      whatsappResults: whatsappResults,
    });
  } catch (err) {
    return jsonResponse({
      status: "error",
      message: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Opens spreadsheet and writes a row to the form-specific tab
 */
function appendSubmissionToSheet(formType, data, timestamp) {
  var ss = CONFIG.SPREADSHEET_ID
    ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error(
      "Spreadsheet not found. Bind script to a Google Sheet or set CONFIG.SPREADSHEET_ID.",
    );
  }

  var schema = SHEET_SCHEMAS[formType];
  var sheet = ss.getSheetByName(schema.sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(schema.sheetName);
    sheet.appendRow(schema.headers);
    var headerRange = sheet.getRange(1, 1, 1, schema.headers.length);
    headerRange.setBackground("#1E6B3A");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  var row = buildSheetRow(formType, data, timestamp);
  sheet.appendRow(row);

  return { sheetName: schema.sheetName };
}

function buildSheetRow(formType, data, timestamp) {
  if (formType === "early_access") {
    var interestsText = Array.isArray(data.interests)
      ? data.interests.join(", ")
      : data.interests || "";
    return [
      timestamp,
      data.fullName || "",
      data.whatsappNumber || "",
      data.email || "",
      data.city || "",
      interestsText,
    ];
  }

  if (formType === "brand") {
    return [
      timestamp,
      data.brandName || "",
      data.contactNameAndDesignation || "",
      data.phoneNumber || "",
      data.email || "",
      data.websiteOrInstagram || "",
      data.productCategory || "",
      data.otherCategory || "",
      data.hearAboutUs || "",
      data.additionalNotes || "",
    ];
  }

  // franchise
  return [
    timestamp,
    data.fullName || "",
    data.phoneNumber || "",
    data.email || "",
    data.cityTerritory || "",
    data.investmentBudget || "",
    data.hearAboutUs || "",
    data.additionalNotes || "",
  ];
}

/**
 * Sends a clean HTML confirmation email to the applicant
 */
function sendSubmitterEmail(formType, data) {
  if (!CONFIG.ENABLE_EMAIL_NOTIFICATIONS) {
    return false;
  }

  var toEmail = (data.email || "").trim();
  if (!toEmail || toEmail.indexOf("@") === -1) {
    return false;
  }

  var subject = "";
  var heading = "";
  var bodyIntro = "";
  var detailsRows = [];

  if (formType === "early_access") {
    subject = "Welcome to Early Access — The Conscious Life";
    heading = "You're on the Early Access List!";
    bodyIntro =
      "Hi " +
      escapeHtml(data.fullName || "there") +
      ",<br><br>Thank you for registering for early access to <strong>The Conscious Life</strong>. You'll be among the first to receive launch invitations, exclusive previews, and community updates.";
    detailsRows = [
      ["Full Name", data.fullName],
      ["WhatsApp Number", data.whatsappNumber],
      ["City", data.city],
      [
        "Interests",
        Array.isArray(data.interests) && data.interests.length
          ? data.interests.join(", ")
          : "All verticals",
      ],
    ];
  } else if (formType === "brand") {
    var categoryDisplay =
      data.productCategory === "Other (please specify)" && data.otherCategory
        ? "Other (" + data.otherCategory + ")"
        : data.productCategory;
    subject = "Brand Application Received — The Conscious Life";
    heading = "Thank You for Applying with " + escapeHtml(data.brandName || "Your Brand");
    bodyIntro =
      "Hi " +
      escapeHtml(data.contactNameAndDesignation || "Founder") +
      ",<br><br>We have received your brand onboarding application for <strong>The Conscious Life</strong>. Our curation council reviews every clean-label submission carefully and will reach out to you shortly.";
    detailsRows = [
      ["Brand Name", data.brandName],
      ["Contact Person", data.contactNameAndDesignation],
      ["Phone (WhatsApp)", data.phoneNumber],
      ["Website / Instagram", data.websiteOrInstagram || "—"],
      ["Product Category", categoryDisplay],
    ];
  } else {
    subject = "Franchise Inquiry Received — The Conscious Life";
    heading = "Your Franchise Inquiry is With Our Team";
    bodyIntro =
      "Hi " +
      escapeHtml(data.fullName || "there") +
      ",<br><br>Thank you for your interest in owning a <strong>The Conscious Life</strong> experiential store. Our franchise team will review your details and get back to you within <strong>3–5 working days</strong>.";
    detailsRows = [
      ["Full Name", data.fullName],
      ["Phone Number", data.phoneNumber],
      ["City / Territory", data.cityTerritory],
      ["Investment Budget", data.investmentBudget],
    ];
  }

  var tableHtml = detailsRows
    .map(function (pair) {
      return (
        '<tr>' +
        '<td style="padding:8px 12px;border-bottom:1px solid #e5ebe0;color:#4a5a46;font-size:13px;width:40%;"><strong>' +
        escapeHtml(pair[0]) +
        "</strong></td>" +
        '<td style="padding:8px 12px;border-bottom:1px solid #e5ebe0;color:#101b0d;font-size:13px;">' +
        escapeHtml(pair[1] || "—") +
        "</td>" +
        "</tr>"
      );
    })
    .join("");

  var htmlBody =
    '<div style="font-family:Arial,sans-serif;background-color:#FAFBF8;padding:24px;">' +
    '<div style="max-width:580px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dce6d5;">' +
    '<div style="background:#1E6B3A;padding:24px;text-align:center;">' +
    '<h1 style="color:#ffffff;margin:0;font-size:22px;">The Conscious Life</h1>' +
    '<p style="color:#73e341;margin:6px 0 0;font-size:12px;letter-spacing:1px;text-transform:uppercase;">People · Products · A Better Tomorrow</p>' +
    "</div>" +
    '<div style="padding:28px;">' +
    '<h2 style="color:#101b0d;margin-top:0;font-size:20px;">' +
    heading +
    "</h2>" +
    '<p style="color:#374151;font-size:14px;line-height:1.6;">' +
    bodyIntro +
    "</p>" +
    '<table style="width:100%;border-collapse:collapse;margin:20px 0;background:#FAFBF8;border-radius:8px;">' +
    tableHtml +
    "</table>" +
    '<p style="color:#4b5563;font-size:13px;line-height:1.6;margin-bottom:0;">For any urgent questions, reach us at <a href="mailto:info@theconsciouslife.in" style="color:#1E6B3A;">info@theconsciouslife.in</a> or call <strong>+91-9575942900</strong>.</p>' +
    "</div>" +
    "</div>" +
    "</div>";

  MailApp.sendEmail({
    to: toEmail,
    subject: subject,
    htmlBody: htmlBody,
    name: CONFIG.SENDER_NAME,
    replyTo: CONFIG.REPLY_TO_EMAIL,
  });

  return true;
}

/**
 * Notifies both company team numbers via Interakt:
 *   1) POST /v1/public/track/users/  (Create / update user)
 *   2) POST /v1/public/track/events/ (Trigger WhatsApp campaign event)
 */
function notifyCompanyViaInterakt(formType, data, timestamp) {
  if (!CONFIG.ENABLE_WHATSAPP_NOTIFICATIONS) {
    return [{ skipped: true, reason: "WhatsApp notifications are currently disabled." }];
  }

  if (
    !CONFIG.INTERAKT_API_KEY ||
    CONFIG.INTERAKT_API_KEY === "PASTE_YOUR_INTERAKT_SECRET_KEY_HERE"
  ) {
    return [{ skipped: true, reason: "INTERAKT_API_KEY not configured yet." }];
  }

  var schema = SHEET_SCHEMAS[formType];
  var eventName = CONFIG.INTERAKT_EVENT_NAMES[formType] || "new_form_submission";
  var leadSummary = buildLeadSummary(formType, data, timestamp);
  var applicantPhone = data.whatsappNumber || data.phoneNumber || "";
  var applicantName =
    data.fullName || data.brandName || data.contactNameAndDesignation || "Lead";
  var applicantCity = data.city || data.cityTerritory || "—";

  var results = [];

  CONFIG.INTERAKT_ADMIN_CONTACTS.forEach(function (admin) {
    var cleanPhone = normalizePhone(admin.phoneNumber);
    if (!cleanPhone) return;

    // Step 1: Create / Update Admin User in Interakt
    var userPayload = {
      phoneNumber: cleanPhone,
      countryCode: admin.countryCode || "+91",
      traits: {
        name: admin.name || "TCL Team",
        role: "Company Team",
      },
    };
    var userRes = postInterakt(
      "https://api.interakt.ai/v1/public/track/users/",
      userPayload,
    );

    // Step 2: Track Event to trigger WhatsApp reminder template to this admin
    var eventPayload = {
      phoneNumber: cleanPhone,
      countryCode: admin.countryCode || "+91",
      event: eventName,
      traits: {
        form_type: schema.formLabel,
        applicant_name: applicantName,
        applicant_phone: applicantPhone,
        applicant_email: data.email || "—",
        city: applicantCity,
        submitted_at: timestamp,
        details_summary: leadSummary,
      },
    };
    var eventRes = postInterakt(
      "https://api.interakt.ai/v1/public/track/events/",
      eventPayload,
    );

    results.push({
      adminPhone: cleanPhone,
      userTrackStatus: userRes.code,
      eventTrackStatus: eventRes.code,
    });
  });

  return results;
}

function postInterakt(url, payload) {
  var response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: {
      Authorization: "Basic " + CONFIG.INTERAKT_API_KEY,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });

  return {
    code: response.getResponseCode(),
    body: response.getContentText(),
  };
}

function buildLeadSummary(formType, data, timestamp) {
  if (formType === "early_access") {
    var interests = Array.isArray(data.interests)
      ? data.interests.join(", ")
      : data.interests || "None selected";
    return (
      "Form: Early Access | Name: " +
      (data.fullName || "") +
      " | WhatsApp: " +
      (data.whatsappNumber || "") +
      " | Email: " +
      (data.email || "") +
      " | City: " +
      (data.city || "") +
      " | Excited About: " +
      interests +
      " | Time: " +
      timestamp
    );
  }

  if (formType === "brand") {
    var cat =
      data.productCategory === "Other (please specify)" && data.otherCategory
        ? "Other (" + data.otherCategory + ")"
        : data.productCategory || "";
    return (
      "Form: Brand Onboarding | Brand: " +
      (data.brandName || "") +
      " | Contact: " +
      (data.contactNameAndDesignation || "") +
      " | Phone: " +
      (data.phoneNumber || "") +
      " | Email: " +
      (data.email || "") +
      " | Link: " +
      (data.websiteOrInstagram || "—") +
      " | Category: " +
      cat +
      " | Source: " +
      (data.hearAboutUs || "—") +
      " | Notes: " +
      (data.additionalNotes || "—")
    );
  }

  return (
    "Form: Franchise Inquiry | Name: " +
    (data.fullName || "") +
    " | Phone: " +
    (data.phoneNumber || "") +
    " | Email: " +
    (data.email || "") +
    " | City/Territory: " +
    (data.cityTerritory || "") +
    " | Budget: " +
    (data.investmentBudget || "") +
    " | Source: " +
    (data.hearAboutUs || "—") +
    " | Notes: " +
    (data.additionalNotes || "—")
  );
}

function normalizePhone(phone) {
  var digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.indexOf("91") === 0) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.indexOf("0") === 0) {
    return digits.slice(1);
  }
  return digits;
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Optional: Run this function directly from the Apps Script editor
 * to create all 3 sheet tabs and verify your Spreadsheet + Email permissions.
 */
function testInitializeAllThreeSheets() {
  var now = Utilities.formatDate(
    new Date(),
    CONFIG.TIMEZONE,
    "dd-MMM-yyyy hh:mm:ss a",
  );
  appendSubmissionToSheet(
    "early_access",
    {
      fullName: "Test Early Access User",
      whatsappNumber: "9876543210",
      email: Session.getActiveUser().getEmail() || "info@theconsciouslife.in",
      city: "Nagpur",
      interests: ["Food & Beverages", "Wellness & Supplements"],
    },
    now,
  );
  appendSubmissionToSheet(
    "brand",
    {
      brandName: "Test Brand",
      contactNameAndDesignation: "Test Founder",
      phoneNumber: "9876543210",
      email: Session.getActiveUser().getEmail() || "info@theconsciouslife.in",
      websiteOrInstagram: "https://theconsciouslife.in",
      productCategory: "Food & Beverages",
      hearAboutUs: "Website",
      additionalNotes: "Test note",
    },
    now,
  );
  appendSubmissionToSheet(
    "franchise",
    {
      fullName: "Test Franchise Applicant",
      phoneNumber: "9876543210",
      email: Session.getActiveUser().getEmail() || "info@theconsciouslife.in",
      cityTerritory: "Nagpur",
      investmentBudget: "₹40–55 L",
      hearAboutUs: "Website",
      additionalNotes: "Test note",
    },
    now,
  );
}
