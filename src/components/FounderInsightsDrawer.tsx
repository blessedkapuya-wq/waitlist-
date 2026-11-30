import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Download,
  Loader2,
  LogIn,
  LogOut,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  auth,
  fetchWaitlistEntries,
  removeWaitlistEntry,
  signInFounderWithGoogle,
  signOutFounder,
  type StruggleCategory,
  type WaitlistEntryRecord,
} from '../lib/firebase';

interface FounderInsightsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<StruggleCategory, string> = {
  bible_reading: 'Bible Reading',
  prayer: 'Prayer',
  fasting: 'Fasting',
  gratitude: 'Gratitude',
  fitness: 'Fitness',
  consistency: 'Consistency',
  other: 'Other',
  unspecified: 'No Response',
};

export function FounderInsightsDrawer({
  isOpen,
  onClose,
}: FounderInsightsDrawerProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [entries, setEntries] = useState<WaitlistEntryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAccessDenied(false);
      setAuthError(null);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isOpen || !user) return;

    let cancelled = false;
    setLoading(true);
    setAccessDenied(false);
    setAuthError(null);

    fetchWaitlistEntries()
      .then((records) => {
        if (!cancelled) {
          setEntries(records);
        }
      })
      .catch((error) => {
        if (cancelled) return;
        const rawMessage = error instanceof Error ? error.message : '';
        if (
          rawMessage.includes('Missing or insufficient permissions') ||
          rawMessage.includes('permission-denied')
        ) {
          setAccessDenied(true);
          setEntries([]);
        } else {
          setAuthError('Could not load waitlist entries right now.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, user]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (filterCategory !== 'all' && entry.struggleCategory !== filterCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.firstName.toLowerCase().includes(q) ||
        entry.email.toLowerCase().includes(q) ||
        entry.consistencyStruggle.toLowerCase().includes(q)
      );
    });
  }, [entries, filterCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of entries) {
      counts[entry.struggleCategory] = (counts[entry.struggleCategory] || 0) + 1;
    }
    return counts;
  }, [entries]);

  const handleSignIn = async () => {
    setAuthError(null);
    setAccessDenied(false);
    try {
      await signInFounderWithGoogle();
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Google sign-in was cancelled or blocked.'
      );
    }
  };

  const handleDelete = async (entryId: string) => {
    setDeletingId(entryId);
    try {
      await removeWaitlistEntry(entryId);
      setEntries((prev) => prev.filter((item) => item.id !== entryId));
    } catch {
      setAuthError('Unable to delete entry right now.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const escapeCsv = (value: string) =>
      `"${value.replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const header = [
      'First Name',
      'Email',
      'Consistency Struggle',
      'Category',
      'Submitted At',
    ].join(',');
    const rows = filteredEntries.map((entry) =>
      [
        escapeCsv(entry.firstName),
        escapeCsv(entry.email),
        escapeCsv(entry.consistencyStruggle),
        escapeCsv(CATEGORY_LABELS[entry.struggleCategory] || entry.struggleCategory),
        escapeCsv(
          entry.createdAt ? entry.createdAt.toDate().toISOString() : ''
        ),
      ].join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'amazing-2027-waitlist.csv';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-drawer-title"
    >
      <div className="w-full max-w-2xl h-full bg-[#0B0D10] border-l border-[#232730] flex flex-col text-[#F4F4F5]">
        <div className="px-6 py-5 bg-[#13161B] border-b border-[#232730] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E5953B]">
              Private Admin View
            </p>
            <h2
              id="founder-drawer-title"
              className="font-display text-2xl font-semibold text-[#F4F4F5]"
            >
              Waitlist &amp; Market Research Insights
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Founder Insights"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#262B36] text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#1A1E25] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="bg-[#13161B] border border-[#232730] rounded-xl p-8 text-center max-w-md mx-auto mt-10">
              <h3 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-2">
                Sign in to view waitlist responses
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6 tracking-[0.01em]">
                Visitor emails and consistency selections are protected. Sign in
                with the authorized founder Google account to read submissions
                and export CSV.
              </p>
              {authError && (
                <p className="text-xs font-medium text-[#FCA5A5] mb-4">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="min-h-[44px] px-5 py-2.5 inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D10] bg-[#E5953B] hover:bg-[#F0A550] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : accessDenied ? (
            <div className="bg-[#13161B] border border-[#232730] rounded-xl p-8 max-w-md mx-auto mt-10">
              <h3 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-2">
                Access restricted to authorized admin
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                Signed in as{' '}
                <span className="font-medium text-[#F4F4F5]">{user.email}</span>.
                Waitlist records can only be viewed by the site administrator.
              </p>
              <button
                type="button"
                onClick={() => void signOutFounder()}
                className="min-h-[40px] px-4 py-2 inline-flex items-center gap-2 text-xs font-medium text-[#F4F4F5] bg-[#1A1E25] border border-[#262B36] hover:border-[#E5953B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#13161B] border border-[#232730] rounded-xl p-5">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs text-[#71717A]">Total Signups</p>
                    <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F4F5]">
                      {entries.length}
                    </p>
                  </div>
                  <div className="h-8 w-px bg-[#232730]" />
                  <div>
                    <p className="text-xs text-[#71717A]">Selected Struggle</p>
                    <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F4F5]">
                      {
                        entries.filter(
                          (item) => item.struggleCategory !== 'unspecified'
                        ).length
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredEntries.length === 0}
                    className="min-h-[40px] px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5] bg-[#1A1E25] border border-[#262B36] hover:border-[#E5953B] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOutFounder()}
                    className="min-h-[40px] px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] border border-transparent hover:border-[#262B36] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, email, or struggle..."
                    className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm text-[#F4F4F5] placeholder:text-[#52525B] bg-[#13161B] border border-[#262B36] rounded-lg focus:outline-none focus:border-[#E5953B]"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  aria-label="Filter by struggle category"
                  className="min-h-[42px] px-3.5 py-2 text-sm text-[#F4F4F5] bg-[#13161B] border border-[#262B36] rounded-lg focus:outline-none focus:border-[#E5953B]"
                >
                  <option value="all">All Themes ({entries.length})</option>
                  {(Object.keys(CATEGORY_LABELS) as StruggleCategory[]).map(
                    (cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]} ({categoryCounts[cat] || 0})
                      </option>
                    )
                  )}
                </select>
              </div>

              {authError && (
                <p className="text-xs font-medium text-[#FCA5A5]">
                  {authError}
                </p>
              )}

              {loading ? (
                <div className="py-12 flex items-center justify-center gap-2 text-sm text-[#A1A1AA]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading waitlist submissions...</span>
                </div>
              ) : filteredEntries.length === 0 ? (
                <div className="bg-[#13161B] border border-[#232730] rounded-xl p-8 text-center">
                  <p className="text-sm text-[#A1A1AA]">
                    {entries.length === 0
                      ? 'No waitlist submissions yet. Submit the form on the page to test!'
                      : 'No submissions match your current filter.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredEntries.map((entry) => (
                    <article
                      key={entry.id}
                      className="bg-[#13161B] border border-[#232730] rounded-xl p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] mb-1">
                            <span className="font-medium text-[#E5953B]">
                              {CATEGORY_LABELS[entry.struggleCategory]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {entry.createdAt
                                ? entry.createdAt
                                    .toDate()
                                    .toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric',
                                    })
                                : 'Just now'}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-[#F4F4F5]">
                            {entry.firstName || 'Anonymous Visitor'}{' '}
                            <span className="font-normal text-[#A1A1AA]">
                              ({entry.email})
                            </span>
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleDelete(entry.id)}
                          disabled={deletingId === entry.id}
                          aria-label={`Remove ${entry.email}`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#FCA5A5] hover:bg-[#2B1416] transition-colors cursor-pointer"
                        >
                          {deletingId === entry.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {entry.consistencyStruggle ? (
                        <p className="mt-3 text-sm text-[#D4D4D8] leading-relaxed pt-3 border-t border-[#1D2129]">
                          {entry.consistencyStruggle}
                        </p>
                      ) : (
                        <p className="mt-2 text-xs text-[#52525B]">
                          No consistency option selected
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
