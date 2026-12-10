import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Bookmark,
  LogIn
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { formatInterestTag } from '../utils/formatters';

export default function AssessmentPage() {
  const { user, toggleBookmark, isBookmarked } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest('/assessments/questions')
      .then((data) => {
        if (active) setQuestions(data.questions || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load quiz questions.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const currentSelected = currentQuestion ? selectedAnswers[currentQuestion.id] : null;
  const progressPct =
    totalQuestions > 0 ? Math.round(((currentIndex + 1) / totalQuestions) * 100) : 0;

  const handleChooseOption = (option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option
    }));
  };

  const handleNext = () => {
    if (!currentSelected) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(selectedAnswers).length < totalQuestions) return;
    setSubmitting(true);
    setError('');

    const payload = questions.map((q) => ({
      question_id: q.id,
      selected_option_id: selectedAnswers[q.id].id,
      selected_option: selectedAnswers[q.id].label
    }));

    try {
      if (user) {
        const data = await apiRequest('/assessments', {
          method: 'POST',
          body: JSON.stringify({ responses: payload })
        });
        setResults(data.assessment?.ranked_careers || []);
        setSavedNotice(true);
      } else {
        const data = await apiRequest('/assessments/preview', {
          method: 'POST',
          body: JSON.stringify({ responses: payload })
        });
        sessionStorage.setItem('cgp_pending_assessment', JSON.stringify(payload));
        setResults(data.ranked_careers || []);
        setSavedNotice(false);
      }
    } catch (err) {
      setError(err.message || 'Could not compute your career matches. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetake = () => {
    setResults(null);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSavedNotice(false);
    setError('');
  };

  if (loading) {
    return <LoadingSpinner label="Preparing your 12-question Career Quiz..." />;
  }

  if (error && questions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      </div>
    );
  }

  // Results View
  if (results) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Your Top 5 Career Matches
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                Here are the careers that fit your interests best
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {savedNotice
                  ? 'Saved to your account! Your Career Explorer grid is now automatically pre-ranked for you.'
                  : 'Sign in or create a free account to save these matches to your dashboard.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </div>

          {!user && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/40">
              <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                Want to keep this result and track your skill gap? Your quiz answers will save automatically when you log in!
              </p>
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white hover:bg-amber-700"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In &amp; Save
                </Link>
                <Link
                  to="/register"
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-amber-400 bg-white px-4 py-2 text-sm font-bold text-amber-900 hover:bg-amber-100 dark:bg-slate-900 dark:text-amber-200"
                >
                  Register Free
                </Link>
              </div>
            </div>
          )}

          <div className="mt-8 space-y-4">
            {results.map((item, idx) => {
              const career = item.career_id;
              if (!career) return null;
              const bookmarked = isBookmarked(career._id);
              return (
                <div
                  key={career._id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-blue-700 px-2.5 py-1 text-xs font-extrabold text-white dark:bg-blue-600">
                          Rank #{idx + 1}
                        </span>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                          {career.industry}
                        </span>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                          {item.match_percentage}% Match
                        </span>
                      </div>

                      <h2 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
                        {career.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {career.description}
                      </p>

                      {Array.isArray(item.matched_tags) && item.matched_tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            Why it fits:
                          </span>
                          {item.matched_tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200"
                            >
                              {formatInterestTag(tag)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
                      <Link
                        to={`/careers/${career._id}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Explore Skills &amp; Path
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {user && (
                        <button
                          type="button"
                          onClick={() => toggleBookmark(career._id)}
                          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                            bookmarked
                              ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                          {bookmarked ? 'Saved' : 'Save Career'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
            <Link
              to="/careers"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 dark:bg-slate-800 dark:hover:bg-blue-600"
            >
              Explore All Careers (Pre-Ranked)
              <ArrowRight className="h-4 w-4" />
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Go to My Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // One-question-at-a-time Quiz View
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
            Self-Assessment Quiz
          </span>
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-300 dark:bg-blue-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {currentQuestion && (
          <div className="mt-7">
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
              {currentQuestion.question}
            </h1>
            {currentQuestion.helper && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {currentQuestion.helper}
              </p>
            )}

            <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
              {currentQuestion.options.map((option) => {
                const selected = currentSelected?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleChooseOption(option)}
                    className={`flex min-h-[60px] w-full items-center gap-3.5 rounded-xl border p-4 text-left text-base font-medium transition ${
                      selected
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-600/20 dark:border-blue-400 dark:bg-blue-950/50 dark:text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-100 dark:hover:border-blue-700'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                        selected
                          ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-400 dark:bg-blue-500'
                          : 'border-slate-400 dark:border-slate-500'
                      }`}
                    >
                      {selected && <CheckCircle2 className="h-4 w-4" />}
                    </span>
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!currentSelected}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Next Question
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!currentSelected || submitting}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <Sparkles className="h-4 w-4" />
              {submitting ? 'Calculating Matches...' : 'See My Top 5 Careers'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
