import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export type StruggleCategory =
  | 'bible_reading'
  | 'prayer'
  | 'fasting'
  | 'gratitude'
  | 'fitness'
  | 'consistency'
  | 'other'
  | 'unspecified';

export const WAITLIST_LIMITS = {
  firstNameMax: 80,
  emailMin: 3,
  emailMax: 160,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  struggleMax: 1200,
} as const;

export interface WaitlistSubmissionInput {
  firstName: string;
  email: string;
  consistencyStruggle: string;
  struggleCategory?: StruggleCategory;
}

export interface WaitlistEntryRecord {
  id: string;
  firstName: string;
  email: string;
  consistencyStruggle: string;
  struggleCategory: StruggleCategory;
  source: 'web_waitlist';
  createdAt: Timestamp | null;
}

export function classifyStruggleCategory(rawText: string): StruggleCategory {
  const text = rawText.trim().toLowerCase();
  if (!text) return 'unspecified';
  if (/(bible|scripture|read|word|devotion|study|gospel|psalm)/.test(text)) {
    return 'bible_reading';
  }
  if (/(fast|fasting|abstain|daniel fast|food)/.test(text)) {
    return 'fasting';
  }
  if (/(pray|prayer|intercession|quiet time|quiet)/.test(text)) {
    return 'prayer';
  }
  if (/(gratitude|thankful|grateful|journal|journaling)/.test(text)) {
    return 'gratitude';
  }
  if (/(fitness|workout|exercise|health|gym|run|walk|sleep)/.test(text)) {
    return 'fitness';
  }
  if (/(consisten|habit|routine|morning|evening|schedule|discipline|streak)/.test(text)) {
    return 'consistency';
  }
  return 'other';
}

export async function submitWaitlistEntry(
  input: WaitlistSubmissionInput
): Promise<{ id: string; firstName: string; email: string }> {
  const firstName = input.firstName.trim().slice(0, WAITLIST_LIMITS.firstNameMax);
  const email = input.email.trim().toLowerCase().slice(0, WAITLIST_LIMITS.emailMax);
  const consistencyStruggle = input.consistencyStruggle
    .trim()
    .slice(0, WAITLIST_LIMITS.struggleMax);

  if (
    email.length < WAITLIST_LIMITS.emailMin ||
    !WAITLIST_LIMITS.emailPattern.test(email)
  ) {
    throw new Error('Please enter a valid email address.');
  }

  const struggleCategory =
    input.struggleCategory && input.struggleCategory !== 'unspecified'
      ? input.struggleCategory
      : classifyStruggleCategory(consistencyStruggle);
  const colRef = collection(db, 'waitlist_entries');
  const docRef = doc(colRef);
  const path = `waitlist_entries/${docRef.id}`;

  try {
    await setDoc(docRef, {
      firstName,
      email,
      consistencyStruggle,
      struggleCategory,
      source: 'web_waitlist',
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, firstName, email };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchWaitlistEntries(): Promise<WaitlistEntryRecord[]> {
  const path = 'waitlist_entries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((item) => {
      const data = item.data();
      return {
        id: item.id,
        firstName: typeof data.firstName === 'string' ? data.firstName : '',
        email: typeof data.email === 'string' ? data.email : '',
        consistencyStruggle:
          typeof data.consistencyStruggle === 'string'
            ? data.consistencyStruggle
            : '',
        struggleCategory:
          (data.struggleCategory as StruggleCategory) || 'unspecified',
        source: 'web_waitlist',
        createdAt: (data.createdAt as Timestamp) ?? null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function removeWaitlistEntry(entryId: string): Promise<void> {
  const path = `waitlist_entries/${entryId}`;
  try {
    await deleteDoc(doc(db, 'waitlist_entries', entryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function signInFounderWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutFounder() {
  return signOut(auth);
}
