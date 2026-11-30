import { type FormEvent, type RefObject, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
} from 'lucide-react';
import {
  type StruggleCategory,
  submitWaitlistEntry,
  WAITLIST_LIMITS,
} from '../lib/firebase';

interface WaitlistFormProps {
  firstNameInputRef: RefObject<HTMLInputElement | null>;
  struggleGroupRef: RefObject<HTMLDivElement | null>;
}

interface SubmittedReceipt {
  firstName: string;
  email: string;
}

const STRUGGLE_OPTIONS: {
  id: StruggleCategory;
  label: string;
}[] = [
  { id: 'bible_reading', label: 'Bible Reading' },
  { id: 'prayer', label: 'Prayer' },
  { id: 'fasting', label: 'Fasting' },
  { id: 'fitness', label: 'Fitness' },
  { id: 'other', label: 'Other' },
];

export function WaitlistForm({
  firstNameInputRef,
  struggleGroupRef,
}: WaitlistFormProps) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedStruggle, setSelectedStruggle] =
    useState<StruggleCategory>('unspecified');
  const [otherNote, setOtherNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Please enter your email address so we can send your early access link.';
    }
    if (
      trimmed.length > WAITLIST_LIMITS.emailMax ||
      !WAITLIST_LIMITS.emailPattern.test(trimmed)
    ) {
      return 'Please enter a valid email address (e.g., you@example.com).';
    }
    return null;
  };

  const handleSelectOption = (optionId: StruggleCategory) => {
    setSelectedStruggle((prev) => (prev === optionId ? 'unspecified' : optionId));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationMessage = validateEmail(email);
    if (validationMessage) {
      setEmailError(validationMessage);
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);

    const selectedLabel =
      STRUGGLE_OPTIONS.find((opt) => opt.id === selectedStruggle)?.label || '';
    const detailText =
      selectedStruggle === 'other' && otherNote.trim()
        ? `Other: ${otherNote.trim()}`
        : selectedLabel;

    try {
      const saved = await submitWaitlistEntry({
        firstName,
        email,
        consistencyStruggle: detailText,
        struggleCategory: selectedStruggle,
      });
      setReceipt({
        firstName: saved.firstName,
        email: saved.email,
      });
      setFirstName('');
      setEmail('');
      setSelectedStruggle('unspecified');
      setOtherNote('');
    } catch (error) {
      const message =
        error instanceof Error && !error.message.startsWith('{')
          ? error.message
          : 'We could not save your waitlist spot right now. Please try again in a moment.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div
        id="waitlist-form"
        className="bg-[#13161B] border border-[#232730] rounded-xl p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5 mb-4">
          <CheckCircle2
            className="w-5 h-5 text-[#4ADE80] shrink-0 mt-1"
            strokeWidth={1.75}
          />
          <div>
            <p className="text-xs font-medium text-[#4ADE80] tracking-[0.01em]">
              Early access spot confirmed
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5] mt-1">
              {receipt.firstName
                ? `You’re on the early access list, ${receipt.firstName}!`
                : 'You’re on the early access list!'}
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed tracking-[0.01em] mb-5">
          Thank you for joining Amazing 2027. Check your email inbox soon—we
          will send your personal early access link to{' '}
          <span className="font-medium text-[#F4F4F5]">{receipt.email}</span>{' '}
          before the New Year rush so you can step into 2027 with calm, steady
          consistency.
        </p>

        <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#1A1E25] border border-[#262B36] text-xs text-[#D4D4D8] mb-6">
          <Mail className="w-4 h-4 text-[#E5953B] shrink-0" />
          <span>
            Keep an eye on your inbox (and promotions tab, just in case) for
            your early access invite.
          </span>
        </div>

        <div className="pt-5 border-t border-[#232730] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#71717A]">
            Amazing 2027 · Early Access Cohort
          </span>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="text-sm font-medium text-[#E5953B] hover:text-[#F0A550] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Add another email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="waitlist-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#13161B] border border-[#232730] rounded-xl p-6 sm:p-8"
    >
      <div className="space-y-5">
        {/* Field 1: First Name */}
        <div>
          <label
            htmlFor="waitlist-first-name"
            className="block text-sm font-medium text-[#F4F4F5] mb-2 tracking-[0.01em]"
          >
            First Name
          </label>
          <input
            ref={firstNameInputRef}
            id="waitlist-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={WAITLIST_LIMITS.firstNameMax}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g., Sarah"
            className="w-full min-h-[44px] px-4 py-2.5 text-base text-[#F4F4F5] placeholder:text-[#52525B] bg-[#0B0D10] border border-[#262B36] rounded-lg transition-colors focus:outline-none focus:border-[#E5953B] focus:ring-2 focus:ring-[#E5953B]/20"
          />
        </div>

        {/* Field 2: Email Address (Required) */}
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <label
              htmlFor="waitlist-email"
              className="block text-sm font-medium text-[#F4F4F5] tracking-[0.01em]"
            >
              Email Address
            </label>
            <span className="text-xs text-[#E5953B] font-medium whitespace-nowrap shrink-0">
              Required
            </span>
          </div>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            aria-required="true"
            aria-invalid={emailError ? 'true' : 'false'}
            aria-describedby={emailError ? 'waitlist-email-error' : undefined}
            autoComplete="email"
            maxLength={WAITLIST_LIMITS.emailMax}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) {
                setEmailError(validateEmail(e.target.value));
              }
            }}
            onBlur={() => {
              if (email.trim()) {
                setEmailError(validateEmail(email));
              }
            }}
            placeholder="you@example.com"
            className={`w-full min-h-[44px] px-4 py-2.5 text-base text-[#F4F4F5] placeholder:text-[#52525B] bg-[#0B0D10] border rounded-lg transition-colors focus:outline-none focus:ring-2 ${
              emailError
                ? 'border-[#F87171] focus:border-[#F87171] focus:ring-[#F87171]/20'
                : 'border-[#262B36] focus:border-[#E5953B] focus:ring-[#E5953B]/20'
            }`}
          />
          {emailError && (
            <p
              id="waitlist-email-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#FCA5A5]"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{emailError}</span>
            </p>
          )}
        </div>

        {/* Field 3: Optional Multiple-Choice Question */}
        <div ref={struggleGroupRef} tabIndex={-1} className="focus:outline-none">
          <div className="flex items-baseline justify-between gap-3 mb-2.5">
            <span
              id="struggle-question-label"
              className="block text-sm font-medium text-[#F4F4F5] tracking-[0.01em]"
            >
              What is the #1 thing you struggle to stay consistent with?
            </span>
            <span className="text-xs text-[#71717A] whitespace-nowrap shrink-0">
              Optional
            </span>
          </div>

          <div
            role="radiogroup"
            aria-labelledby="struggle-question-label"
            className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
          >
            {STRUGGLE_OPTIONS.map((option) => {
              const selected = selectedStruggle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectOption(option.id)}
                  className={`min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#E5953B]/12 border-[#E5953B] text-[#FDE68A]'
                      : 'bg-[#0B0D10] border-[#262B36] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[#3A4150]'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                      selected
                        ? 'bg-[#E5953B] border-[#E5953B] text-[#0B0D10]'
                        : 'border-[#3F4654]'
                    }`}
                  >
                    {selected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedStruggle === 'other' && (
            <div className="mt-3">
              <input
                type="text"
                maxLength={WAITLIST_LIMITS.struggleMax}
                value={otherNote}
                onChange={(e) => setOtherNote(e.target.value)}
                aria-label="Specify what you struggle to stay consistent with"
                placeholder="Share briefly what you are focusing on (optional)..."
                className="w-full min-h-[42px] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-[#52525B] bg-[#0B0D10] border border-[#262B36] rounded-lg focus:outline-none focus:border-[#E5953B]"
              />
            </div>
          )}

          <p className="mt-2 text-xs text-[#71717A] tracking-[0.01em]">
            Your answer directly guides the habits and reminders we prioritize
            first.
          </p>
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 px-3.5 py-3 bg-[#2B1416] border border-[#7F1D1D] rounded-lg text-xs font-medium text-[#FCA5A5]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Encouraging Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[48px] px-6 py-3 flex items-center justify-center gap-2 text-sm font-semibold text-[#0B0D10] bg-[#E5953B] hover:bg-[#F0A550] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13161B] focus-visible:ring-[#E5953B]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving Your Spot...</span>
            </>
          ) : (
            <>
              <span>Save My Early Access Spot</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <p className="text-xs text-[#71717A] text-center tracking-[0.01em]">
          No spam, ever · Early access invites sent ahead of January 2027
        </p>
      </div>
    </form>
  );
}
