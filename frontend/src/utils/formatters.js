export const TAG_LABELS = {
  coding: 'Coding & Software',
  math_analytics: 'Maths & Data Analysis',
  ai_innovation: 'AI & Future Tech',
  healthcare: 'Medicine & Health',
  empathy_service: 'Helping People',
  infrastructure_design: 'Design & Construction',
  hardware_mechanics: 'Machines & Hardware',
  finance_accounting: 'Finance & Accounts',
  law_policy: 'Law & Governance',
  teaching_mentoring: 'Teaching & Mentoring',
  visual_creativity: 'Art & Visual Design',
  writing_media: 'Writing & Journalism',
  marketing_persuasion: 'Marketing & Brands',
  business_leadership: 'Business & Leadership',
  aviation_navigation: 'Aviation & Navigation',
  discipline_service: 'Defence & Discipline'
};

export function formatInterestTag(tag) {
  return TAG_LABELS[tag] || tag.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export const LEVEL_META = {
  foundational: {
    label: 'Foundational (Start Here)',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
    helper: 'Core basics anyone in Class 10 or 12 can begin learning right away.'
  },
  intermediate: {
    label: 'Intermediate (Build Depth)',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
    helper: 'Practical job-ready tools learned during college, diplomas, or training.'
  },
  advanced: {
    label: 'Advanced (Specialize)',
    badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200',
    helper: 'Senior specialization skills developed through internships and experience.'
  }
};

export const STAGE_DESCRIPTIONS = {
  'Class 10': 'After Class 10 — Choosing streams, diplomas & foundation tracks',
  'Class 12': 'After Class 12 — Degrees, entrance exams (JEE, NEET, CLAT, NDA) & certifications',
  UG: 'Undergraduate & Beyond — Internships, PG specializations, jobs & fellowships'
};
