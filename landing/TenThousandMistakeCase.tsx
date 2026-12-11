import React, { useState, useEffect } from 'react';
import {
  Unlock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Clock,
  DollarSign,
  TrendingUp,
  HelpCircle,
  Send,
  Lightbulb
} from 'lucide-react';

type OptionKey = 'A' | 'B' | 'C' | 'D';

interface CaseOption {
  key: OptionKey;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

const CASE_OPTIONS: CaseOption[] = [
  {
    key: 'A',
    text: 'Build Feature X first, then Feature Y — it earns $10,000 in the first 3 months, beating Y-first.',
    isCorrect: false,
    feedback:
      'If you build X first (Months 1–2), you earn $0 for two months and $10,000 in Month 3 ($10,000 total).'
  },
  {
    key: 'B',
    text: 'Build Feature Y first, then Feature X — it earns $12,000 in the first 3 months ($2,000 more).',
    isCorrect: true,
    feedback:
      "Building Y in Month 1 lets it earn $6,000 in Month 2 and $6,000 in Month 3 while X is being built ($12,000 total). From Month 4 onward, both are live ($16,000/mo) in either order—so Y-first puts you $2,000 ahead permanently. Using WSJF (Value / Duration), Y yields $6,000 per build-month vs. X's $5,000 per build-month."
  },
  {
    key: 'C',
    text: "Order doesn't matter — both sequences earn $16,000 by the end of Month 3.",
    isCorrect: false,
    feedback:
      '$16,000/month only begins in Month 4 once both features are live. During Months 1–3, sequencing determines how early revenue starts compounding.'
  },
  {
    key: 'D',
    text: 'Build Feature X first because it has a higher revenue return per month of engineering effort.',
    isCorrect: false,
    feedback:
      'Divide monthly value by build duration: Feature X is $10,000 / 2 = $5,000 per build-month, whereas Feature Y is $6,000 / 1 = $6,000 per build-month.'
  }
];

const CORRECT_OPTION: OptionKey = 'B';

const STORAGE_KEY = 'pmx_10k_mistake_submission_v1';

interface SavedSubmission {
  selectedOption: OptionKey;
  reasoning: string;
  submittedAt: string;
}

export function TenThousandMistakeCase() {
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [reasoning, setReasoning] = useState('');
  const [submitted, setSubmitted] = useState<SavedSubmission | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedSubmission;
        if (parsed && parsed.selectedOption) {
          setSubmitted(parsed);
          setSelectedOption(parsed.selectedOption);
          setReasoning(parsed.reasoning || '');
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOption) return;

    const payload: SavedSubmission = {
      selectedOption,
      reasoning: reasoning.trim(),
      submittedAt: new Date().toISOString()
    };

    setSubmitted(payload);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSelectedOption(null);
    setReasoning('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Case Header & Scenario Card ── */}
      <div className="bg-white rounded-2xl border-[3px] border-[#141413] p-6 sm:p-8 shadow-[4px_4px_0px_0px_#141413] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-[#FEF08A] text-[#141413] font-mono text-[11px] font-black uppercase px-3 py-1 rounded-full border-2 border-[#141413] shadow-[1.5px_1.5px_0px_0px_#141413]">
              PRODUCT PRIORITIZATION • SEQUENCING
            </span>
            <span className="bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-black uppercase px-3 py-1 rounded-full border-2 border-[#141413] shadow-[1.5px_1.5px_0px_0px_#141413]">
              Difficulty: Easy – Medium
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 font-mono text-[11px] font-bold px-3 py-1 rounded-full border-2 border-[#141413]">
            <Unlock className="w-3.5 h-3.5 text-emerald-700" />
            <span>Explanation Unlocked</span>
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#141413]">
            The $10,000 Mistake
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Read the scenario carefully, evaluate the numbers, and lock in your decision.
          </p>
        </div>

        {/* Scenario Box */}
        <div className="bg-[#FFFDF5] rounded-2xl border-2 border-[#141413] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-[#141413]">
            <TrendingUp className="w-4 h-4 text-[#188ab2]" />
            <span>Scenario</span>
          </div>

          <p className="text-sm sm:text-base text-[#141413] leading-relaxed font-medium">
            You have one engineering squad and two features to build sequentially (they cannot be built in parallel):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border-2 border-[#141413] p-4 shadow-[2.5px_2.5px_0px_0px_#141413] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-base text-[#141413]">Feature X</span>
                <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded bg-[#FEF08A] border border-[#141413]">
                  Checkout Redesign
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                <DollarSign className="w-4 h-4 shrink-0" />
                <span>Earns $10,000/month once live</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Takes 2 months to build</span>
              </div>
            </div>

            <div className="bg-white rounded-xl border-2 border-[#141413] p-4 shadow-[2.5px_2.5px_0px_0px_#141413] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-base text-[#141413]">Feature Y</span>
                <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded bg-[#E0F2FE] border border-[#141413]">
                  Onboarding Nudge
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                <DollarSign className="w-4 h-4 shrink-0" />
                <span>Earns $6,000/month once live</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Takes 1 month to build</span>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#141413] leading-relaxed font-medium pt-1">
            By Month 4, both features will be live regardless of the order you choose. Your CEO wants{' '}
            <span className="font-black underline decoration-[#FEF08A] decoration-4 underline-offset-2">
              Feature X first
            </span>{' '}
            because it makes nearly double the monthly revenue.
          </p>
        </div>
      </div>

      {/* ── Question & Options Card ── */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border-[3px] border-[#141413] p-6 sm:p-8 shadow-[4px_4px_0px_0px_#141413] space-y-6"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-[#188ab2]">
            <HelpCircle className="w-4 h-4" />
            <span>Your Decision</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-[#141413]">
            Which build order maximizes total revenue over the first 3 months, and why?
          </h2>
        </div>

        <div className="space-y-3">
          {CASE_OPTIONS.map((opt) => {
            const isSelected = selectedOption === opt.key;
            const isDisabled = Boolean(submitted);
            const showResult = Boolean(submitted);

            let cardClasses = 'bg-white hover:bg-[#FFFDF5] shadow-[1.5px_1.5px_0px_0px_#141413]';
            let badgeClasses = 'bg-white text-[#141413]';

            if (showResult) {
              if (opt.isCorrect) {
                cardClasses = 'bg-emerald-50 shadow-[3px_3px_0px_0px_#141413]';
                badgeClasses = 'bg-emerald-600 text-white';
              } else if (isSelected) {
                cardClasses = 'bg-rose-50 shadow-[2px_2px_0px_0px_#141413]';
                badgeClasses = 'bg-rose-600 text-white';
              } else {
                cardClasses = 'bg-white opacity-75';
              }
            } else if (isSelected) {
              cardClasses = 'bg-[#FEF08A] shadow-[3px_3px_0px_0px_#141413] translate-x-[-1px] translate-y-[-1px]';
              badgeClasses = 'bg-[#141413] text-white';
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={isDisabled}
                onClick={() => setSelectedOption(opt.key)}
                className={`w-full text-left p-4 rounded-xl border-2 border-[#141413] transition-all flex items-start gap-3.5 ${cardClasses} ${
                  isDisabled ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg border-2 border-[#141413] font-mono font-black text-sm flex items-center justify-center shrink-0 ${badgeClasses}`}
                >
                  {opt.key}
                </span>
                <span className="text-sm sm:text-base font-bold text-[#141413] leading-snug pt-0.5 flex-1">
                  {opt.text}
                </span>
                {showResult && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {showResult && !opt.isCorrect && isSelected && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {!submitted && (
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-mono font-black uppercase tracking-wider text-slate-600">
              Optional: Jot down your reasoning / math
            </label>
            <textarea
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
              rows={3}
              placeholder="e.g., Month 1: ..., Month 2: ..., Month 3: ..."
              className="w-full rounded-xl border-2 border-[#141413] bg-[#FFFDF5] p-3.5 text-sm font-medium text-[#141413] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#188ab2]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-500 font-medium">
                Select an option above to reveal the full explanation.
              </p>
              <button
                type="submit"
                disabled={!selectedOption}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#141413] bg-[#188ab2] hover:bg-[#147496] disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm shadow-[3px_3px_0px_0px_#141413] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span>Submit &amp; Reveal Explanation</span>
              </button>
            </div>
          </div>
        )}

        {submitted && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#141413]/20">
            {submitted.selectedOption === CORRECT_OPTION ? (
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Correct! Option B maximizes 3-month revenue ($12,000).</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm font-bold text-rose-700">
                <XCircle className="w-5 h-5 shrink-0" />
                <span>
                  You picked Option {submitted.selectedOption} — Option {CORRECT_OPTION} is correct.
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-[#141413] bg-white hover:bg-[#FEF08A] text-xs font-black text-[#141413] shadow-[2px_2px_0px_0px_#141413] cursor-pointer transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          </div>
        )}
      </form>

      {/* ── Unlocked Feedback / Explanation Card ── */}
      {submitted ? (
        <div className="bg-[#FFFDF5] rounded-2xl border-[3px] border-[#141413] p-6 sm:p-8 shadow-[4px_4px_0px_0px_#141413] space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl border-2 border-[#141413] bg-[#FEF08A] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#141413]">
              <Lightbulb className="w-5 h-5 text-[#141413]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#141413]">
                Feedback &amp; Explanation
              </h3>
              <p className="text-xs font-mono font-bold uppercase text-slate-500">
                WSJF &amp; Sequencing Breakdown
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {CASE_OPTIONS.map((opt) => (
              <div
                key={opt.key}
                className={`p-4 rounded-xl border-2 border-[#141413] ${
                  opt.isCorrect ? 'bg-emerald-50' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-xs font-mono font-black uppercase px-2 py-0.5 rounded border border-[#141413] ${
                      opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-[#141413]'
                    }`}
                  >
                    {opt.key} ({opt.isCorrect ? 'Correct' : 'Incorrect'})
                  </span>
                </div>
                <p className="text-sm text-[#141413] font-medium leading-relaxed">
                  {opt.feedback}
                </p>
              </div>
            ))}
          </div>

          {submitted.reasoning && (
            <div className="p-3.5 rounded-xl bg-white border-2 border-[#141413]/20 text-xs text-slate-700">
              <span className="font-mono font-black uppercase text-[10px] text-slate-400 block mb-1">
                Your Saved Notes
              </span>
              {submitted.reasoning}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#FFFDF5] rounded-2xl border-[3px] border-[#141413] p-6 sm:p-8 shadow-[4px_4px_0px_0px_#141413]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl border-2 border-[#141413] bg-[#FEF08A] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#141413]">
              <Lightbulb className="w-6 h-6 text-[#141413]" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-[#141413]">
                Explanation Ready
              </h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Select an option above and click <span className="font-bold text-[#141413]">Submit &amp; Reveal Explanation</span> to see the full breakdown for all four choices.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
