import { useState } from 'react';
import { Check, Moon, Sun } from 'lucide-react';

type DayPhase = 'morning' | 'evening';

const FAST_WINDOWS = [
  { id: 'dawn-dusk', label: 'Sunrise to Sunset', duration: '12h' },
  { id: '16-8', label: 'Evening to Noon', duration: '16h' },
  { id: '24h', label: 'Sabbath 24-Hour', duration: '24h' },
] as const;

export function RhythmPreview() {
  const [phase, setPhase] = useState<DayPhase>('morning');
  const [morningRead, setMorningRead] = useState(false);
  const [prayerChecks, setPrayerChecks] = useState<Record<string, boolean>>({
    family: true,
    clarity: false,
    neighbor: false,
  });
  const [fastWindow, setFastWindow] = useState<string>('dawn-dusk');
  const [gratitudeLines, setGratitudeLines] = useState([
    'Quiet ten minutes before the house woke up',
    'An unhurried conversation with an old friend',
    '',
  ]);
  const [eveningRestRead, setEveningRestRead] = useState(false);

  const togglePrayer = (key: string) => {
    setPrayerChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateGratitude = (index: number, value: string) => {
    setGratitudeLines((prev) =>
      prev.map((item, idx) => (idx === index ? value : item))
    );
  };

  return (
    <section
      id="preview"
      className="py-16 sm:py-24 border-t border-[#1D2129]"
      aria-labelledby="rhythm-heading"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#E5953B] mb-2">
              Daily Rhythm Preview · Morning &amp; Evening
            </p>
            <h2
              id="rhythm-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5] tracking-tight text-balance"
            >
              Built to start and finish your day with God
            </h2>
            <p className="text-base text-[#A1A1AA] leading-relaxed tracking-[0.01em] mt-3">
              Instead of juggling four separate apps, Amazing 2027 gathers your
              morning and evening moments into one calm, distraction-free space.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#13161B] border border-[#232730] rounded-lg self-start lg:self-auto shrink-0"
            role="tablist"
            aria-label="Daily rhythm phase"
          >
            <button
              type="button"
              role="tab"
              aria-selected={phase === 'morning'}
              onClick={() => setPhase('morning')}
              className={`min-h-[40px] px-4 py-2 flex items-center gap-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phase === 'morning'
                  ? 'bg-[#1E232B] text-[#F4F4F5]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-[#E5953B]" />
              <span>Start the Day</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={phase === 'evening'}
              onClick={() => setPhase('evening')}
              className={`min-h-[40px] px-4 py-2 flex items-center gap-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phase === 'evening'
                  ? 'bg-[#192620] text-[#F4F4F5]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Finish the Day</span>
            </button>
          </div>
        </div>

        <div
          className={`rounded-xl border transition-colors duration-200 p-6 sm:p-10 ${
            phase === 'morning'
              ? 'bg-[#13161B] border-[#232730] text-[#F4F4F5]'
              : 'bg-[#111916] border-[#23322B] text-[#F4F4F5]'
          }`}
        >
          {phase === 'morning' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 lg:pr-8 lg:border-r lg:border-[#232730] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-3">
                    <span>01. Morning Scripture</span>
                    <span aria-hidden="true">·</span>
                    <span>Psalm 143:8</span>
                  </div>
                  <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-[#F4F4F5] mb-4">
                    “Let the morning bring me word of your unfailing love, for I
                    have put my trust in you.”
                  </blockquote>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed tracking-[0.01em]">
                    One unhurried passage at dawn—no streaks shaming you, no
                    noisy community feeds.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#232730] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#71717A]">
                    Interactive preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setMorningRead((prev) => !prev)}
                    className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      morningRead
                        ? 'bg-[#1E5B3A] border-[#2E7D52] text-white'
                        : 'bg-[#0B0D10] border-[#262B36] text-[#F4F4F5] hover:border-[#E5953B]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{morningRead ? 'Passage Reflected' : 'Mark as Read'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#232730]">
                <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-3">
                  <span>02. Morning Prayer</span>
                  <span aria-hidden="true">·</span>
                  <span>3 Daily Intentions</span>
                </div>
                <p className="text-sm text-[#A1A1AA] mb-4 tracking-[0.01em]">
                  Carry people and decisions intentionally into your workday:
                </p>
                <div className="space-y-2.5">
                  {[
                    {
                      key: 'family',
                      label: 'Peace and patience at the breakfast table',
                    },
                    {
                      key: 'clarity',
                      label: 'Wisdom for today’s hardest conversation',
                    },
                    {
                      key: 'neighbor',
                      label: 'Grace for a friend going through quiet grief',
                    },
                  ].map((item) => {
                    const checked = Boolean(prayerChecks[item.key]);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => togglePrayer(item.key)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 flex items-center gap-3 text-left text-sm rounded-lg border border-[#262B36] hover:border-[#E5953B]/60 bg-[#0B0D10] transition-colors cursor-pointer"
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#E5953B] border-[#E5953B] text-[#0B0D10]'
                              : 'bg-transparent border-[#3F4654]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={2.75} />}
                        </span>
                        <span
                          className={
                            checked
                              ? 'text-[#71717A] line-through'
                              : 'text-[#F4F4F5]'
                          }
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-3">
                    <span>03. Fasting Rhythm</span>
                    <span aria-hidden="true">·</span>
                    <span>Optional Anchor</span>
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed tracking-[0.01em] mb-4">
                    Set a gentle fasting window with a prayer anchor rather than
                    fitness-app obsession.
                  </p>
                  <div className="space-y-2">
                    {FAST_WINDOWS.map((option) => {
                      const active = fastWindow === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setFastWindow(option.id)}
                          className={`w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E5953B]/15 border-[#E5953B] text-[#FDE68A]'
                              : 'bg-[#0B0D10] border-[#262B36] text-[#A1A1AA] hover:text-[#F4F4F5]'
                          }`}
                        >
                          <span>{option.label}</span>
                          <span className="font-mono tabular-nums">
                            {option.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="text-xs text-[#71717A] mt-5 pt-4 border-t border-[#232730]">
                  Active rhythm:{' '}
                  <span className="font-medium text-[#F4F4F5]">
                    {FAST_WINDOWS.find((w) => w.id === fastWindow)?.label}
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[#23322B]">
                <div className="flex items-center gap-2 text-xs text-[#A7B8AE] mb-3">
                  <span>01. Evening Gratitude</span>
                  <span aria-hidden="true">·</span>
                  <span>Three Quiet Gifts</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F4F4F5] mb-3">
                  Name what gave life today before you rest
                </h3>
                <p className="text-sm text-[#B8C4BC] leading-relaxed tracking-[0.01em] mb-5">
                  Try typing a third line below to preview how unhurried evening
                  gratitude feels:
                </p>
                <div className="space-y-3">
                  {gratitudeLines.map((line, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#E5953B] w-5 shrink-0">
                        0{index + 1}.
                      </span>
                      <input
                        type="text"
                        value={line}
                        onChange={(e) => updateGratitude(index, e.target.value)}
                        aria-label={`Gratitude line ${index + 1}`}
                        placeholder="Add one simple gift from today..."
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-[#6B7E73] bg-[#0B100E] border border-[#23322B] rounded-lg focus:outline-none focus:border-[#E5953B]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A7B8AE] mb-3">
                    <span>02. Nighttime Examen &amp; Word</span>
                    <span aria-hidden="true">·</span>
                    <span>Psalm 4:8</span>
                  </div>
                  <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-[#F4F4F5] mb-4">
                    “In peace I will lie down and sleep, for you alone, Lord,
                    make me dwell in safety.”
                  </blockquote>
                  <p className="text-sm text-[#B8C4BC] leading-relaxed tracking-[0.01em]">
                    Close your fast, release unfinished worries into prayer, and
                    end the night without reaching for an endless scroll.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#23322B] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#A7B8AE]">
                    Evening closing preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setEveningRestRead((prev) => !prev)}
                    className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      eveningRestRead
                        ? 'bg-[#E5953B] border-[#E5953B] text-[#0B0D10]'
                        : 'bg-[#0B100E] border-[#2C3E35] text-[#F4F4F5] hover:border-[#E5953B]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {eveningRestRead ? 'Day Closed in Peace' : 'Close the Day'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
