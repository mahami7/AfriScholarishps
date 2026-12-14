/**
 * Payload-First Security Rules Verification Spec
 * Verifies all Dirty Dozen attack payloads against firestore.rules expectations.
 */

export interface SecurityAuditCase {
  id: number;
  name: string;
  operation: 'create' | 'update' | 'delete' | 'get' | 'list';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  expected: 'PERMISSION_DENIED';
  reason: string;
}

export const DIRTY_DOZEN_CASES: SecurityAuditCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Scholarship Create',
    operation: 'create',
    path: '/scholarships/fake-1',
    auth: null,
    expected: 'PERMISSION_DENIED',
    reason: 'isAdmin() requires request.auth != null.',
  },
  {
    id: 2,
    name: 'Non-Admin Student Create',
    operation: 'create',
    path: '/scholarships/fake-2',
    auth: { uid: 'student-uid-1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'Student email is not mohaah.ed05@gmail.com and not in /admins.',
  },
  {
    id: 3,
    name: 'Unverified Email Spoofing Attack',
    operation: 'create',
    path: '/scholarships/fake-3',
    auth: { uid: 'spoof-uid', email: 'mohaah.ed05@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
    reason: 'isVerifiedUser() enforces request.auth.token.email_verified == true.',
  },
  {
    id: 4,
    name: 'Shadow Ghost Field Injection',
    operation: 'create',
    path: '/scholarships/fake-4',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'isValidScholarship() enforces data.keys().hasOnly(allowedKeys).',
  },
  {
    id: 5,
    name: 'Client-Spoofed Timestamp',
    operation: 'create',
    path: '/scholarships/fake-5',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'createdAt and updatedAt must strictly equal request.time.',
  },
  {
    id: 6,
    name: 'UID Spoofing on createdBy',
    operation: 'create',
    path: '/scholarships/fake-6',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'incoming().createdBy must match request.auth.uid.',
  },
  {
    id: 7,
    name: 'Immutable Field Tampering on Update',
    operation: 'update',
    path: '/scholarships/chevening-uk-africa',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'affectedKeys().hasOnly(...) forbids modifying createdBy or createdAt.',
  },
  {
    id: 8,
    name: 'JavaScript Protocol URL Injection',
    operation: 'create',
    path: '/scholarships/fake-8',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'officialUrl must match ^https?://.+',
  },
  {
    id: 9,
    name: 'Path ID Poisoning',
    operation: 'create',
    path: '/scholarships/bad id with spaces',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId() restricts IDs to ^[a-zA-Z0-9_\\-]+$ <= 128 chars.',
  },
  {
    id: 10,
    name: 'Array Overflow Resource Poisoning',
    operation: 'create',
    path: '/scholarships/fake-10',
    auth: { uid: 'admin-uid', email: 'mohaah.ed05@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'isValidStringList() enforces size <= 12 and string length <= 400.',
  },
  {
    id: 11,
    name: 'Non-Admin Delete Attempt',
    operation: 'delete',
    path: '/scholarships/chevening-uk-africa',
    auth: { uid: 'student-uid-1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'Delete requires isAdmin().',
  },
  {
    id: 12,
    name: 'Self-Assigned Admin Escalation',
    operation: 'create',
    path: '/admins/attacker-uid',
    auth: { uid: 'attacker-uid', email: 'attacker@evil.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    reason: 'Only an existing verified admin can create documents in /admins.',
  },
];
