import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Compass,
  GraduationCap,
  Sparkles,
  Trash2,
  ArrowRight,
  Clock,
  Layers,
  PlayCircle
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ResourceCard from '../components/ResourceCard';

export default function DashboardPage() {
  const { updateStage, toggleBookmark } = useAuth();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stageSaving, setStageSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      setError('');
      const data = await apiRequest('/users/me/dashboard');
      setDashboard(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleStageChange = async (newStage) => {
    setStageSaving(true);
    try {
      await updateStage(newStage);
      await loadDashboard();
    } catch (err) {
      setError(err.message || 'Could not update education stage.');
    } finally {
      setStageSaving(false);
    }
  };

  const handleRemoveBookmark = async (careerId) => {
    try {
      await toggleBookmark(careerId);
      await loadDashboard();
    } catch (err) {
      setError(err.message || 'Could not remove bookmark.');
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading your personal career dashboard..." />;
  }

  if (!dashboard) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          {error || 'Could not load dashboard.'}
        </p>
      </div>
    );
  }

  const { user, saved_careers, latest_assessment, recommended_pathways, recommended_resources = [] } =
    dashboard;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Stage Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
              My Career Dashboard
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Welcome back, {user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Track your saved careers, assessment matches, skill readiness, and recommended Indian
              pathways.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Current Education Stage
            </div>
            <div className="mt-2 flex gap-2">
              {['Class 10', 'Class 12', 'UG'].map((st) => (
                <button
                  key={st}
                  type="button"
                  disabled={stageSaving}
                  onClick={() => handleStageChange(st)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    user.education_stage === st
                      ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                      : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-blue-50/70 p-4 dark:bg-blue-950/30">
            <div className="text-xs font-bold text-blue-800 dark:text-blue-300">Saved Careers</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {saved_careers.length}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/70 p-4 dark:bg-emerald-950/30">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              Skills Marked as Known
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {user.my_skills?.length || 0}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 p-4 dark:bg-amber-950/30">
            <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
              Top Quiz Match
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {latest_assessment?.ranked_careers?.[0]?.match_percentage
                ? `${latest_assessment.ranked_careers[0].match_percentage}%`
                : 'Not taken yet'}
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Saved Careers & Skill Gap Progress */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Bookmarked Careers &amp; Skill-Gap Progress
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              See how ready you are for each saved career and which skills to learn next.
            </p>
          </div>
          <Link
            to="/careers"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
          >
            Browse more careers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4">
          {saved_careers.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="No saved careers yet"
              description="Bookmark careers while exploring so you can compare skill gaps and education pathways right here."
              actionLabel="Explore Careers"
              onAction={() => navigate('/careers')}
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {saved_careers.map((career) => {
                const prog = career.skill_progress || {
                  readiness_percentage: 0,
                  skill_gap_percentage: 100,
                  completed_skills: 0,
                  total_skills: 0,
                  missing_skills: []
                };
                return (
                  <article
                    key={career._id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                            {career.industry}
                          </span>
                          <h3 className="mt-2.5 text-xl font-extrabold text-slate-900 dark:text-white">
                            <Link to={`/careers/${career._id}`} className="hover:text-blue-700">
                              {career.title}
                            </Link>
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveBookmark(career._id)}
                          aria-label={`Remove ${career.title} from saved careers`}
                          title="Remove bookmark"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            {prog.readiness_percentage}% Ready ({prog.completed_skills}/
                            {prog.total_skills} skills)
                          </span>
                          <span className="text-amber-700 dark:text-amber-400">
                            {prog.skill_gap_percentage}% Gap
                          </span>
                        </div>
                        <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                            style={{ width: `${prog.readiness_percentage}%` }}
                          />
                        </div>
                      </div>

                      {prog.missing_skills.length > 0 && (
                        <div className="mt-4">
                          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            Top skills to build next:
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {prog.missing_skills.slice(0, 4).map((s) => (
                              <span
                                key={s._id}
                                className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200"
                              >
                                {s.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <Link
                        to={`/careers/${career._id}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Update Skills &amp; View Pathways
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Assessment Results & My Skills */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Latest Career Quiz Result
              </h2>
            </div>
            <Link
              to="/assessment"
              className="text-xs font-bold text-blue-700 hover:underline dark:text-blue-400"
            >
              {latest_assessment ? 'Retake Quiz' : 'Take Quiz'}
            </Link>
          </div>

          {!latest_assessment ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
              <Compass className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                You haven’t taken the 12-question Career Quiz yet.
              </p>
              <Link
                to="/assessment"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white hover:bg-amber-700"
              >
                Take the Career Quiz
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {(latest_assessment.ranked_careers || []).map((rc, idx) => {
                if (!rc.career_id) return null;
                return (
                  <Link
                    key={rc.career_id._id}
                    to={`/careers/${rc.career_id._id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-extrabold text-white dark:bg-blue-600">
                        #{idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {rc.career_id.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {rc.career_id.industry}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                      {rc.match_percentage}% Match
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* My Marked Skills */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Skills I Already Have ({user.my_skills?.length || 0})
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Open any career’s Skills tab to tick more skills as you learn them.
          </p>

          {!user.my_skills || user.my_skills.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No skills checked yet. Visit any career detail page and open “Skills Required”.
              </p>
            </div>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {user.my_skills.map((skill) => (
                <span
                  key={skill._id}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {skill.name}
                </span>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recommended Pathways */}
      <section>
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-blue-700 dark:text-blue-400" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Recommended Education Pathways ({user.education_stage} priority)
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Tailored to your saved careers, assessment results, and current study stage.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recommended_pathways.slice(0, 6).map((pw) => (
            <article
              key={pw._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                  {pw.education_stage}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {pw.type}
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                {pw.name}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-blue-600" />
                {pw.duration}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Entry: </span>
                {pw.entrance_requirements}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Recommended Learning Resources */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PlayCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Recommended YouTube &amp; Free Learning Resources
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Curated videos and Indian portals to help you close your missing skill gaps.
              </p>
            </div>
          </div>
          <Link
            to="/careers"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
          >
            Explore more careers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recommended_resources.slice(0, 4).map((res) => (
            <ResourceCard key={res._id} resource={res} />
          ))}
        </div>
      </section>
    </div>
  );
}
