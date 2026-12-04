# Security Specification — Abrar Portfolio & Booking System

## 1. Data Invariants
1. **Default Deny**: All unspecified Firestore paths are denied by default (`match /{document=**} { allow read, write: if false; }`).
2. **PII Isolation**: `bookings` and `messages` contain visitor PII (name, email, phone, notes) and can NEVER be read, listed, updated, or deleted by the public or non-admin authenticated users.
3. **PII-Free Public Slot Locks**: `bookedSlots/{slotId}` stores ONLY `{ startUtc: timestamp }` so visitors can hide taken slots without reading PII.
4. **Atomic Double-Booking Prevention**: Creating a `bookings/{bookingId}` document requires `existsAfter(/databases/$(database)/documents/bookedSlots/$(incoming().slotId))`, and `bookedSlots/{slotId}` allows `create` only (never `update`), so concurrent attempts on the same `slotId` fail atomically.
5. **Initial State Enforcement**: Public `messages` creation requires `status == 'New'` and `createdAt == request.time`. Public `bookings` creation requires `status == 'Pending'`, `meetingLink == ''`, and `createdAt == request.time`.
6. **Verified Admin Only**: Admin access requires `request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'abrarplus26@gmail.com'`.
7. **Strict Schema & Size Guards**: Every create/update validates exact allowed keys (`hasAll` + `hasOnly`), string `.size()` bounds, regex patterns, and immutable `createdAt`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Shadow Field on Message Create**: `{ name: "A", email: "a@b.com", phone: "", service: "Web Design", message: "Hello there", status: "New", createdAt: serverTimestamp, isAdmin: true }`
2. **Pre-Confirmed Booking Create**: `{ name: "A", email: "a@b.com", phone: "+1 5550100", note: "", startUtc: ts, slotId: "2026-12-15T09-00Z", visitorTimeZone: "America/New_York", status: "Confirmed", meetingLink: "", createdAt: serverTimestamp }`
3. **Orphan Booking Without Slot Lock**: Creating `bookings/abc` without batching `bookedSlots/2026-12-15T09-00Z` in the same commit.
4. **Overwrite Existing Booked Slot**: Sending `update` or `create` to an already-existing `bookedSlots/2026-12-15T09-00Z`.
5. **PII Leak via Booked Slot Shadow Field**: Creating `bookedSlots/2026-12-15T09-00Z` with `{ startUtc: ts, email: "leak@test.com" }`.
6. **Public Read on Bookings/Messages**: Calling `getDocs(collection(db, 'bookings'))` or `getDoc(doc(db, 'messages', 'id'))` while unauthenticated or signed in as a non-admin user.
7. **Email Spoofing Without Verification**: Signed-in token with `email == 'abrarplus26@gmail.com'` and `email_verified == false` attempting to read `bookings`.
8. **Resource Poisoning / Oversized Message**: Sending `message` with > 2000 characters or `slotId` > 20 characters / invalid regex.
9. **Client-Forged Timestamp**: Creating a message or booking with a backdated `createdAt` instead of `request.time`.
10. **Immutable `createdAt` Tampering**: Admin updating a message or booking while altering `createdAt`.
11. **Public Availability Tampering**: Non-admin writing to `settings/availability`.
12. **Invalid Status Transition / Value Poisoning**: Updating `messages/{id}` with `status: "Hacked"` or `bookings/{id}` with `status: 123`.
