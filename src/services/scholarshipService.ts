import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { SCHOLARSHIPS } from '../data/scholarships';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { ScholarshipItem } from '../types/scholarship';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'mohaah.ed05@gmail.com';

export interface FirestoreScholarshipDoc extends ScholarshipItem {
  isPublished: boolean;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
    return true;
  }
  try {
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    return adminDoc.exists();
  } catch {
    return false;
  }
}

export async function checkIsCatalogSeeded(): Promise<boolean> {
  const path = 'catalogState/config';
  try {
    const snap = await getDoc(doc(db, 'catalogState', 'config'));
    return snap.exists() && snap.data()?.seeded === true;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeToPublicScholarships(
  onData: (items: FirestoreScholarshipDoc[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'scholarships';
  const q = query(
    collection(db, path),
    where('isPublished', '==', true),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: FirestoreScholarshipDoc[] = snapshot.docs.map((d) => {
        const data = d.data() as Omit<FirestoreScholarshipDoc, 'id'>;
        return {
          ...data,
          id: d.id,
        };
      });
      onData(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToAdminScholarships(
  onData: (items: FirestoreScholarshipDoc[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'scholarships';
  const q = query(collection(db, path), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const list: FirestoreScholarshipDoc[] = snapshot.docs.map((d) => {
        const data = d.data() as Omit<FirestoreScholarshipDoc, 'id'>;
        return {
          ...data,
          id: d.id,
        };
      });
      onData(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

function sanitizeStringArray(arr: string[], maxItems = 12, maxLen = 400): string[] {
  const cleaned = arr
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, maxItems)
    .map((s) => s.slice(0, maxLen));
  return cleaned.length > 0 ? cleaned : ['See official portal'];
}

function sanitizeSlugId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return cleaned || `scholarship-${Date.now()}`;
}

function buildValidatedPayload(
  item: ScholarshipItem & { isPublished?: boolean }
) {
  const title = item.title.trim().slice(0, 180);
  const provider = item.provider.trim().slice(0, 160);
  const hostCountry = item.hostCountry.trim().slice(0, 100);
  const imageUrl = (item.imageUrl || '').trim().slice(0, 300);
  const stipendDisplay = item.stipendDisplay.trim().slice(0, 100);
  const deadlineDate = /^\d{4}-\d{2}-\d{2}$/.test(item.deadlineDate)
    ? item.deadlineDate
    : '2027-06-30';
  const deadlineLabel = item.deadlineLabel.trim().slice(0, 60) || deadlineDate;
  const summary = item.summary.trim().slice(0, 800);
  const rawUrl = item.officialUrl.trim();
  const officialUrl = /^https?:\/\/.+/.test(rawUrl)
    ? rawUrl.slice(0, 400)
    : `https://${rawUrl}`.slice(0, 400);

  return {
    title: title.length >= 3 ? title : 'Untitled Scholarship',
    provider: provider.length >= 2 ? provider : 'Partner Institution',
    category: item.category,
    hostCountry: hostCountry.length >= 2 ? hostCountry : 'International',
    region: item.region,
    imageUrl,
    studyLevels: sanitizeStringArray(item.studyLevels, 5, 40),
    fundingType: item.fundingType,
    stipendDisplay: stipendDisplay || 'Full Funding',
    annualValueUsd: Math.min(1000000, Math.max(0, Number(item.annualValueUsd) || 0)),
    deadlineDate,
    deadlineLabel: deadlineLabel.length >= 2 ? deadlineLabel : deadlineDate,
    eligibilityScope: item.eligibilityScope,
    languagePolicy: item.languagePolicy,
    fieldsOfStudy: sanitizeStringArray(item.fieldsOfStudy, 12, 120),
    summary: summary.length >= 10 ? summary : `${title} — ${provider}`,
    benefits: sanitizeStringArray(item.benefits, 12, 400),
    eligibilityCriteria: sanitizeStringArray(item.eligibilityCriteria, 12, 400),
    requiredDocuments: sanitizeStringArray(item.requiredDocuments, 12, 400),
    applicationSteps: sanitizeStringArray(item.applicationSteps, 12, 400),
    officialUrl,
    isPublished: item.isPublished ?? true,
    featured: Boolean(item.featured),
  };
}

export async function ensureStarterCatalogSynced(
  adminUid: string,
  excludeId?: string
): Promise<boolean> {
  const alreadySeeded = await checkIsCatalogSeeded();
  if (alreadySeeded) return false;

  const path = 'scholarships';
  try {
    const batch = writeBatch(db);

    for (const item of SCHOLARSHIPS) {
      if (excludeId && item.id === excludeId) continue;
      const docId = sanitizeSlugId(item.id);
      const ref = doc(db, path, docId);
      const payload = buildValidatedPayload({ ...item, isPublished: true });
      batch.set(ref, {
        ...payload,
        createdBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(doc(db, 'catalogState', 'config'), {
      seeded: true,
      seededBy: adminUid,
      seededAt: serverTimestamp(),
    });

    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createOrUpdateScholarship(
  item: ScholarshipItem & { isPublished?: boolean },
  adminUid: string,
  isEdit: boolean
): Promise<string> {
  await ensureStarterCatalogSynced(adminUid);

  const docId = sanitizeSlugId(item.id || item.title);
  const docPath = `scholarships/${docId}`;
  const ref = doc(db, 'scholarships', docId);
  const payload = buildValidatedPayload(item);

  try {
    if (isEdit) {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          ...payload,
          updatedAt: serverTimestamp(),
        });
        return docId;
      }
    }

    await setDoc(ref, {
      ...payload,
      createdBy: adminUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      isEdit ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteScholarshipFromCloud(
  scholarshipId: string,
  adminUid: string
): Promise<void> {
  const wasSeededNow = await ensureStarterCatalogSynced(adminUid, scholarshipId);
  if (wasSeededNow) {
    // Starter catalog was just synced omitting scholarshipId, so deletion is complete
    return;
  }

  const docId = sanitizeSlugId(scholarshipId);
  const docPath = `scholarships/${docId}`;
  try {
    await deleteDoc(doc(db, 'scholarships', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
