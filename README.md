# ABRAR — Portfolio & Discovery Call Booking System

A modern blue-and-white glassmorphic portfolio website for **Abrar** (Web Design, AI Automation, and Lead Generation), centered around a live Firebase-backed discovery call booking system and an authenticated `/admin` control panel.

---

## Project Structure

- `src/styles/tokens.css` & `src/index.css` — Centralized 60/30/10 design tokens, typography (`Roboto`, `Poppins`, `Caveat`), spacing scale (`8–96px`), glassmorphism surfaces, and reduced-motion animations.
- `src/data/siteConfig.ts` & `src/data/portfolioData.ts` — Easy-to-edit configuration for hero copy, bio, services, and the `PROJECTS_DATA` array.
- `src/components/layout/` — Sticky glass `Navbar` (with scroll-spy and accessible `Services` dropdown) and `Footer` (with discreet `/admin` link).
- `src/components/sections/` — `HeroSection`, `AboutSection`, `ServicesSection`, `WorkSection`, `ContactFormCard`, `BookingCalendarCard`, and `ContactBookingSection`.
- `src/components/admin/` — Dedicated `/admin` panel (`AdminLogin`, `AdminPanel`, `AdminDashboardTab`, `AdminMessagesTab`, `AdminBookingsTab`, `AdminAvailabilityTab`, `AdminSettingsTab`).
- `src/utils/timezoneSlots.ts` — Converts `Asia/Dhaka` owner availability to each visitor's local IANA time zone and generates `.ics` calendar invites.
- `src/config/firebase.ts` — Firebase initialization, `ADMIN_EMAIL` constant, connection check, and structured Firestore error handler.
- `firestore.rules` & `firebase-blueprint.json` — Production Firestore security rules and data schema blueprint.

---

## Customizing Assets

- **Profile Photo**: Located at `/public/assets/aistudio/Cool_Purple-Blue_Studio_Portrait_af9a85fe.png` (referenced in `src/data/siteConfig.ts`).
- **Project Screenshots**: Swap any project's `imageSrc` in `src/data/portfolioData.ts` (for example, place files in `/public/assets/projects/` and point `imageSrc` to `/assets/projects/lumiere.png`).
- **CV PDF**: Replace `/public/assets/Abrar-CV.pdf` with your final resume PDF.

---

## Firebase Setup Steps

