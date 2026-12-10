import { useState } from 'react';
import { CheckCircle2, Circle, AlertCircle, PlayCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEVEL_META } from '../utils/formatters';
import ResourceCard from './ResourceCard';

export default function SkillGapWidget({
  skills = [],
  resources = [],
  careerTitle = '',
  user,
  hasSkillFn,
  localSkillIds,
  onToggleSkill,
  busySkillId
}) {
  const [resourceFilter, setResourceFilter] = useState('all');

  const isSelected = (skillId) => {
    if (user) return hasSkillFn(skillId);
    return localSkillIds.includes(skillId);
  };

  const totalCount = skills.length;
  const completedSkills = skills.filter((s) => isSelected(s._id));
  const missingSkills = skills.filter((s) => !isSelected(s._id));
  const missingSkillIds = new Set(missingSkills.map((s) => s._id));
  const readinessPct = totalCount > 0 ? Math.round((completedSkills.length / totalCount) * 100) : 100;
  const gapPct = 100 - readinessPct;

  const grouped = {
    foundational: skills.filter((s) => s.level === 'foundational'),
    intermediate: skills.filter((s) => s.level === 'intermediate'),
    advanced: skills.filter((s) => s.level === 'advanced')
  };

  // Prioritize resources that cover the student's currently missing skills
  const prioritizedResources = [...resources].sort((a, b) => {
    const aHits = (a.skill_ids || []).filter((sk) => missingSkillIds.has(sk._id || sk)).length;
    const bHits = (b.skill_ids || []).filter((sk) => missingSkillIds.has(sk._id || sk)).length;
    return bHits - aHits;
  });

  const visibleResources =
    resourceFilter === 'all'
      ? prioritizedResources
      : prioritizedResources.filter((r) => r.type === resourceFilter);

  return (
    <div className="space-y-6">
      {/* Skill Gap Summary Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Your Skill-Gap Meter
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Tick the skills you already feel comfortable with. Your skill gap and recommended
              YouTube resources update live!
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-center dark:bg-emerald-950/50">
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {readinessPct}%
              </div>
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                Ready
              </div>
            </div>
            <div className="rounded-xl bg-amber-50 px-4 py-2.5 text-center dark:bg-amber-950/50">
              <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-300">
                {gapPct}%
              </div>
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                Skill Gap
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>
              {completedSkills.length} of {totalCount} skills checked
            </span>
            <span>{missingSkills.length} skills to learn</span>
          </div>
          <div
            className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
            role="progressbar"
            aria-valuenow={readinessPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
              style={{ width: `${readinessPct}%` }}
            />
          </div>
        </div>

        {!user && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <span>
              Trying this out as a guest — sign in to save your skills across your Dashboard.
            </span>
            <Link
              to="/login"
              className="font-bold underline hover:text-blue-700 dark:hover:text-blue-100"
            >
              Sign in to save →
            </Link>
          </div>
        )}
      </div>

      {/* Missing Skills Action Box (click any missing skill for YouTube tutorials) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Missing Skills to Focus On ({missingSkills.length})
            </h3>
          </div>
          {missingSkills.length > 0 && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Click any skill to search tutorials on YouTube
            </span>
          )}
        </div>
        {missingSkills.length === 0 ? (
          <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Awesome! You have checked every skill listed for this career. Check Education Pathways and
            Opportunities next!
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {missingSkills.map((skill) => (
              <a
                key={skill._id}
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${skill.name} tutorial for beginners`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                title={`Search "${skill.name}" tutorials on YouTube`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:border-red-300 hover:bg-red-50 hover:text-red-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:border-red-800 dark:hover:bg-red-950/50 dark:hover:text-red-200"
              >
                {skill.name}
                <span className="opacity-70">({skill.level})</span>
                <ExternalLink className="h-3 w-3 opacity-75" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Grouped Skill Checklists */}
      {['foundational', 'intermediate', 'advanced'].map((levelKey) => {
        const list = grouped[levelKey];
        if (!list || list.length === 0) return null;
        const meta = LEVEL_META[levelKey];

        return (
          <section
            key={levelKey}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${meta.badgeClass}`}>
                  {meta.label}
                </span>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{meta.helper}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {list.map((skill) => {
                const checked = isSelected(skill._id);
                const busy = busySkillId === skill._id;
                return (
                  <button
                    key={skill._id}
                    type="button"
                    disabled={busy}
                    onClick={() => onToggleSkill(skill._id)}
                    aria-pressed={checked}
                    className={`flex min-h-[64px] items-start gap-3 rounded-xl border p-4 text-left transition ${
                      checked
                        ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                        : 'border-slate-200 bg-slate-50/60 hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-700'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {checked ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                      )}
                    </span>
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300">
                          {skill.category}
                        </span>
                      </span>
                      {skill.description && (
                        <span className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {skill.description}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Integrated YouTube & Free Learning Resources inside Skills Required */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                YouTube Channels &amp; Free Learning Resources
              </h3>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Start closing your skill gap right here with trusted YouTube channels and official free
              study portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'youtube', label: 'YouTube' },
              { id: 'course', label: 'Courses' },
              { id: 'govt_portal', label: 'Govt Portals' }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setResourceFilter(opt.id)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  resourceFilter === opt.id
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
            {careerTitle && (
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${careerTitle} skills roadmap beginners india`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                More on YouTube
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        {visibleResources.length === 0 ? (
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            No curated resources in this category—switch to All or click “More on YouTube”.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleResources.map((res) => (
              <ResourceCard key={res._id} resource={res} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
