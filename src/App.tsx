import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from './components/EditorialImage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FounderInsightsDrawer } from './components/FounderInsightsDrawer';
import { RhythmPreview } from './components/RhythmPreview';
import { WaitlistForm } from './components/WaitlistForm';

const HERO_IMAGE = '/src/assets/images/hero_morning_devotion_1795891315574.jpg';
const SCRIPTURE_IMAGE = '/src/assets/images/pillar_scripture_1795891316760.jpg';
const GRATITUDE_IMAGE = '/src/assets/images/pillar_gratitude_1795891317313.jpg';
const FASTING_IMAGE = '/src/assets/images/pillar_fasting_1795891317182.jpg';

export default function App() {
  const firstNameInputRef = useRef<HTMLInputElement | null>(null);
  const struggleGroupRef = useRef<HTMLDivElement | null>(null);
  const [insightsOpen, setInsightsOpen] = useState(false);

  const focusWaitlistForm = () => {
    const formEl = document.getElementById('waitlist-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      firstNameInputRef.current?.focus({ preventScroll: true });
    }, 250);
  };

  const focusResearchQuestion = () => {
    const el = struggleGroupRef.current;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        el.focus({ preventScroll: true });
      }, 250);
    } else {
      focusWaitlistForm();
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#0B0D10] text-[#F4F4F5] flex flex-col">
        {/* Top Bar Contract: 3 zones separated by gap-8 */}
        <header className="border-b border-[#1D2129] bg-[#0B0D10]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
            <a
              href="#"
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              Amazing 2027
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
            >
              <a
                href="#preview"
                className="hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Daily Rhythm
              </a>
              <a
                href="#pillars"
                className="hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Four Pillars
              </a>
              <a
                href="#research"
                className="hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                2027 Roadmap
              </a>
              <a
                href="#waitlist-form"
                className="hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Early Access
              </a>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={focusWaitlistForm}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-[#0B0D10] bg-[#E5953B] hover:bg-[#F0A550] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10] focus-visible:ring-[#E5953B]"
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Split + Lead Capture */}
          <section
            aria-labelledby="page-title"
            className="py-12 sm:py-16 lg:py-20"
          >
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA] mb-4">
                      <span className="text-[#E5953B]">Early Access Waitlist</span>
                      <span aria-hidden="true">·</span>
                      <span>Bible Reading, Prayer, Gratitude &amp; Fasting</span>
                      <span aria-hidden="true">·</span>
                      <span>Before 2027</span>
                    </div>

                    <h1
                      id="page-title"
                      className="font-display font-semibold text-[#F4F4F5] tracking-tight leading-[1.08] text-balance"
                      style={{ fontSize: 'clamp(2.35rem, 4vw, 3.65rem)' }}
                    >
                      Start &amp; Finish Every Day With God in 2027
                    </h1>

                    <p className="mt-4 text-base sm:text-[17px] text-[#A1A1AA] leading-[1.65] tracking-[0.01em] max-w-2xl">
                      Amazing 2027 is a quiet, all-in-one daily tracker for
                      Bible reading, prayer, gratitude, and fasting. Built to
                      help you stay steady from morning to night—without noisy
                      feeds or guilt-driven streaks.
                    </p>
                  </div>

                  <WaitlistForm
                    firstNameInputRef={firstNameInputRef}
                    struggleGroupRef={struggleGroupRef}
                  />
                </div>

                <div className="lg:col-span-5 flex">
                  <div className="relative w-full min-h-[380px] lg:min-h-0 rounded-xl overflow-hidden border border-[#232730] bg-[#13161B]">
                    <EditorialImage
                      src={HERO_IMAGE}
                      alt="An open Bible, linen journal, and ceramic mug on a sunlit oak table by a morning window"
                      title="Morning Stillness"
                      className="w-full h-full lg:h-full object-cover brightness-90"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/60 to-transparent p-6 sm:p-7">
                      <p className="text-xs font-medium text-[#E5953B] mb-1">
                        Morning &amp; Evening Anchors
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-medium text-[#F4F4F5] leading-snug">
                        One quiet space for your first ten minutes and your last
                        ten minutes of the day.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Morning / Evening Rhythm Preview */}
          <RhythmPreview />

          {/* Four Pillars Asymmetric Bento Grid */}
          <section
            id="pillars"
            className="py-16 sm:py-24 border-t border-[#1D2129]"
            aria-labelledby="pillars-heading"
          >
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-medium text-[#E5953B] mb-2">
                  The Four Pillars · Designed as One Flow
                </p>
                <h2
                  id="pillars-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5] tracking-tight text-balance"
                >
                  Everything your daily walk needs, without the clutter
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Wide Feature 01 */}
                <article className="lg:col-span-2 bg-[#13161B] border border-[#232730] rounded-xl overflow-hidden flex flex-col">
                  <div className="aspect-video w-full bg-[#161A20] overflow-hidden">
                    <EditorialImage
                      src={SCRIPTURE_IMAGE}
                      alt="An open cloth-bound Scripture book resting on brushed limestone in calm morning window light"
                      title="01. Scripture"
                      className="w-full h-full object-cover brightness-90"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#71717A] mb-2">
                        01. Bible Reading · Unhurried Daily Rhythm
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-2">
                        Read the Word without fighting notifications
                      </h3>
                      <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed tracking-[0.01em]">
                        Open straight to today’s reading with one gentle
                        reflection line. No badges, no social noise, and no
                        cluttered tabs competing for your focus.
                      </p>
                    </div>
                  </div>
                </article>

                {/* Companion Card 02 */}
                <article className="lg:col-span-1 bg-[#13161B] border border-[#232730] rounded-xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] w-full bg-[#161A20] overflow-hidden">
                    <EditorialImage
                      src={GRATITUDE_IMAGE}
                      alt="Cream linen gratitude journal open on a travertine surface with a brass pen in warm sunlight"
                      title="02. Prayer & Gratitude"
                      className="w-full h-full object-cover brightness-90"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#71717A] mb-2">
                        02. Prayer &amp; Gratitude · Dawn &amp; Dusk
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-2">
                        Keep promises to pray, end the day thankful
                      </h3>
                      <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed tracking-[0.01em]">
                        Hold a living prayer list for the people you love in the
                        morning, and record three concrete gratitudes before
                        sleep.
                      </p>
                    </div>
                  </div>
                </article>

                {/* Companion Card 03 */}
                <article className="lg:col-span-1 bg-[#13161B] border border-[#232730] rounded-xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] w-full bg-[#161A20] overflow-hidden">
                    <EditorialImage
                      src={FASTING_IMAGE}
                      alt="Matte stoneware carafe and ceramic cup on dark slate in quiet evening light"
                      title="03. Fasting"
                      className="w-full h-full object-cover brightness-90"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#71717A] mb-2">
                        03. Fasting · Spiritual Clarity
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-2">
                        Fasting anchored in prayer, not diet metrics
                      </h3>
                      <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed tracking-[0.01em]">
                        Track your chosen fast alongside the Scripture and
                        intercession you set apart that time for.
                      </p>
                    </div>
                  </div>
                </article>

                {/* Wide Typographic Research Card 04 */}
                <article
                  id="research"
                  className="lg:col-span-2 bg-[#111916] text-[#F4F4F5] border border-[#23322B] rounded-xl p-6 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#E5953B] mb-3">
                      04. Built With Early Members · Shaping 2027 Together
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5] leading-tight text-balance mb-4">
                      Tell us where consistency breaks down for you
                    </h3>
                    <p className="text-base text-[#B8C4BC] leading-relaxed tracking-[0.01em] max-w-2xl">
                      Most New Year habits fade by week three because tools
                      treat spiritual practices like cold checklists. When you
                      pick the #1 area you struggle to stay consistent with—Bible
                      Reading, Prayer, Fasting, Fitness, or Other—we build
                      Amazing 2027 directly around solving that friction first.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#23322B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-[#A7B8AE]">
                      <span>Early access cohort</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>Invites sent before January 1, 2027</span>
                    </div>
                    <button
                      type="button"
                      onClick={focusResearchQuestion}
                      className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#0B0D10] bg-[#E5953B] hover:bg-[#F0A550] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                    >
                      <span>Pick Your #1 Focus</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-[#1D2129] bg-[#0B0D10] py-10">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-display text-xl font-semibold text-[#F4F4F5]">
                Amazing 2027
              </p>
              <p className="text-xs text-[#71717A] mt-1">
                Bible reading, prayer, gratitude, and fasting · Built to start
                and finish your day with God.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A1A1AA]">
              <a
                href="#waitlist-form"
                onClick={(e) => {
                  e.preventDefault();
                  focusWaitlistForm();
                }}
                className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </a>
              <a
                href="#preview"
                className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                Daily Rhythm
              </a>
              <button
                type="button"
                onClick={() => setInsightsOpen(true)}
                className="text-[#A1A1AA] hover:text-[#F4F4F5] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
              >
                Founder Insights
              </button>
            </div>
          </div>
        </footer>

        <FounderInsightsDrawer
          isOpen={insightsOpen}
          onClose={() => setInsightsOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
