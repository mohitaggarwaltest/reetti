# REETTI RIWAAJ — Google Sheets Database & Apps Script Backend API

This directory contains the complete Google Apps Script backend code (`Code.gs`) that powers **Reetti Riwaaj**, replacing Firebase Authentication and Firestore with a centralized Google Sheets database and REST-like Web App API.

---

## 1. Architecture Overview

```
┌─────────────────────────────────┐
│     React 19 + Vite Frontend     │
│  (src/services/api.ts, Contexts)│
└────────────────┬────────────────┘
                 │ HTTP POST (text/plain body)
                 │ [Follows 302 Redirect]
                 ▼
┌─────────────────────────────────┐
│  Google Apps Script Web App     │
│   (google-apps-script/Code.gs)  │
│  - LockService concurrency safe │
│  - HMAC-SHA256 Salted Hashing   │
│  - Session Token validation     │
│  - Role-Based Access Control    │
└────────────────┬────────────────┘
                 │ SpreadsheetApp API
                 ▼
┌─────────────────────────────────┐
│      Google Sheets Database     │
│  - Users        - Sessions      │
│  - Services     - Gallery       │
│  - Reviews      - Enquiries     │
│  - Newsletter   - Settings      │
│  - SiteContent  - Categories    │
│  - PasswordResets               │
└─────────────────────────────────┘
```

---

## 2. Google Sheets Setup

