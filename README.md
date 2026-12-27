# REETTI RIWAAJ (रीति रिवाज)
### *Shadi Aapki, Sajawat Hamari!*
*Ghar Ki Haldi Se Dulhan Ki Packing Tak.*

A luxury Indian wedding decoration, trousseau packaging, intimate home celebration setups, and bespoke designer gifting platform.

---

## 🌸 Brand Highlights & Concept

- **Philosophy:** Transforming intimate home functions—like Haldi, Mehendi, Roka, and Sagan—into grand, Instagram-worthy royal celebrations without banquet hall markups.
- **Color Palette:**
  - Primary Maroon: `#790D25`
  - Deep Burgundy: `#4B0718`
  - Antique Gold: `#B8863B`
  - Champagne Gold: `#D6B36A`
  - Ivory Background: `#FFF9F0`
  - Warm Cream: `#F7EBDD`
  - Text: `#32131C`
- **Typography:** Playfair Display, Cormorant Garamond, Poppins, and Noto Sans Devanagari.

---

## 🛠️ Architecture & Technologies

1. **Frontend:**
   - React 19 SPA with Vite
   - Tailwind CSS v4 design system
   - GSAP & ScrollTrigger for royal entrance, text reveals, floating florals, and smooth interactions
   - Lucide React iconography
   - React Router DOM for multi-page routing
   - Canvas Confetti for celebratory booking confirmations

2. **Backend & Database:**
   - **Firebase Authentication:** Email/Password, Google Sign-in popup, session management, password recovery.
   - **Firebase Firestore:** Live schema with hardened rules, collection listeners, and instant sync.
   - **Google Apps Script & Google Sheets:** Webhook sync for Contact Enquiries and Newsletter subscriptions.

---

## 👑 Quick Evaluation Accounts

For instant access and evaluation, 1-click test buttons are provided directly on `/login`:

- **Master Administrator:**
  - Email: `admin@reetiriwaaj.com`
  - Role: `admin` (Unlocks full Admin Dashboard: Services, Gallery, Reviews moderation, Enquiries, Settings, Apps Script)
- **Client Patron:**
  - Email: `client@reetiriwaaj.com`
  - Role: `user` (Personal enquiries tracking, review submission, profile editing)

---

## 📑 Google Apps Script Setup Guide

The script is located in `/google-apps-script/Code.gs`:

1. Open [Google Sheets](https://sheets.new) and create a new spreadsheet named **"Reetti Riwaaj Enquiries"**.
2. Click **Extensions** > **Apps Script**.
3. Replace the default editor code with `/google-apps-script/Code.gs`.
4. Click **Deploy** > **New deployment** > Select **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the generated Web App URL and paste it into **Admin Dashboard** > **Website Settings** > **Google Apps Script Webhook URL** (or set `VITE_GOOGLE_APPS_SCRIPT_URL` in `.env`).

---

## 🛡️ Firestore Security Rules

See `/firestore.rules` and `/firebase-blueprint.json` for role-based ABAC security:
- Default deny catch-all
- Public read access for published services, gallery, and approved customer reviews
- User-scoped access for private enquiries and reviews
- Admin-only access for services catalog, gallery uploads, review moderation, and settings.
