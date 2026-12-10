import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight, IndianRupee, Sparkles, Layers } from 'lucide-react';
import { formatInterestTag } from '../utils/formatters';

export default function CareerCard({
  career,
  bookmarked,
  onToggleBookmark,
  bookmarkBusy
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
              {career.industry}
            </span>
            {career.match_percentage !== null && career.match_percentage !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <Sparkles className="h-3 w-3" />
                {career.assessment_rank ? `#${career.assessment_rank} • ` : ''}
                {career.match_percentage}% Match
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(career._id)}
            disabled={bookmarkBusy}
            aria-label={bookmarked ? `Remove ${career.title} from bookmarks` : `Bookmark ${career.title}`}
            title={bookmarked ? 'Saved in Bookmarks' : 'Save Career'}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
              bookmarked
                ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
          <Link
            to={`/careers/${career._id}`}
            className="hover:text-blue-700 dark:hover:text-blue-400"
          >
            {career.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {career.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(career.interest_tags || []).slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {formatInterestTag(tag)}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span className="inline-flex items-center gap-1">
            <IndianRupee className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {career.salary_range}
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            {(career.skills || []).length} skills
          </span>
        </div>

        {Array.isArray(career.education_stages) && career.education_stages.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {career.education_stages.map((st) => (
              <span
                key={st}
                className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                {st}
              </span>
            ))}
          </div>
        )}

        <Link
          to={`/careers/${career._id}`}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          View Skills, Pathways &amp; Jobs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
