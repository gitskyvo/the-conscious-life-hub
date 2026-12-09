# The Conscious Life — Google Sheets, Email & Interakt WhatsApp Setup

Follow these steps once to connect all 3 forms (**Early Access**, **Brand Applications**, **Franchise Applications**) to Google Sheets, confirmation emails, and Interakt WhatsApp reminders.

---

## Step 1: Create Google Sheet & Open Apps Script
1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g. `TCL Website Form Submissions`).
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any default code in `Code.gs` and paste the full contents of [`google-apps-script/Code.gs`](./Code.gs).

---

## Step 2: Configure Interakt & Company WhatsApp Numbers in `Code.gs`
Update the `CONFIG` block at the top of `Code.gs`:

1. **`INTERAKT_API_KEY`**:
   - Go to **Interakt Dashboard → Settings → Developer Settings → Secret Key**.
   - Copy your Secret Key and paste it into `INTERAKT_API_KEY`.
2. **`INTERAKT_ADMIN_CONTACTS`** (2 Company Numbers):
   - Replace `9999999991` and `9999999992` with your two company team WhatsApp numbers (10 digits each, with `countryCode: "+91"`).
3. **`INTERAKT_EVENT_NAMES`**:
   - Set the exact Event name(s) you configure in your Interakt Campaign (default: `"new_form_submission"`).

### How Interakt Flow Works Automatically
Whenever someone submits any of the 3 forms, `Code.gs` automatically does:
1. **Creates / updates user** via `POST https://api.interakt.ai/v1/public/track/users/`
2. **Fires event** via `POST https://api.interakt.ai/v1/public/track/events/` with traits:
   - `form_type` (`Early Access Form`, `Brand Onboarding Form`, or `Franchise Inquiry Form`)
   - `applicant_name`
   - `applicant_phone`
   - `applicant_email`
   - `city`
   - `submitted_at`
   - `details_summary` (full summary of all filled fields)

You can map these trait variables (`form_type`, `applicant_name`, `applicant_phone`, `applicant_email`, `city`, `details_summary`) directly into your Interakt WhatsApp template!

---

## Step 3: Initialize Sheets & Authorize Permissions
1. In the Apps Script editor toolbar, select **`testInitializeAllThreeSheets`** from the function dropdown and click **Run**.
2. Approve the Google permissions prompt (**SpreadsheetApp**, **MailApp**, **UrlFetchApp**).
3. Check your Google Sheet — 3 separate formatted tabs will be created automatically:
   - `Early Access`
   - `Brand Applications`
   - `Franchise Applications`

---

## Step 4: Deploy as Web App
1. Click **Deploy → New deployment** in Apps Script.
2. Select type: **Web app**.
3. Configure:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy** and copy the **Web app URL** (looks like `https://script.google.com/macros/s/.../exec`).

---

## Step 5: Connect the Web App URL to the Website
Paste your Web App URL in **either**:
- `.env` in project root:
  ```env
  VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
  ```
- OR directly into `APPS_SCRIPT_URL` in `src/lib/formSubmission.ts`.

Rebuild (`npm run build`) and deploy!
