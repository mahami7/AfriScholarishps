import { ApplicationStatus, SavedScholarshipRecord } from '../types/scholarship';

const STORAGE_KEY = 'afrischolar_saved_records_v1';

export function loadSavedRecords(): Record<string, SavedScholarshipRecord> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, SavedScholarshipRecord>;
    }
    return {};
  } catch {
    return {};
  }
}

export function persistSavedRecords(
  records: Record<string, SavedScholarshipRecord>
): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function createInitialRecord(id: string): SavedScholarshipRecord {
  return {
    id,
    status: 'Interested' as ApplicationStatus,
    checkedDocs: [],
    notes: '',
    savedAt: new Date().toISOString(),
  };
}

export function getDaysRemaining(deadlineDate: string): number {
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const [y, m, d] = deadlineDate.split('-').map(Number);
  if (!y || !m || !d) return 999;
  const targetUtc = Date.UTC(y, m - 1, d);
  return Math.ceil((targetUtc - todayUtc) / (1000 * 60 * 60 * 24));
}

export function formatDeadlineMeta(
  deadlineDate: string,
  deadlineLabel: string
): {
  text: string;
  urgencyText: string | null;
  isUrgent: boolean;
  isClosed: boolean;
  daysLeft: number;
} {
  const daysLeft = getDaysRemaining(deadlineDate);
  if (daysLeft < 0) {
    return {
      text: deadlineLabel,
      urgencyText: 'Next Cycle Expected',
      isUrgent: false,
      isClosed: true,
      daysLeft,
    };
  }
  if (daysLeft <= 45) {
    return {
      text: deadlineLabel,
      urgencyText: daysLeft === 0 ? 'Closes Today' : `Closes in ${daysLeft}d`,
      isUrgent: true,
      isClosed: false,
      daysLeft,
    };
  }
  return {
    text: deadlineLabel,
    urgencyText: null,
    isUrgent: false,
    isClosed: false,
    daysLeft,
  };
}