### Step 1: Create a Google Spreadsheet
1. Open [Google Sheets](https://sheets.new) in your browser.
2. Name the spreadsheet: **`Reetti Riwaaj Database`**.

### Step 2: Open Apps Script Editor
1. In the Google Sheets menu, click **Extensions** → **Apps Script**.
2. Delete any existing code in the editor.
3. Open `google-apps-script/Code.gs` from this project, copy the entire contents, and paste it into the editor.
4. Name the Apps Script project: **`Reetti Riwaaj Backend API`**.
5. Save the file (`Ctrl + S` or click the disk icon).

### Step 3: Run One-Click Initialization
1. In the Apps Script toolbar, locate the function dropdown (default is usually `doGet` or `myFunction`).
2. Select **`initializeDatabase`** from the dropdown.
3. Click **Run**.
4. Grant the necessary Google Permissions when prompted (click *Advanced* → *Go to Reetti Riwaaj Backend API (unsafe)* → *Allow*).
5. Switch back to your Google Sheet tab. You will see that all 11 required tabs with standardized headers and crimson formatting (`#790D25`) have been automatically created:
   - `Users`
   - `Sessions`
   - `Services`
   - `Gallery`
   - `Reviews`
   - `Contact Enquiries`
   - `Newsletter`
   - `Settings`
   - `SiteContent`
   - `Categories`
   - `PasswordResets`

---

## 3. Deploying as a Web App

1. In the Apps Script editor, click the blue **Deploy** button (top right) → **New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure the deployment settings:
   - **Description**: `Reetti Riwaaj Production API v2`
   - **Execute as**: `Me (your-google-email@gmail.com)` *(Important: this allows the script to read/write to your Sheet)*
   - **Who has access**: `Anyone` *(Important: required so your website visitors can authenticate and submit enquiries)*
4. Click **Deploy**.
5. Copy the generated **Web app URL** (format: `https://script.google.com/macros/s/AKfy.../exec`).

---

## 4. Configuring the Frontend

1. In the project root, open `.env`.
2. Set the `VITE_GOOGLE_APPS_SCRIPT_URL` variable to your deployed Web App URL:
   ```env
   VITE_GOOGLE_APPS_SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
   ```
3. Restart your development server:
   ```bash
   npm run dev
   ```

---

## 5. First Administrator Account Setup

The backend code enforces strict administrator verification. Accounts receive the `admin` role through:
1. **Configured Admin Emails**: Any user registered with an email listed in `ADMIN_EMAILS` inside `Code.gs` is automatically granted the `admin` role upon registration or login:
   - `admin@reetiriwaaj.com`
   - `mohitaggarwalcontact@gmail.com`
2. **Custom Admin Email**: You can add your own email to the `ADMIN_EMAILS` array at the top of `Code.gs`:
   ```javascript
   var ADMIN_EMAILS = [
     'admin@reetiriwaaj.com',
     'mohitaggarwalcontact@gmail.com',
     'your-custom-email@example.com'
   ];
   ```
   *(If you edit `Code.gs`, click **Deploy** → **Manage deployments** → edit active deployment → choose **New version** → **Deploy**).*
3. **Database Promotion**: Alternatively, sign up via `/signup`, open the `Users` tab in your Google Sheet, and change the `role` cell from `user` to `admin`.

---

## 6. Security & Cryptography Details

1. **Password Hashing**:
   - Apps Script does not offer native bcrypt/argon2.
   - We implement 3,000 iterative rounds of `Utilities.computeHmacSha256Signature()` combined with a unique, cryptographically random salt (`Utilities.getUuid() + SHA-256 digest`).
   - Plaintext passwords are never stored.

2. **Session Security & Storage**:
   - Session tokens are generated via double UUID (`Utilities.getUuid() + '-' + Utilities.getUuid()`).
   - Only the SHA-256 hash of the token (`tokenHash`) is stored in the `Sessions` sheet.
   - Sessions automatically expire after 7 days (`SESSION_EXPIRY_DAYS = 7`).
   - On the frontend, tokens are stored in `sessionStorage` (isolated to the tab, cleared when closed) rather than `localStorage`.
   - *Architecture Note on Cookies*: Google Apps Script Web Apps respond with a 302 redirect from `script.google.com` to `script.googleusercontent.com` and do not support custom `Set-Cookie: HttpOnly` response headers on third-party origins. `sessionStorage` is the safest direct browser approach. If strict HttpOnly cookie guarantees are required, a lightweight same-origin proxy (e.g. Next.js API route or Express proxy) can be placed between the browser and Apps Script.

3. **Concurrency & Data Integrity**:
   - All write operations acquire a `LockService.getScriptLock()` for up to 30 seconds to prevent race conditions and concurrent write collisions across multiple simultaneous users.

4. **Role Enforcement**:
   - Every administrative action (`createService`, `updateService`, `deleteService`, `updateReviewStatus`, `updateEnquiryStatus`, `updateSettings`, `updateUserStatus`, `getUsers`, `getAdminDashboardStats`) executes through `requireAdmin(sessionToken, callback)`.
   - The user role is strictly evaluated from the database session and `ADMIN_EMAILS`, never trusted from client-provided state.

---

## 7. Supported API Actions

| Category | Action | Authorization | Description |
|---|---|---|---|
| System | `health` | Public | Web app status check |
| System | `initDatabase` | Public / Script | Creates missing sheets & headers |
| Auth | `register` | Public | Register new user with password salt & hash |
| Auth | `login` | Public | Authenticate user & return session token |
| Auth | `logout` | Authenticated | Revoke active session |
| Auth | `verifySession` | Authenticated | Validate token & retrieve current user |
| Auth | `getUserProfile`| Authenticated | Get profile details |
| Auth | `updateUserProfile` | Authenticated | Update user name or phone |
| Auth | `requestPasswordReset` | Public | Issue secure reset code |
| Auth | `resetPassword` | Public | Reset password with code |
| Services | `getServices` | Public | List all services |
| Services | `createService` | **Admin** | Create new celebration service |
| Services | `updateService` | **Admin** | Update existing service |
| Services | `deleteService` | **Admin** | Delete service |
| Gallery | `getGallery` | Public | List gallery images |
| Gallery | `createGalleryItem` | **Admin** | Add gallery item |
| Gallery | `updateGalleryItem` | **Admin** | Update gallery item |
| Gallery | `deleteGalleryItem` | **Admin** | Delete gallery item |
| Reviews | `getReviews` | Public / Admin | List approved (or all if admin) reviews |
| Reviews | `submitReview` | Public / User | Submit review for moderation |
| Reviews | `updateReviewStatus` | **Admin** | Approve or reject review |
| Reviews | `deleteReview` | **Admin** | Delete review |
| Enquiries | `submitEnquiry` | Public | Submit customer celebration enquiry |
| Enquiries | `getEnquiries` | **Admin** | List all received enquiries |
| Enquiries | `updateEnquiryStatus`| **Admin** | Update status (`Contacted`, `Confirmed`, etc.) |
| Enquiries | `deleteEnquiry` | **Admin** | Remove enquiry |
| Newsletter | `subscribeNewsletter` | Public | Subscribe email to newsletter |
| Newsletter | `getNewsletterSubscribers`| **Admin** | List all newsletter subscribers |
| Settings | `getSettings` | Public | Retrieve website branding, contact, and URLs |
| Settings | `updateSettings` | **Admin** | Update website settings |
| SiteContent | `getSiteContent` | Public | Retrieve dynamic homepage/sections content |
| SiteContent | `updateSiteContent` | **Admin** | Save site content customizations |
| Categories | `getCategories` | Public | Get service & gallery categories |
| Categories | `updateCategories` | **Admin** | Update categories lists |
| Users | `getUsers` | **Admin** | List registered users |
| Users | `updateUserStatus` | **Admin** | Activate / suspend accounts or change role |
| Users | `deleteUser` | **Admin** | Remove user record |
| Stats | `getAdminDashboardStats` | **Admin** | Aggregated metrics for Admin Dashboard |

