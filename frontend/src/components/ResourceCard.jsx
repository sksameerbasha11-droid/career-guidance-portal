import { ExternalLink, PlayCircle, BookOpen, Building2, Code2, Globe } from 'lucide-react';

const TYPE_STYLES = {
  youtube: {
    label: 'YouTube',
    badgeClass: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300',
    icon: PlayCircle
  },
  course: {
    label: 'Free Course',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    icon: BookOpen
  },
  govt_portal: {
    label: 'Govt Portal',
    badgeClass: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    icon: Building2
  },
  documentation: {
    label: 'Docs / Guide',
    badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300',
    icon: Code2
  },
  practice: {
    label: 'Practice',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    icon: Globe
  }
};

export default function ResourceCard({ resource }) {
  const meta = TYPE_STYLES[resource.type] || TYPE_STYLES.course;
  const Icon = meta.icon;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${meta.badgeClass}`}
          >
            <Icon className="h-3.5 w-3.5" />
            {meta.label}
          </span>
          <div className="flex items-center gap-1.5">
            {resource.is_free && (
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold uppercase text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                Free
              </span>
            )}
            {resource.language && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {resource.language}
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
          {resource.title}
        </h3>
        <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
          {resource.provider}
        </p>
        {resource.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {resource.description}
          </p>
        )}

        {Array.isArray(resource.skill_ids) && resource.skill_ids.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {resource.skill_ids.slice(0, 3).map((sk) => (
              <span
                key={sk._id || sk}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {sk.name || sk}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${
            resource.type === 'youtube'
              ? 'bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500'
              : 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
          }`}
        >
          {resource.type === 'youtube' ? 'Watch on YouTube' : 'Open Resource'}
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
