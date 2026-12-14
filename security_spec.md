# Security Specification & Payload-First TDD (`security_spec.md`)

## 1. Data Invariants

1. **Admin-Only Catalog Mutations**: Only verified administrators (`request.auth.token.email == 'mohaah.ed05@gmail.com' && request.auth.token.email_verified == true` or existence in `/admins/{uid}`) may create, update, or delete documents in `/scholarships/{scholarshipId}`, `/catalogState/{stateId}`, or `/admins/{adminUid}`.
2. **Public Catalog Scoping**: Unauthenticated and student reads (`get` and `list`) on `/scholarships/{scholarshipId}` are strictly limited to documents with `isPublished == true` (unless the caller is an admin).
3. **Immutable Ownership & Temporal Integrity**: `createdBy` must equal `request.auth.uid` on creation and cannot change on update. `createdAt` must equal `request.time` on creation and cannot change on update. `updatedAt` must equal `request.time` on both creation and update.
4. **Strict Field Allowlisting & Boundary Enforcement**: No ghost/shadow keys are permitted (`keys().hasOnly(...)`). All strings enforce explicit `.size()` bounds, arrays enforce `.size() <= MAX` bounds and element type checks, `officialUrl` must start with `https://` or `http://`, and `deadlineDate` must match `^\d{4}-\d{2}-\d{2}$`.
5. **Path ID Poisoning Guard**: Single-document operations validate `isValidId(id)` (`^[a-zA-Z0-9_\-]+$` and length `<= 128`).
6. **PII Isolation**: Public `/scholarships` documents contain zero user PII. `/admins/{adminUid}` contains admin emails and is readable only by the matching admin user or another verified admin.

## 2. The "Dirty Dozen" Attack Payloads (Expected: `PERMISSION_DENIED`)

1. **Unauthenticated Scholarship Create**: Anonymous user attempts `setDoc('/scholarships/fake-1', validPayload)`.
2. **Non-Admin Signed-In Student Create**: Signed-in user with `student@example.com` attempts `setDoc('/scholarships/fake-2', validPayload)`.
3. **Email Spoofing Attack**: Signed-in user with `email: 'mohaah.ed05@gmail.com'` and `email_verified: false` attempts `setDoc('/scholarships/fake-3', validPayload)`.
4. **Shadow/Ghost Field Injection**: Verified admin attempts create with extra `{ isVerified: true, secretFlag: 'x' }`.
5. **Client-Spoofed Timestamp**: Verified admin attempts create with `createdAt: new Date('2020-01-01')` instead of `serverTimestamp()`.
6. **UID Spoofing on `createdBy`**: Verified admin attempts create with `createdBy: 'different-uid'`.
7. **Immutable Field Tampering on Update**: Verified admin attempts update changing `createdAt` or `createdBy`.
8. **XSS/Invalid URL Injection**: Verified admin attempts create with `officialUrl: 'javascript:alert(1)'`.
9. **Path ID Poisoning**: Verified admin attempts create at `/scholarships/invalid id with spaces and $ymbols`.
10. **Array Overflow / Resource Poisoning**: Verified admin attempts create with `benefits` array containing 25 items (`> 12` limit) or `title` > 180 characters.
11. **Unauthenticated / Non-Admin Delete**: Signed-in non-admin attempts `deleteDoc('/scholarships/chevening-uk-africa')`.
12. **Self-Assigned Admin Escalation**: Signed-in non-admin attempts `setDoc('/admins/' + uid, { email: 'attacker@evil.com', addedBy: uid, createdAt: serverTimestamp() })`.