1. **Create / Open a Firebase Project**
   - In the [Firebase Console](https://console.firebase.google.com/), create or select your project.
2. **Enable Firestore & Authentication**
   - Go to **Build → Firestore Database** and create your Firestore database.
   - Go to **Build → Authentication → Sign-in method** and enable **Google** sign-in.
3. **Configure App Credentials**
   - Register a Web App in **Project Settings** and paste your config values into `firebase-applet-config.json` in the project root:
     ```json
     {
       "projectId": "YOUR_PROJECT_ID",
       "appId": "YOUR_APP_ID",
       "apiKey": "YOUR_API_KEY",
       "authDomain": "YOUR_PROJECT_ID.firebaseapp.com",
       "firestoreDatabaseId": "(default)",
       "storageBucket": "YOUR_PROJECT_ID.firebasestorage.app",
       "messagingSenderId": "YOUR_SENDER_ID"
     }
     ```
4. **Set `ADMIN_EMAIL`**
   - Verify `ADMIN_EMAIL` in `src/config/firebase.ts` matches your Google account email (`abrarplus26@gmail.com`).
   - Verify the matching email inside `isAdmin()` in `firestore.rules`.
5. **Publish Firestore Security Rules**
   - In **Firestore Database → Rules** (or via Firebase CLI `firebase deploy --only firestore:rules`), publish the complete `firestore.rules` below.

---

## Full Firestore Security Rules (`firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Global Safety Net (Default Deny)
    match /{document=**} {
      allow read, write: if false;
    }

    // =========================================================================
    // GLOBAL HELPERS & ADMIN IDENTITY
    // =========================================================================
    function incoming() {
      return request.resource.data;
    }

    function existing() {
      return resource.data;
    }

    function isSignedIn() {
      return request.auth != null;
    }

    // Bootstrapped Admin: verified Google account matching ADMIN_EMAIL
    function isAdmin() {
      return isSignedIn()
        && request.auth.token.email_verified == true
        && request.auth.token.email == 'abrarplus26@gmail.com';
    }

    function isValidId(id) {
      return id is string
        && id.size() >= 1
        && id.size() <= 128
        && id.matches('^[a-zA-Z0-9_\\-]+$');
    }

    function isValidEmail(email) {
      return email is string
        && email.size() >= 5
        && email.size() <= 160
        && email.matches('^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$');
    }

    function isValidSlotId(slotId) {
      return slotId is string
        && slotId.size() >= 17
        && slotId.size() <= 20
        && slotId.matches('^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}-[0-9]{2}Z$');
    }

    // =========================================================================
    // VALIDATION BLUEPRINTS
    // =========================================================================
    function isValidMessage(data) {
      return data.keys().hasAll(['name', 'email', 'phone', 'service', 'message', 'status', 'createdAt'])
        && data.keys().hasOnly(['name', 'email', 'phone', 'service', 'message', 'status', 'createdAt'])
        && data.name is string && data.name.size() >= 1 && data.name.size() <= 120
        && isValidEmail(data.email)
        && data.phone is string && data.phone.size() <= 40
        && (data['service'] == 'Web Design' || data['service'] == 'AI Automation' || data['service'] == 'Lead Generation' || data['service'] == 'Other')
        && data.message is string && data.message.size() >= 5 && data.message.size() <= 2000
        && (data.status == 'New' || data.status == 'Read' || data.status == 'Replied')
        && data.createdAt is timestamp;
    }

    function isValidBooking(data) {
      return data.keys().hasAll(['name', 'email', 'note', 'startUtc', 'slotId', 'visitorTimeZone', 'status', 'meetingLink', 'createdAt'])
        && data.keys().hasOnly(['name', 'email', 'note', 'startUtc', 'slotId', 'visitorTimeZone', 'status', 'meetingLink', 'createdAt'])
        && data.name is string && data.name.size() >= 1 && data.name.size() <= 120
        && isValidEmail(data.email)
        && data.note is string && data.note.size() <= 1000
        && data.startUtc is timestamp
        && isValidSlotId(data.slotId)
        && data.visitorTimeZone is string && data.visitorTimeZone.size() >= 1 && data.visitorTimeZone.size() <= 80
        && (data.status == 'Pending' || data.status == 'Confirmed' || data.status == 'Cancelled')
        && data.meetingLink is string && data.meetingLink.size() <= 300
        && data.createdAt is timestamp;
    }

    function isValidBookedSlot(data) {
      return data.keys().hasAll(['startUtc'])
        && data.keys().hasOnly(['startUtc'])
        && data.startUtc is timestamp;
    }

    function isValidAvailability(data) {
      return data.keys().hasAll(['weekdays', 'startTime', 'endTime', 'slotLength', 'buffer', 'minNotice', 'maxDaysAhead', 'blockedDates', 'timeZone'])
        && data.keys().hasOnly(['weekdays', 'startTime', 'endTime', 'slotLength', 'buffer', 'minNotice', 'maxDaysAhead', 'blockedDates', 'timeZone'])
        && data.weekdays is list && data.weekdays.size() <= 7
        && (data.weekdays.size() == 0 || (data.weekdays[0] is int && data.weekdays[0] >= 0 && data.weekdays[0] <= 6))
        && data.startTime is string && data.startTime.size() == 5 && data.startTime.matches('^[0-2][0-9]:[0-5][0-9]$')
        && data.endTime is string && data.endTime.size() == 5 && data.endTime.matches('^[0-2][0-9]:[0-5][0-9]$')
        && (data.slotLength == 30 || data.slotLength == 60)
        && data.buffer is int && data.buffer >= 0 && data.buffer <= 60
        && data.minNotice is int && data.minNotice >= 0 && data.minNotice <= 168
        && data.maxDaysAhead is int && data.maxDaysAhead >= 1 && data.maxDaysAhead <= 365
        && data.blockedDates is list && data.blockedDates.size() <= 365
        && (data.blockedDates.size() == 0 || (data.blockedDates[0] is string && data.blockedDates[0].size() == 10))
        && data.timeZone is string && data.timeZone.size() >= 1 && data.timeZone.size() <= 40;
    }

    // =========================================================================
    // COLLECTION RULES
    // =========================================================================

    // Messages: Public create only (status = 'New', server timestamp); Admin read/update/delete
    match /messages/{messageId} {
      allow get: if isValidId(messageId) && isAdmin();
      allow list: if isAdmin();
      allow create: if isValidId(messageId)
        && isValidMessage(incoming())
        && incoming().status == 'New'
        && incoming().createdAt == request.time;
      allow update: if isValidId(messageId)
        && isAdmin()
        && isValidMessage(incoming())
        && incoming().diff(existing()).affectedKeys().hasOnly(['status'])
        && incoming().createdAt == existing().createdAt;
      allow delete: if isValidId(messageId) && isAdmin();
    }

    // Bookings: Public create atomically paired with bookedSlots/{slotId}; Admin read/update/delete
    match /bookings/{bookingId} {
      allow get: if isValidId(bookingId) && isAdmin();
      allow list: if isAdmin();
      allow create: if isValidId(bookingId)
        && isValidBooking(incoming())
        && incoming().status == 'Pending'
        && incoming().meetingLink == ''
        && incoming().createdAt == request.time
        && !exists(/databases/$(database)/documents/bookedSlots/$(incoming().slotId))
        && existsAfter(/databases/$(database)/documents/bookedSlots/$(incoming().slotId))
        && getAfter(/databases/$(database)/documents/bookedSlots/$(incoming().slotId)).data.startUtc == incoming().startUtc;
      allow update: if isValidId(bookingId)
        && isAdmin()
        && isValidBooking(incoming())
        && incoming().diff(existing()).affectedKeys().hasOnly(['status', 'meetingLink'])
        && incoming().createdAt == existing().createdAt
        && incoming().slotId == existing().slotId
        && incoming().startUtc == existing().startUtc;
      allow delete: if isValidId(bookingId) && isAdmin();
    }

    // BookedSlots: PII-free slot reservation locks
    match /bookedSlots/{slotId} {
      allow get: if isValidId(slotId);
      allow list: if true;
      allow create: if isValidId(slotId)
        && isValidSlotId(slotId)
        && isValidBookedSlot(incoming());
      allow update: if false;
      allow delete: if isValidId(slotId) && isAdmin();
    }

    // Settings / Availability: Public read, Admin write
    match /settings/availability {
      allow get: if true;
      allow list: if false;
      allow create, update: if isAdmin() && isValidAvailability(incoming());
      allow delete: if false;
    }
  }
}
```

### Optional Security Upgrade: Firebase App Check
For additional bot and abuse protection on public form and slot writes, you can enable **Firebase App Check** with **reCAPTCHA Enterprise** (or reCAPTCHA v3) in the Firebase Console (`Build → App Check`), initialize `initializeAppCheck` in `src/config/firebase.ts`, and enforce App Check for Cloud Firestore.

---

## Deploying to Vercel & Custom Domain (`abrarplus.site`)

1. Push this repository to GitHub/GitLab/Bitbucket and import it into **Vercel**.
2. Framework preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
   - `vercel.json` is included so direct refreshes on `/admin` rewrite cleanly to `index.html`.
3. In **Vercel → Project → Settings → Domains**, add your custom domain `abrarplus.site` (and `www.abrarplus.site` if used) and follow Vercel's DNS instructions.

### CRITICAL: Add Deployed Domains to Firebase Auth
After deploying, go to **Firebase Console → Authentication → Settings → Authorized domains** and add:
- Your Vercel deployment domain (e.g., `your-project.vercel.app`)
- `abrarplus.site`
- `www.abrarplus.site` (if configured)

**If you skip this step, Google Sign-In on `/admin` will fail on your live site.**
