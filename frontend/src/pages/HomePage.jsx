import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  ArrowRight,
  Compass,
  CheckSquare,
  GraduationCap,
  Briefcase,
  Cpu,
  Stethoscope,
  Building,
  Scale,
  BookOpen,
  Palette,
  Plane
} from 'lucide-react';
import { apiRequest } from '../api/client';

const INDUSTRY_ICONS = {
  'Technology & AI': Cpu,
  'Healthcare & Medicine': Stethoscope,
  'Engineering & Infrastructure': Building,
  'Finance, Law & Business': Scale,
  'Education & Public Service': BookOpen,
  'Creative, Media & Design': Palette,
  'Aviation & Operations': Plane
};

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [industries, setIndustries] = useState([]);
  const [loadingIndustries, setLoadingIndustries] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    apiRequest('/careers/industries')
      .then((data) => {
        if (active) setIndustries(data.industries || []);
      })
      .catch(() => {
        if (active) setIndustries([]);
      })
      .finally(() => {
        if (active) setLoadingIndustries(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/careers?q=${encodeURIComponent(q)}` : '/careers');
  };

  const steps = [
    {
      num: '01',
      icon: Compass,
      title: 'Take the Career Quiz',
      desc: 'Answer 12 simple questions about what you enjoy. No trick questions—just your honest interests.',
      to: '/assessment',
      cta: 'Start Quiz'
    },
    {
      num: '02',
      icon: Search,
      title: 'Explore Matched Careers',
      desc: 'Compare salaries, daily work, and industries across 16+ career paths ranked for your profile.',
      to: '/careers',
      cta: 'Browse Careers'
    },
    {
      num: '03',
      icon: CheckSquare,
      title: 'Check Skills & Pathways',
      desc: 'Tick skills you know to see your skill gap, then explore Class 10, Class 12 & UG Indian entrance paths.',
      to: '/careers',
      cta: 'See Pathways'
    },
    {
      num: '04',
      icon: Briefcase,
      title: 'Find Jobs & Internships',
      desc: 'View curated fresher jobs and internships, plus step into the National Career Service (ncs.gov.in).',
      to: '/careers',
      cta: 'View Opportunities'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-amber-50/70 py-12 sm:py-16 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-bold text-blue-800 shadow-sm dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Made for Class 10, Class 12 &amp; Undergraduate Students in India
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              One clear path from{' '}
              <span className="text-blue-700 dark:text-blue-400">career curiosity</span> to{' '}
              <span className="text-amber-600 dark:text-amber-400">real opportunities</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              Not sure what to study after Class 10, Class 12, or college? Discover careers that fit
              your strengths, check the skills you need, compare Indian degrees &amp; exams, and
              find starter internships.
            </p>

            {/* Hero Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg sm:flex-row dark:border-slate-700 dark:bg-slate-900"
              role="search"
            >
              <label htmlFor="hero-career-search" className="sr-only">
                Search careers by name, skill, or interest
              </label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="hero-career-search"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search e.g. Software Engineer, Doctor, CA, Pilot..."
                  className="h-12 w-full rounded-xl bg-transparent pl-11 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                Search Careers
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/assessment"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                <Sparkles className="h-5 w-5" />
                Take the Career Quiz
              </Link>
              <Link
                to="/careers"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Browse All Careers
              </Link>
            </div>
          </div>

          {/* Quick Jump by Education Stage */}
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
            {[
              {
                stage: 'Class 10',
                title: 'I am in Class 10',
                desc: 'Explore Polytechnic diplomas, stream choices (PCM / PCB / Commerce / Arts) & early skills.'
              },
              {
                stage: 'Class 12',
                title: 'I am in Class 12',
                desc: 'Compare JEE, NEET, CLAT, NDA, CUET, CA & design pathways with realistic salary outlooks.'
              },
              {
                stage: 'UG',
                title: 'I am in College (UG)',
                desc: 'Check your skill gap, explore certifications & PG routes, and apply to internships.'
              }
            ].map((card) => (
              <Link
                key={card.stage}
                to={`/careers?education_stage=${encodeURIComponent(card.stage)}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {card.stage}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Industry */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Browse by Industry
            </h2>
            <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
              Pick an area you find interesting to see matching careers in India.
            </p>
          </div>
          <Link
            to="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
          >
            View all careers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loadingIndustries ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.name] || Compass;
              return (
                <Link
                  key={ind.name}
                  to={`/careers?industry=${encodeURIComponent(ind.name)}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {ind.count} {ind.count === 1 ? 'career' : 'careers'}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {(ind.sample_careers || []).join(' • ')}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              How This Portal Guides You
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Follow four simple steps—everything connects smoothly from quiz to real jobs.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.num}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
                        <StepIcon className="h-5 w-5" />
                      </span>
                      <span className="text-xl font-extrabold text-slate-300 dark:text-slate-700">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.desc}
                    </p>
                  </div>
                  <Link
                    to={step.to}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {step.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
