# Security Specification: Amazing 2027 Waitlist

## 1. Data Invariants
1. **PII Isolation**: Waitlist entries contain personal email addresses and private consistency reflections. Unauthenticated visitors and non-admin users MUST NEVER be able to `get`, `list`, `update`, or `delete` any document in `/waitlist_entries`.
2. **Strict Schema Enforcement**: Every `/waitlist_entries/{entryId}` document created from the public waitlist form MUST contain only the 6 allowlisted fields (`firstName`, `email`, `consistencyStruggle`, `struggleCategory`, `source`, `createdAt`) with strict length limits and regex email validation.
3. **Temporal Integrity**: `createdAt` MUST equal `request.time` (server timestamp). Client-forged timestamps are rejected.
4. **Immutable Submissions**: Public visitors cannot modify existing waitlist entries (`allow update: if false`).
5. **Verified Admin Access**: Only verified Google-authenticated admins (`request.auth.token.email_verified == true` and matching bootstrapped founder email or `/admins/{uid}`) may read or delete waitlist entries.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Shadow Field Injection**: `{ firstName: "Sarah", email: "sarah@example.com", consistencyStruggle: "", struggleCategory: "unspecified", source: "web_waitlist", createdAt: serverTimestamp(), isAdmin: true }` -> `PERMISSION_DENIED`
2. **Invalid Email Format**: `{ firstName: "Sarah", email: "not-an-email", ... }` -> `PERMISSION_DENIED`
3. **Oversized Long-Text Payload (1MB DoS)**: `{ ..., consistencyStruggle: "a".repeat(100000) }` -> `PERMISSION_DENIED`
4. **Oversized Document ID**: `doc(db, 'waitlist_entries', 'x'.repeat(300))` -> `PERMISSION_DENIED`
5. **Path-Traversal / Invalid Document ID**: `doc(db, 'waitlist_entries', 'bad$id')` -> `PERMISSION_DENIED`
6. **Spoofed Timestamp**: `{ ..., createdAt: Timestamp.fromDate(new Date('2020-01-01')) }` -> `PERMISSION_DENIED`
7. **Unauthorized List Scrape (Anonymous)**: `getDocs(collection(db, 'waitlist_entries'))` without admin auth -> `PERMISSION_DENIED`
8. **Unauthorized List Scrape (Non-Admin Signed-In User)**: `getDocs(collection(db, 'waitlist_entries'))` as `other@example.com` -> `PERMISSION_DENIED`
9. **Unverified Admin Email Spoof**: Request with matching email but `email_verified: false` -> `PERMISSION_DENIED`
10. **Unauthorized Update / Overwrite**: `updateDoc(doc(db, 'waitlist_entries', id), { email: 'hijacked@example.com' })` -> `PERMISSION_DENIED`
11. **Self-Assigned Admin Escalation**: `setDoc(doc(db, 'admins', uid), { email: 'attacker@example.com', role: 'admin' })` -> `PERMISSION_DENIED`
12. **Invalid Struggle Category Enum**: `{ ..., struggleCategory: "arbitrary_value" }` -> `PERMISSION_DENIED`
