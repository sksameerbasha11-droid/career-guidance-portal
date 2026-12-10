import { Link } from 'react-router-dom';
import { ExternalLink, Building2, Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Government NCS Next-Step Callout */}
        <div className="mb-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:flex-row md:items-center dark:border-amber-900/60 dark:bg-amber-950/30">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
              <Building2 className="h-3.5 w-3.5" />
              Ready for Employment? Next Step
            </div>
            <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
              National Career Service (NCS) — Government of India
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Once you have explored your career, built key skills, and completed your education pathway,
              register free on the Ministry of Labour &amp; Employment’s official portal for verified
              job openings, career counseling, and skill-training centers across India.
            </p>
          </div>
          <a
            href="https://www.ncs.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            Visit ncs.gov.in
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <span className="font-bold text-slate-900 dark:text-white">
                Career Guidance Portal
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Guiding Indian students in Class 10, Class 12, and Undergraduate programs from
              curiosity to real jobs and internships.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Start Exploring</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/assessment" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Take the Career Quiz
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Browse All Careers
                </Link>
              </li>
              <li>
                <Link to="/careers?education_stage=Class%2010" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Pathways After Class 10
                </Link>
              </li>
              <li>
                <Link to="/careers?education_stage=Class%2012" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Pathways After Class 12
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Student Tools</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/dashboard" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  My Saved Careers &amp; Skill Gap
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300">
                  Create Free Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Official Indian Portals</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.ncs.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                >
                  National Career Service (NCS)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://internship.aicte-india.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                >
                  AICTE Internship Portal
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://swayam.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                >
                  SWAYAM Free Courses
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Career Guidance and Information Portal • Built for Class 10, Class 12 &amp; Undergraduate students across India
        </div>
      </div>
    </footer>
  );
}
