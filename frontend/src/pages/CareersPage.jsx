import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import CareerCard from '../components/CareerCard';
import { CareerGridSkeleton } from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatInterestTag } from '../utils/formatters';

export default function CareersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isBookmarked, toggleBookmark } = useAuth();
  const navigate = useNavigate();

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [industry, setIndustry] = useState(searchParams.get('industry') || 'all');
  const [interest, setInterest] = useState(searchParams.get('interest') || 'all');
  const [educationStage, setEducationStage] = useState(
    searchParams.get('education_stage') || 'all'
  );
  const [sort, setSort] = useState(searchParams.get('sort') || 'recommended');

  const [careers, setCareers] = useState([]);
  const [filters, setFilters] = useState({
    industries: [],
    interests: [],
    education_stages: ['Class 10', 'Class 12', 'UG']
  });
  const [hasAssessment, setHasAssessment] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookmarkBusyId, setBookmarkBusyId] = useState(null);
  const [authPrompt, setAuthPrompt] = useState('');

  // Sync URL query params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (industry !== 'all') params.set('industry', industry);
    if (interest !== 'all') params.set('interest', interest);
    if (educationStage !== 'all') params.set('education_stage', educationStage);
    if (sort !== 'recommended') params.set('sort', sort);
    setSearchParams(params, { replace: true });
  }, [q, industry, interest, educationStage, sort, setSearchParams]);

  // Fetch careers whenever filters or user auth changes
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      setError('');
      const qs = new URLSearchParams();
      if (q.trim()) qs.set('q', q.trim());
      if (industry !== 'all') qs.set('industry', industry);
      if (interest !== 'all') qs.set('interest', interest);
      if (educationStage !== 'all') qs.set('education_stage', educationStage);
      if (sort !== 'recommended') qs.set('sort', sort);

      apiRequest(`/careers?${qs.toString()}`)
        .then((data) => {
          if (!active) return;
          setCareers(data.careers || []);
          if (data.filters) setFilters(data.filters);
          setHasAssessment(Boolean(data.has_assessment));
        })
        .catch((err) => {
          if (active) setError(err.message || 'Unable to load careers right now.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [q, industry, interest, educationStage, sort, user?._id]);

  const clearFilters = () => {
    setQ('');
    setIndustry('all');
    setInterest('all');
    setEducationStage('all');
    setSort('recommended');
  };

  const handleToggleBookmark = async (careerId) => {
    if (!user) {
      setAuthPrompt('Please sign in to bookmark careers to your personal dashboard.');
      return;
    }
    setBookmarkBusyId(careerId);
    try {
      await toggleBookmark(careerId);
    } catch (err) {
      setError(err.message || 'Could not update bookmark.');
    } finally {
      setBookmarkBusyId(null);
    }
  };

  const hasActiveFilters =
    q.trim() || industry !== 'all' || interest !== 'all' || educationStage !== 'all';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Explore Careers
          </h1>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            Search and filter across careers, check required skills, Indian education pathways, and
            openings.
          </p>
        </div>

        {!hasAssessment ? (
          <Link
            to="/assessment"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
          >
            <Sparkles className="h-4 w-4" />
            Take Quiz to Personalize Ranking
          </Link>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
            <Sparkles className="h-4 w-4" />
            Cards pre-ranked from your Career Quiz!
          </div>
        )}
      </div>

      {authPrompt && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
          <span>{authPrompt}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setAuthPrompt('')}
              aria-label="Dismiss notice"
              className="p-1 text-blue-700 dark:text-blue-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <SlidersHorizontal className="h-4 w-4" />
          Search &amp; Filters
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {/* Keyword Search */}
          <div className="relative lg:col-span-2">
            <label htmlFor="career-keyword" className="sr-only">
              Search keyword
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="career-keyword"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search career title, keyword, or tag..."
              className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {/* Industry Filter */}
          <div>
            <label htmlFor="filter-industry" className="sr-only">
              Filter by industry
            </label>
            <select
              id="filter-industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Industries</option>
              {filters.industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          {/* Interest Area Filter */}
          <div>
            <label htmlFor="filter-interest" className="sr-only">
              Filter by interest area
            </label>
            <select
              id="filter-interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Interest Areas</option>
              {filters.interests.map((tag) => (
                <option key={tag} value={tag}>
                  {formatInterestTag(tag)}
                </option>
              ))}
            </select>
          </div>

          {/* Education Stage Filter */}
          <div>
            <label htmlFor="filter-stage" className="sr-only">
              Filter by education stage
            </label>
            <select
              id="filter-stage"
              value={educationStage}
              onChange={(e) => setEducationStage(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Education Stages</option>
              {filters.education_stages.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Showing {careers.length} {careers.length === 1 ? 'career' : 'careers'}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="sort-careers" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sort by:
              </label>
              <select
                id="sort-careers"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-9 rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="recommended">
                  {hasAssessment ? 'Best Quiz Match' : 'Most Popular'}
                </option>
                <option value="popular">Most Viewed</option>
                <option value="title">Name (A–Z)</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <X className="h-3.5 w-3.5" />
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-8">
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <CareerGridSkeleton count={6} />
        ) : careers.length === 0 ? (
          <EmptyState
            title="No matching careers found"
            description="Try removing one of your filters or searching with a broader keyword like 'Engineer', 'Health', or 'Design'."
            actionLabel="Show All Careers"
            onAction={clearFilters}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {careers.map((career) => (
              <CareerCard
                key={career._id}
                career={career}
                bookmarked={isBookmarked(career._id)}
                onToggleBookmark={handleToggleBookmark}
                bookmarkBusy={bookmarkBusyId === career._id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
