import { useState } from 'react';
import { Check, Coffee, RotateCcw, Share2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QUIZ_PROFILES, QUIZ_QUESTIONS } from '../data/coffeeJourneyData';
import { Link, usePageMeta } from '../lib/router';
import { QuizOption, QuizProfile } from '../types/site';

export function CoffeeLoversCornerPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, QuizOption>>({});
  const [showReaction, setShowReaction] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  usePageMeta({
    title: "Coffee Lover's Corner – A Little Coffee. A Lot of Personality. | DAYBREAK SOCIAL",
    description:
      'Answer 12 playful questions about coffee habits, late-night plans, and ₹300 lattes to discover your DAYBREAK SOCIAL coffee personality.',
  });

  const isCompleted = currentIndex >= QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[Math.min(currentIndex, QUIZ_QUESTIONS.length - 1)];
  const selectedForCurrent = answers[currentQuestion.id];
  const progressPercent = isCompleted
    ? 100
    : ((currentIndex + (showReaction ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (option: QuizOption) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
    setShowReaction(true);
  };

  const handleNext = () => {
    setShowReaction(false);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowReaction(false);
    setCopiedShare(false);
  };

  const computeResultProfile = (): QuizProfile => {
    const counts: Record<QuizProfile['id'], number> = {
      sunlit: 0,
      philosopher: 0,
      connector: 0,
      optimist: 0,
      creative: 0,
    };
    Object.values(answers).forEach((ans) => {
      counts[ans.trait] += 1;
    });
    const topTrait = (Object.keys(counts) as QuizProfile['id'][]).sort(
      (a, b) => counts[b] - counts[a]
    )[0];
    return QUIZ_PROFILES[topTrait];
  };

  const resultProfile = isCompleted ? computeResultProfile() : null;

  const handleShareResult = async () => {
    if (!resultProfile) return;
    const text = `I got "${resultProfile.title}" on the DAYBREAK SOCIAL Coffee Lover's Corner quiz! (${resultProfile.subtitle}) — ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 3000);
    } catch {
      setCopiedShare(true);
    }
  };

  return (
    <div className="min-h-[82vh] bg-[#F6F0E6] py-14 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center space-y-3 mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
            Coffee Lover&apos;s Corner
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-5xl">
            A LITTLE COFFEE. A LOT OF PERSONALITY.
          </h1>
          <p className="text-base text-[#202A35]/80">
            Because everyone has a coffee story.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-[#202A35]/70">
            <span>
              {isCompleted
                ? 'Quiz Complete · Your Coffee Persona'
                : `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>
            <span className="font-mono tabular-nums">{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE1D3]">
            <div
              className="h-full bg-[#E56A4F] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Interactive Card */}
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 sm:p-10"
            >
              <h2 className="font-display text-2xl font-semibold leading-snug text-[#202A35] sm:text-3xl">
                {currentQuestion.question}
              </h2>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedForCurrent?.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      className={`flex w-full min-h-[52px] items-center justify-between rounded-xl border px-5 py-3.5 text-left text-sm sm:text-base transition-colors ${
                        isSelected
                          ? 'border-[#202A35] bg-[#F4D66D] font-semibold text-[#202A35]'
                          : 'border-[#202A35]/15 bg-[#F6F0E6]/60 text-[#202A35]/85 hover:border-[#202A35]/40 hover:bg-[#F6F0E6]'
                      }`}
                    >
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {showReaction && selectedForCurrent && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex flex-col gap-4 rounded-xl border border-[#9BAA8A]/45 bg-[#9BAA8A]/20 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="text-sm font-medium text-[#202A35]">
                    {selectedForCurrent.reaction}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-lg bg-[#202A35] px-5 py-2.5 text-xs font-semibold text-[#F4D66D] whitespace-nowrap shrink-0 hover:bg-[#E56A4F] hover:text-white transition-colors"
                  >
                    {currentIndex === QUIZ_QUESTIONS.length - 1
                      ? 'Reveal My Personality'
                      : 'Next Question →'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            resultProfile && (
              <motion.div
                key="result-card"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-[#202A35]/15 bg-[#FBF8F3] p-8 sm:p-10 space-y-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C84D33] uppercase">
                  <Coffee className="w-4 h-4" />
                  <span>Your Daybreak Social Coffee Persona</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-semibold text-[#202A35] sm:text-4xl">
                    {resultProfile.title}
                  </h2>
                  <p className="text-sm font-medium text-[#C84D33]">{resultProfile.subtitle}</p>
                </div>

                <p className="text-base leading-relaxed text-[#202A35]/85">
                  {resultProfile.description}
                </p>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#202A35]/10 bg-[#F6F0E6] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-[#202A35]/60">Suggested Drink Match</p>
                    <p className="mt-1 font-display text-base font-semibold text-[#202A35]">
                      {resultProfile.proposedDrinkMatch}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#202A35]/60">Ideal Table Pairing</p>
                    <p className="mt-1 font-display text-base font-semibold text-[#202A35]">
                      {resultProfile.pairingSuggestion}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleShareResult}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F4D66D] px-5 py-2 text-xs font-semibold text-[#202A35] hover:bg-[#202A35] hover:text-[#F4D66D] transition-colors"
                  >
                    {copiedShare ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                    <span>{copiedShare ? 'Copied Share Summary!' : 'Share My Result'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#202A35]/20 px-4 py-2 text-xs font-semibold text-[#202A35] hover:bg-[#EAE1D3] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Restart Quiz</span>
                  </button>

                  <Link
                    to="/menu"
                    className="ml-auto text-xs font-semibold text-[#C84D33] underline underline-offset-4"
                  >
                    Explore Proposed Menu →
                  </Link>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
