import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Layers,
  MapPin,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import SkillGapWidget from '../components/SkillGapWidget';
import { formatInterestTag } from '../utils/formatters';

const TABS = [
  { id: 'overview', label: '1. Overview' },
  { id: 'skills', label: '2. Skills Required' },
  { id: 'pathways', label: '3. Education Pathways' },
  { id: 'opportunities', label: '4. Opportunities' }
];

export default function CareerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isBookmarked, toggleBookmark, hasSkill, toggleSkill } = useAuth();

  const [activeTab, setActiveTab] = useState('overview');
  const [career, setCareer] = useState(null);
  const [pathways, setPathways] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [localSkillIds, setLocalSkillIds] = useState([]);
  const [busySkillId, setBusySkillId] = useState(null);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);

  const [stageFilter, setStageFilter] = useState('all');
  const [oppTypeFilter, setOppTypeFilter] = useState('all');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    apiRequest(`/careers/${id}`)
      .then((data) => {
        if (!active) return;
        setCareer(data.career);
        setPathways(data.pathways || []);
        setOpportunities(data.opportunities || []);
        setResources(data.resources || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load career details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleToggleBookmark = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setBookmarkBusy(true);
    try {
      await toggleBookmark(career._id);
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleToggleSkill = async (skillId) => {
    if (!user) {
      setLocalSkillIds((prev) =>
        prev.includes(skillId) ? prev.filter((x) => x !== skillId) : [...prev, skillId]
      );
      return;
    }
    setBusySkillId(skillId);
    try {
      await toggleSkill(skillId);
    } finally {
      setBusySkillId(null);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading career guide, skills, pathways & openings..." />;
  }

  if (error || !career) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Career not found"
          description={error || 'This career may have been removed or the link is incorrect.'}
          actionLabel="Back to Explore Careers"
          onAction={() => navigate('/careers')}
        />
      </div>
    );
  }

  const bookmarked = isBookmarked(career._id);
  const filteredPathways =
    stageFilter === 'all'
      ? pathways
      : pathways.filter((p) => p.education_stage === stageFilter);

  const filteredOpportunities =
    oppTypeFilter === 'all'
      ? opportunities
      : opportunities.filter((o) => o.type === oppTypeFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/careers"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore Careers
        </Link>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Continuous Flow: Career → Skills &amp; Resources → Education Pathways → Opportunities
        </span>
      </div>

      {/* Career Hero Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                {career.industry}
              </span>
              {career.match_percentage !== null && career.match_percentage !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {career.match_percentage}% Quiz Match
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
              {career.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {career.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleBookmark}
            disabled={bookmarkBusy}
            className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition ${
              bookmarked
                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
            {bookmarked ? 'Saved to Bookmarks' : 'Bookmark Career'}
          </button>
        </div>

        {/* Key Snapshot Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <IndianRupee className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Typical Salary in India
            </div>
            <div className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
              {career.salary_range}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Growth Outlook
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
              {career.growth_outlook}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <Layers className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              Portal Coverage
            </div>
            <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
              {(career.skills || []).length} skills • {resources.length} resources •{' '}
              {pathways.length} pathways • {opportunities.length} openings
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div
        className="mt-6 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        role="tablist"
        aria-label="Career Details Sections"
      >
        {TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                selected
                  ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Daily Responsibilities
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  What a typical day looks like in this role:
                </p>
                <ul className="mt-4 space-y-3">
                  {(career.daily_responsibilities || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="space-y-6">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Work Environment
                    </h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {career.work_environment}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Matching Interest Areas
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(career.interest_tags || []).map((tag) => (
                      <Link
                        key={tag}
                        to={`/careers?interest=${encodeURIComponent(tag)}`}
                        className="rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        {formatInterestTag(tag)}
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
              >
                Next: Check Skills Required
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-6">
            <SkillGapWidget
              skills={career.skills || []}
              resources={resources}
              careerTitle={career.title}
              user={user}
              hasSkillFn={hasSkill}
              localSkillIds={localSkillIds}
              onToggleSkill={handleToggleSkill}
              busySkillId={busySkillId}
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('pathways')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
              >
                Next: See Education Pathways
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'pathways' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Indian Education Pathways
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Degrees, diplomas, and entrance exams for Class 10, Class 12 &amp; UG students.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'Class 10', 'Class 12', 'UG'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStageFilter(st)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                      stageFilter === st
                        ? 'bg-blue-700 text-white dark:bg-blue-600'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {st === 'all' ? 'All Stages' : st}
                  </button>
                ))}
              </div>
            </div>

            {filteredPathways.length === 0 ? (
              <EmptyState
                icon={GraduationCap}
                title="No pathways for this stage filter"
                description="Switch to All Stages to view every education route for this career."
                actionLabel="Show All Stages"
                onAction={() => setStageFilter('all')}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filteredPathways.map((pathway) => {
                  const matchesUserStage =
                    user && user.education_stage === pathway.education_stage;
                  return (
                    <article
                      key={pathway._id}
                      className={`rounded-2xl border bg-white p-6 shadow-sm dark:bg-slate-900 ${
                        matchesUserStage
                          ? 'border-emerald-400 ring-1 ring-emerald-400/40 dark:border-emerald-700'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                            Starts at: {pathway.education_stage}
                          </span>
                          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {pathway.type}
                          </span>
                        </div>
                        {matchesUserStage && (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                            Fits your stage
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
                        {pathway.name}
                      </h3>

                      <dl className="mt-4 space-y-2.5 text-sm">
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                          <div>
                            <dt className="font-bold text-slate-700 dark:text-slate-200">
                              Duration:
                            </dt>
                            <dd className="text-slate-600 dark:text-slate-300">
                              {pathway.duration}
                            </dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          <div>
                            <dt className="font-bold text-slate-700 dark:text-slate-200">
                              Entrance Requirements:
                            </dt>
                            <dd className="text-slate-600 dark:text-slate-300">
                              {pathway.entrance_requirements}
                            </dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <div>
                            <dt className="font-bold text-slate-700 dark:text-slate-200">
                              Where Available:
                            </dt>
                            <dd className="text-slate-600 dark:text-slate-300">
                              {pathway.region_availability}
                            </dd>
                          </div>
                        </div>
                      </dl>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('opportunities')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
              >
                Next: View Live Opportunities
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Approved Jobs &amp; Internships
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Admin-verified opportunities to help you apply with confidence.
                </p>
              </div>
              <div className="flex gap-2">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'internship', label: 'Internships' },
                  { id: 'job', label: 'Jobs' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOppTypeFilter(opt.id)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                      oppTypeFilter === opt.id
                        ? 'bg-blue-700 text-white dark:bg-blue-600'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredOpportunities.length === 0 ? (
              <EmptyState
                icon={Briefcase}
                title="No approved opportunities match this filter"
                description="Try switching between Internships and Jobs, or explore live listings on the National Career Service portal."
                actionLabel="Show All Types"
                onAction={() => setOppTypeFilter('all')}
              />
            ) : (
              <div className="space-y-4">
                {filteredOpportunities.map((opp) => (
                  <article
                    key={opp._id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                            opp.type === 'internship'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          }`}
                        >
                          {opp.type}
                        </span>
                        {opp.source === 'ncs_api' && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                            NCS Portal Listing
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 text-lg font-extrabold text-slate-900 dark:text-white">
                        {opp.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {opp.company}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {opp.location}
                        </span>
                        {opp.stipend_or_salary && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                            <IndianRupee className="h-3.5 w-3.5" />
                            {opp.stipend_or_salary}
                          </span>
                        )}
                      </div>
                    </div>

                    <a
                      href={opp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      Apply / View
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </article>
                ))}
              </div>
            )}

            {/* Next Step NCS Card */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center dark:border-amber-900/60 dark:bg-amber-950/30">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Looking for more verified jobs across India?
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  Visit the Government of India’s National Career Service (ncs.gov.in) for
                  regional employment exchanges, apprenticeships, and career counseling.
                </p>
              </div>
              <a
                href="https://www.ncs.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
              >
                Open ncs.gov.in
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
