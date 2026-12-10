/**
 * Comprehensive curated seed data for the Career Guidance and Information Portal (India).
 * Covers Class 10, Class 12, and Undergraduate (UG) pathways across 16 careers.
 */

const SKILLS = [
  // Foundational Technical & Soft Skills
  { name: 'Logical & Analytical Thinking', category: 'soft', level: 'foundational', description: 'Breaking big problems into simple, step-by-step parts.' },
  { name: 'Clear Communication', category: 'soft', level: 'foundational', description: 'Speaking and writing ideas clearly to teammates, clients, or patients.' },
  { name: 'Basic Computer & Office Tools', category: 'technical', level: 'foundational', description: 'Using spreadsheets, documents, email, and digital collaboration tools.' },
  { name: 'Mathematics & Numerical Fluency', category: 'technical', level: 'foundational', description: 'Comfort with percentages, algebra, ratios, and basic statistics.' },
  { name: 'Biology & Human Anatomy Basics', category: 'technical', level: 'foundational', description: 'Understanding how organs, diseases, and human health work.' },
  { name: 'Physics & Mechanics Fundamentals', category: 'technical', level: 'foundational', description: 'Core ideas of force, motion, energy, and aerodynamics.' },
  { name: 'Empathy & Active Listening', category: 'soft', level: 'foundational', description: 'Understanding others patiently without interrupting or judging.' },
  { name: 'Visual Sense & Color Basics', category: 'technical', level: 'foundational', description: 'Arranging shapes, fonts, and colors so information looks clean.' },
  { name: 'Writing & Storytelling', category: 'soft', level: 'foundational', description: 'Putting facts or ideas into clear, interesting articles or scripts.' },
  { name: 'Teamwork & Discipline', category: 'soft', level: 'foundational', description: 'Following plans reliably and supporting teammates under rules.' },
  { name: 'Financial Literacy & Accounting Basics', category: 'technical', level: 'foundational', description: 'Understanding income, expenses, profit, loss, and budgets.' },
  { name: 'Civics, Reading Comprehension & Logic', category: 'soft', level: 'foundational', description: 'Reading long documents carefully and spotting valid arguments.' },

  // Intermediate Technical & Soft Skills
  { name: 'Python Programming', category: 'technical', level: 'intermediate', description: 'Writing clean code in Python for apps, automation, and data tasks.' },
  { name: 'Web Development (HTML, CSS, JS)', category: 'technical', level: 'intermediate', description: 'Building responsive websites and interactive user interfaces.' },
  { name: 'Data Structures & Algorithms', category: 'technical', level: 'intermediate', description: 'Organizing data efficiently to write fast, reliable software.' },
  { name: 'SQL & Database Management', category: 'technical', level: 'intermediate', description: 'Storing, querying, and joining structured records safely.' },
  { name: 'Statistics & Probability', category: 'technical', level: 'intermediate', description: 'Measuring trends, uncertainty, and testing hypotheses with data.' },
  { name: 'Data Visualization (Excel / BI)', category: 'technical', level: 'intermediate', description: 'Turning numbers into easy-to-read charts and dashboards.' },
  { name: 'Patient Care & First Aid', category: 'technical', level: 'intermediate', description: 'Checking vitals, administering basic care, and monitoring recovery.' },
  { name: 'Clinical Diagnosis & Pharmacology', category: 'technical', level: 'intermediate', description: 'Connecting symptoms to causes and understanding safe medicines.' },
  { name: 'AutoCAD & Technical Drawing', category: 'technical', level: 'intermediate', description: 'Creating accurate 2D/3D blueprints for buildings or parts.' },
  { name: 'Structural & Material Analysis', category: 'technical', level: 'intermediate', description: 'Calculating load, stress, and strength of concrete, steel, or alloys.' },
  { name: 'Taxation & GST Compliance', category: 'technical', level: 'intermediate', description: 'Preparing tax filings and checking compliance with Indian tax law.' },
  { name: 'Legal Research & Drafting', category: 'technical', level: 'intermediate', description: 'Finding relevant court judgments and drafting clear legal notices.' },
  { name: 'Lesson Planning & Classroom Management', category: 'soft', level: 'intermediate', description: 'Designing engaging lessons and keeping students focused.' },
  { name: 'Figma & Adobe Design Suite', category: 'technical', level: 'intermediate', description: 'Using Photoshop, Illustrator, or Figma to design real assets.' },
  { name: 'Fact-Checking & Interviewing', category: 'soft', level: 'intermediate', description: 'Verifying sources accurately and asking sharp interview questions.' },
  { name: 'SEO & Social Media Campaigns', category: 'technical', level: 'intermediate', description: 'Helping websites rank on search engines and running ad campaigns.' },
  { name: 'Market Research & Customer Discovery', category: 'soft', level: 'intermediate', description: 'Interviewing users to validate whether a product solves a real need.' },
  { name: 'Navigation & Meteorology', category: 'technical', level: 'intermediate', description: 'Reading aviation weather reports, charts, and flight routes.' },
  { name: 'Physical Fitness & Field Tactics', category: 'soft', level: 'intermediate', description: 'Building endurance, map reading, and disciplined outdoor execution.' },
  { name: 'Crisis Decision-Making', category: 'soft', level: 'intermediate', description: 'Making calm, safe choices quickly when time is short.' },
  { name: 'Time Management & Collaboration', category: 'soft', level: 'intermediate', description: 'Coordinating deadlines across teams without burning out.' },

  // Advanced Technical & Soft Skills
  { name: 'System Design & Cloud Architecture', category: 'technical', level: 'advanced', description: 'Designing scalable apps serving lakhs of users reliably.' },
  { name: 'Machine Learning & Deep Learning', category: 'technical', level: 'advanced', description: 'Training predictive models and neural networks using real datasets.' },
  { name: 'MLOps & Model Deployment', category: 'technical', level: 'advanced', description: 'Monitoring and serving AI models cleanly in live production apps.' },
  { name: 'Surgical & Emergency Procedures', category: 'technical', level: 'advanced', description: 'Handling critical medical interventions safely under supervision.' },
  { name: 'ICU & Critical Care Nursing', category: 'technical', level: 'advanced', description: 'Managing life-support monitors and emergency patient stabilization.' },
  { name: 'Project & Construction Management', category: 'soft', level: 'advanced', description: 'Coordinating contractors, budgets, safety, and site timelines.' },
  { name: 'Thermodynamics & Robotics Design', category: 'technical', level: 'advanced', description: 'Engineering engines, HVAC systems, or automated industrial robotics.' },
  { name: 'Statutory Audit & Corporate Finance', category: 'technical', level: 'advanced', description: 'Auditing company accounts and advising boards on financial risk.' },
  { name: 'Courtroom Advocacy & Negotiation', category: 'soft', level: 'advanced', description: 'Presenting persuasive legal arguments and settling disputes fairly.' },
  { name: 'Curriculum Design & EdTech Pedagogy', category: 'technical', level: 'advanced', description: 'Designing inclusive assessments and digital learning modules.' },
  { name: 'Brand Identity & UI/UX Systems', category: 'technical', level: 'advanced', description: 'Building cohesive brand guidelines and usable digital product systems.' },
  { name: 'Investigative & Multimedia Reporting', category: 'technical', level: 'advanced', description: 'Producing deep-dive reports across print, video, and data journalism.' },
  { name: 'Performance Marketing & Growth Analytics', category: 'technical', level: 'advanced', description: 'Optimizing customer acquisition cost, conversion funnels, and ROI.' },
  { name: 'Fundraising, Strategy & P&L Ownership', category: 'soft', level: 'advanced', description: 'Pitching investors, managing profits/losses, and scaling a business.' },
  { name: 'Multi-Engine Instrument Flying', category: 'technical', level: 'advanced', description: 'Flying complex aircraft safely in low visibility using instruments.' },
  { name: 'Strategic Command & Leadership', category: 'soft', level: 'advanced', description: 'Leading platoons or missions with ethics, courage, and strategy.' }
];

const CAREERS = [
  {
    title: 'Software Engineer',
    industry: 'Technology & AI',
    description:
      'Software Engineers design, build, test, and maintain websites, mobile apps, and backend platforms that power banks, e-commerce, schools, and everyday digital life in India.',
    daily_responsibilities: [
      'Write clean, reliable code for web or mobile features',
      'Collaborate with designers and product managers to plan updates',
      'Debug errors, review teammate code, and write automated tests',
      'Deploy updates safely to cloud servers and monitor performance'
    ],
    work_environment: 'Tech offices in Bengaluru, Hyderabad, Pune, NCR, or hybrid/remote work with laptops and collaborative teams.',
    salary_range: '₹5 LPA – ₹28+ LPA',
    growth_outlook: 'Very High — steady demand across IT services, fintech, SaaS, and government digital portals.',
    interest_tags: ['coding', 'math_analytics', 'ai_innovation', 'business_leadership'],
    skillNames: [
      'Logical & Analytical Thinking',
      'Clear Communication',
      'Python Programming',
      'Web Development (HTML, CSS, JS)',
      'Data Structures & Algorithms',
      'SQL & Database Management',
      'System Design & Cloud Architecture'
    ]
  },
  {
    title: 'Data Scientist',
    industry: 'Technology & AI',
    description:
      'Data Scientists turn massive raw tables of customer, health, or financial information into clear insights and predictive forecasts that help organizations make smarter decisions.',
    daily_responsibilities: [
      'Clean and explore messy datasets using Python and SQL',
      'Build statistical tests and predictive models for trends',
      'Create visual charts and dashboards for business leaders',
      'Explain findings in simple language so teams can act on them'
    ],
    work_environment: 'Corporate analytics teams, banks, e-commerce startups, and consulting firms (office or hybrid).',
    salary_range: '₹6 LPA – ₹30+ LPA',
    growth_outlook: 'Very High — rapid adoption of data-driven planning across Indian retail, healthcare, and banking.',
    interest_tags: ['math_analytics', 'coding', 'ai_innovation', 'writing_media'],
    skillNames: [
      'Mathematics & Numerical Fluency',
      'Logical & Analytical Thinking',
      'Python Programming',
      'SQL & Database Management',
      'Statistics & Probability',
      'Data Visualization (Excel / BI)',
      'Machine Learning & Deep Learning'
    ]
  },
  {
    title: 'AI/ML Engineer',
    industry: 'Technology & AI',
    description:
      'AI/ML Engineers build intelligent systems—such as voice assistants in Indian languages, medical scan detectors, and recommendation engines—and deploy them reliably for millions of users.',
    daily_responsibilities: [
      'Prepare training data and evaluate machine learning experiments',
      'Train deep learning, NLP, or computer vision models',
      'Package models into APIs so apps can use them in real time',
      'Monitor model accuracy, speed, and fairness after launch'
    ],
    work_environment: 'Product R&D labs, AI startups, and global capability centers (GCCs) with cloud GPU clusters.',
    salary_range: '₹8 LPA – ₹38+ LPA',
    growth_outlook: 'Explosive — IndiaAI initiatives and enterprise automation are driving huge demand.',
    interest_tags: ['ai_innovation', 'coding', 'math_analytics', 'infrastructure_design'],
    skillNames: [
      'Logical & Analytical Thinking',
      'Mathematics & Numerical Fluency',
      'Python Programming',
      'Data Structures & Algorithms',
      'Statistics & Probability',
      'Machine Learning & Deep Learning',
      'MLOps & Model Deployment'
    ]
  },
  {
    title: 'Doctor',
    industry: 'Healthcare & Medicine',
    description:
      'Doctors diagnose illnesses, prescribe treatments, perform medical procedures, and guide patients and communities toward healthier lives in clinics, hospitals, and public health centers.',
    daily_responsibilities: [
      'Listen to patient symptoms and examine physical signs carefully',
      'Order and interpret blood tests, X-rays, or scans',
      'Prescribe safe medicines or carry out medical/surgical procedures',
      'Counsel patients and families on recovery and preventive care'
    ],
    work_environment: 'Government & private hospitals, primary health centers (PHCs), clinics, and medical colleges.',
    salary_range: '₹7 LPA – ₹35+ LPA',
    growth_outlook: 'Strong & Evergreen — India faces an ongoing shortage of qualified doctors, especially outside metro cities.',
    interest_tags: ['healthcare', 'empathy_service', 'math_analytics', 'discipline_service'],
    skillNames: [
      'Biology & Human Anatomy Basics',
      'Empathy & Active Listening',
      'Clear Communication',
      'Patient Care & First Aid',
      'Clinical Diagnosis & Pharmacology',
      'Crisis Decision-Making',
      'Surgical & Emergency Procedures'
    ]
  },
  {
    title: 'Nurse',
    industry: 'Healthcare & Medicine',
    description:
      'Nurses are the backbone of hospitals and community clinics, providing hands-on patient care, tracking vitals, assisting doctors in emergencies, and supporting families emotionally.',
    daily_responsibilities: [
      'Monitor patient temperature, blood pressure, and recovery progress',
      'Administer injections, IV fluids, and prescribed medicines on schedule',
      'Assist during surgeries, ICU care, and childbirth',
      'Educate families on hygiene, diet, and post-discharge care'
    ],
    work_environment: 'Hospitals, ICUs, community health centers, schools, and international healthcare opportunities.',
    salary_range: '₹3.2 LPA – ₹12+ LPA',
    growth_outlook: 'Very High — massive domestic expansion of hospitals plus strong global demand for Indian nurses.',
    interest_tags: ['healthcare', 'empathy_service', 'teaching_mentoring', 'discipline_service'],
    skillNames: [
      'Biology & Human Anatomy Basics',
      'Empathy & Active Listening',
      'Teamwork & Discipline',
      'Patient Care & First Aid',
      'Clinical Diagnosis & Pharmacology',
      'ICU & Critical Care Nursing'
    ]
  },
  {
    title: 'Civil Engineer',
    industry: 'Engineering & Infrastructure',
    description:
      'Civil Engineers plan, design, and supervise the construction of roads, bridges, metro rail lines, smart cities, dams, and safe residential buildings across India.',
    daily_responsibilities: [
      'Review site surveys, soil test reports, and structural blueprints',
      'Calculate material quantities, load safety, and project budgets',
      'Inspect ongoing construction sites to ensure safety and quality',
      'Coordinate architects, contractors, and municipal approvals'
    ],
    work_environment: 'A mix of design offices using CAD software and active outdoor construction sites.',
    salary_range: '₹4 LPA – ₹18+ LPA',
    growth_outlook: 'High — driven by National Infrastructure Pipeline, metro networks, highways, and housing.',
    interest_tags: ['infrastructure_design', 'math_analytics', 'hardware_mechanics', 'business_leadership'],
    skillNames: [
      'Physics & Mechanics Fundamentals',
      'Mathematics & Numerical Fluency',
      'AutoCAD & Technical Drawing',
      'Structural & Material Analysis',
      'Time Management & Collaboration',
      'Project & Construction Management'
    ]
  },
  {
    title: 'Mechanical Engineer',
    industry: 'Engineering & Infrastructure',
    description:
      'Mechanical Engineers design, test, and manufacture machines—ranging from electric vehicles and solar turbines to factory robots and cooling systems.',
    daily_responsibilities: [
      'Create 3D CAD models of mechanical parts and assemblies',
      'Test prototypes for heat, vibration, durability, and efficiency',
      'Improve manufacturing processes on factory shop floors',
      'Troubleshoot equipment breakdowns and plan maintenance'
    ],
    work_environment: 'Automobile plants, EV startups, aerospace firms, R&D labs, and manufacturing units.',
    salary_range: '₹4.2 LPA – ₹20+ LPA',
    growth_outlook: 'Steady to High — boosted by EV manufacturing, Make in India, and industrial automation.',
    interest_tags: ['hardware_mechanics', 'infrastructure_design', 'math_analytics', 'aviation_navigation'],
    skillNames: [
      'Physics & Mechanics Fundamentals',
      'Logical & Analytical Thinking',
      'AutoCAD & Technical Drawing',
      'Structural & Material Analysis',
      'Time Management & Collaboration',
      'Thermodynamics & Robotics Design'
    ]
  },
  {
    title: 'Chartered Accountant',
    industry: 'Finance, Law & Business',
    description:
      'Chartered Accountants (CAs) are trusted financial experts who audit company accounts, manage taxation and GST compliance, and guide businesses on investments and financial stability.',
    daily_responsibilities: [
      'Examine financial statements and verify statutory compliance',
      'Prepare income tax, GST, and corporate regulatory filings',
      'Advise founders and boards on cost savings and risk control',
      'Represent clients in financial audits and tax assessments'
    ],
    work_environment: 'CA practice firms, corporate finance departments, banks, and independent advisory offices.',
    salary_range: '₹8 LPA – ₹32+ LPA',
    growth_outlook: 'High — mandatory audits, growing startups, and formalization of the Indian economy keep CAs essential.',
    interest_tags: ['finance_accounting', 'math_analytics', 'law_policy', 'business_leadership'],
    skillNames: [
      'Financial Literacy & Accounting Basics',
      'Mathematics & Numerical Fluency',
      'Basic Computer & Office Tools',
      'Data Visualization (Excel / BI)',
      'Taxation & GST Compliance',
      'Statutory Audit & Corporate Finance'
    ]
  },
  {
    title: 'Lawyer',
    industry: 'Finance, Law & Business',
    description:
      'Lawyers advise citizens and companies on legal rights, draft contracts, resolve disputes, and represent clients in courts and tribunals across civil, criminal, or corporate law.',
    daily_responsibilities: [
      'Research constitutional articles, statutes, and past court judgments',
      'Draft contracts, petitions, legal notices, and case briefs',
      'Meet clients to understand facts and advise on legal options',
      'Argue cases clearly before judges or negotiate fair settlements'
    ],
    work_environment: 'District/High Courts, law firms, corporate legal departments, and policy think tanks.',
    salary_range: '₹4.5 LPA – ₹28+ LPA',
    growth_outlook: 'High — rising demand in corporate law, tech/privacy law, arbitration, and public litigation.',
    interest_tags: ['law_policy', 'writing_media', 'empathy_service', 'business_leadership'],
    skillNames: [
      'Civics, Reading Comprehension & Logic',
      'Clear Communication',
      'Writing & Storytelling',
      'Legal Research & Drafting',
      'Fact-Checking & Interviewing',
      'Courtroom Advocacy & Negotiation'
    ]
  },
  {
    title: 'Teacher',
    industry: 'Education & Public Service',
    description:
      'Teachers shape the future by making tough school or college subjects understandable, nurturing student curiosity, and guiding young minds in both classrooms and digital learning spaces.',
    daily_responsibilities: [
      'Prepare simple lesson plans, activities, and visual examples',
      'Teach classes interactively and encourage questions from every student',
      'Evaluate homework and exams to spot where students need extra help',
      'Mentor students on study habits, confidence, and life skills'
    ],
    work_environment: 'Government & private schools, colleges, coaching institutes, and online EdTech classrooms.',
    salary_range: '₹3.5 LPA – ₹12+ LPA',
    growth_outlook: 'Strong & Stable — NEP 2020 reforms and expanding school/EdTech access ensure lasting demand.',
    interest_tags: ['teaching_mentoring', 'empathy_service', 'writing_media', 'math_analytics'],
    skillNames: [
      'Clear Communication',
      'Empathy & Active Listening',
      'Basic Computer & Office Tools',
      'Lesson Planning & Classroom Management',
      'Time Management & Collaboration',
      'Curriculum Design & EdTech Pedagogy'
    ]
  },
  {
    title: 'Graphic Designer',
    industry: 'Creative, Media & Design',
    description:
      'Graphic Designers visually communicate ideas through logos, posters, packaging, app interfaces, and social media graphics that make products and messages easy to recognize.',
    daily_responsibilities: [
      'Understand the client’s message and target audience',
      'Sketch layouts and choose readable typography and color palettes',
      'Create print and digital visuals using Figma, Illustrator, or Photoshop',
      'Refine designs thoughtfully based on team or client feedback'
    ],
    work_environment: 'Design studios, ad agencies, startups, media houses, or freelance remote setups.',
    salary_range: '₹3.5 LPA – ₹16+ LPA',
    growth_outlook: 'High — every D2C brand, startup, and media channel needs strong visual identity and UI design.',
    interest_tags: ['visual_creativity', 'marketing_persuasion', 'coding', 'writing_media'],
    skillNames: [
      'Visual Sense & Color Basics',
      'Clear Communication',
      'Web Development (HTML, CSS, JS)',
      'Figma & Adobe Design Suite',
      'Time Management & Collaboration',
      'Brand Identity & UI/UX Systems'
    ]
  },
  {
    title: 'Journalist',
    industry: 'Creative, Media & Design',
    description:
      'Journalists investigate real-world events, verify facts, interview people from all walks of life, and present accurate news stories through articles, video, or podcasts.',
    daily_responsibilities: [
      'Track civic, economic, science, or local community developments',
      'Interview witnesses, experts, and officials while checking facts',
      'Write clear, unbiased news reports or scripts under tight deadlines',
      'Collaborate with editors and camera teams for digital or print publishing'
    ],
    work_environment: 'Newsrooms, field reporting locations, TV/digital studios, and independent media desks.',
    salary_range: '₹3.5 LPA – ₹15+ LPA',
    growth_outlook: 'Moderate to High — digital, regional-language, and data journalism are growing quickly.',
    interest_tags: ['writing_media', 'law_policy', 'empathy_service', 'marketing_persuasion'],
    skillNames: [
      'Writing & Storytelling',
      'Civics, Reading Comprehension & Logic',
      'Clear Communication',
      'Fact-Checking & Interviewing',
      'Time Management & Collaboration',
      'Investigative & Multimedia Reporting'
    ]
  },
  {
    title: 'Digital Marketer',
    industry: 'Creative, Media & Design',
    description:
      'Digital Marketers help businesses reach customers online using search engines, social media storytelling, creator partnerships, and campaign analytics.',
    daily_responsibilities: [
      'Plan social media calendars, search ads, and email campaigns',
      'Research keywords and audience search habits',
      'Track clicks, sign-ups, and ad budgets in analytics dashboards',
      'Run A/B experiments to improve messaging and conversion rates'
    ],
    work_environment: 'Marketing agencies, e-commerce brands, startups, and remote consulting teams.',
    salary_range: '₹4 LPA – ₹18+ LPA',
    growth_outlook: 'Very High — small towns and big brands alike rely on digital discovery across India.',
    interest_tags: ['marketing_persuasion', 'visual_creativity', 'math_analytics', 'writing_media'],
    skillNames: [
      'Writing & Storytelling',
      'Visual Sense & Color Basics',
      'Basic Computer & Office Tools',
      'Data Visualization (Excel / BI)',
      'SEO & Social Media Campaigns',
      'Performance Marketing & Growth Analytics'
    ]
  },
  {
    title: 'Entrepreneur',
    industry: 'Finance, Law & Business',
    description:
      'Entrepreneurs spot real problems in society or business, build a product or service to solve them, assemble a team, and grow a sustainable company.',
    daily_responsibilities: [
      'Talk to customers closely to test whether a product truly helps them',
      'Manage budgets, pricing, vendor agreements, and team hiring',
      'Lead sales, partnerships, and marketing to win early users',
      'Solve unexpected operational challenges and pitch to investors or banks'
    ],
    work_environment: 'Startup incubators, co-working spaces, shop floors, or customer field visits.',
    salary_range: 'Variable (₹0 – ₹50+ LPA based on venture stage)',
    growth_outlook: 'High — supported by Startup India, Mudra loans, incubators, and expanding digital payments.',
    interest_tags: ['business_leadership', 'marketing_persuasion', 'finance_accounting', 'ai_innovation'],
    skillNames: [
      'Financial Literacy & Accounting Basics',
      'Clear Communication',
      'Market Research & Customer Discovery',
      'SEO & Social Media Campaigns',
      'Crisis Decision-Making',
      'Fundraising, Strategy & P&L Ownership'
    ]
  },
  {
    title: 'Pilot',
    industry: 'Aviation & Operations',
    description:
      'Commercial Pilots safely fly passengers or cargo aircraft across domestic and international routes, managing flight plans, weather checks, cockpit instruments, and emergency readiness.',
    daily_responsibilities: [
      'Inspect weather reports, fuel calculations, and flight plans pre-departure',
      'Perform pre-flight safety checklists with the co-pilot and cabin crew',
      'Operate aircraft controls and communicate with Air Traffic Control (ATC)',
      'Handle unexpected weather shifts or diversions calmly and safely'
    ],
    work_environment: 'Airline cockpits, airport briefing rooms, flight simulators, and domestic/international schedules.',
    salary_range: '₹12 LPA – ₹60+ LPA',
    growth_outlook: 'Very High — Indian airlines have placed record aircraft orders requiring thousands of new pilots.',
    interest_tags: ['aviation_navigation', 'hardware_mechanics', 'discipline_service', 'math_analytics'],
    skillNames: [
      'Physics & Mechanics Fundamentals',
      'Teamwork & Discipline',
      'Clear Communication',
      'Navigation & Meteorology',
      'Crisis Decision-Making',
      'Multi-Engine Instrument Flying'
    ]
  },
  {
    title: 'Defence Officer',
    industry: 'Education & Public Service',
    description:
      'Defence Officers serve in the Indian Army, Navy, or Air Force—leading troops, protecting national borders, conducting disaster relief operations, and managing high-tech defence systems.',
    daily_responsibilities: [
      'Lead, train, and look after the welfare and readiness of your unit',
      'Plan tactical field operations, logistics, or aviation/naval missions',
      'Coordinate disaster relief, rescue, and border security duties',
      'Uphold strict discipline, fitness, and ethical leadership standards'
    ],
    work_environment: 'Military bases, border stations, naval ships, air bases, and training academies across India.',
    salary_range: '₹8 LPA – ₹24+ LPA (plus allowances & perks)',
    growth_outlook: 'Steady & Prestigious — regular UPSC NDA/CDS entries plus technical graduate commissions.',
    interest_tags: ['discipline_service', 'business_leadership', 'aviation_navigation', 'law_policy'],
    skillNames: [
      'Teamwork & Discipline',
      'Clear Communication',
      'Physical Fitness & Field Tactics',
      'Navigation & Meteorology',
      'Crisis Decision-Making',
      'Strategic Command & Leadership'
    ]
  }
];

const PATHWAYS = [
  // Technology & Engineering pathways
  {
    name: 'Polytechnic Diploma in Computer / Civil / Mechanical Engineering',
    type: 'diploma',
    duration: '3 Years',
    entrance_requirements: 'Class 10 Pass + State Polytechnic Entrance Exam (e.g., JEECUP, Delhi CET, MHT Polytechnic)',
    region_availability: 'Pan-India (Government & Private Polytechnic Colleges in every state)',
    education_stage: 'Class 10',
    careerTitles: ['Software Engineer', 'Civil Engineer', 'Mechanical Engineer']
  },
  {
    name: 'B.Tech / B.E. in Computer Science, AI & Data Science',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 (PCM) + JEE Main / JEE Advanced / State CET (MHT-CET, KCET, WBJEE) or BITSAT',
    region_availability: 'Pan-India (IITs, NITs, IIITs, State & Private Universities)',
    education_stage: 'Class 12',
    careerTitles: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer']
  },
  {
    name: 'BCA + MCA / Applied AI & Cloud Postgraduate Certification',
    type: 'degree',
    duration: '3 Years (BCA) + 2 Years (MCA)',
    entrance_requirements: 'Class 12 (Any stream with Maths/CS preferred) + CUET-UG / University Test; NIMCET for NIT MCA',
    region_availability: 'Pan-India (Central, State & Open Universities)',
    education_stage: 'UG',
    careerTitles: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer']
  },
  {
    name: 'IIT Madras BS in Data Science & Applications (Online/Hybrid)',
    type: 'degree',
    duration: '3 – 4 Years (Flexible)',
    entrance_requirements: 'Class 12 Pass (any stream) + IITM Qualifier Exam (Maths & English)',
    region_availability: 'Pan-India (Online learning with in-person exam centers across India)',
    education_stage: 'Class 12',
    careerTitles: ['Data Scientist', 'AI/ML Engineer', 'Software Engineer']
  },

  // Medical & Nursing pathways
  {
    name: 'Class 11–12 Science (PCB) + NEET-UG Foundation Track',
    type: 'certification',
    duration: '2 Years',
    entrance_requirements: 'Class 10 Pass with strong Science & Biology interest',
    region_availability: 'Pan-India (CBSE, ICSE & State Boards)',
    education_stage: 'Class 10',
    careerTitles: ['Doctor', 'Nurse']
  },
  {
    name: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)',
    type: 'degree',
    duration: '5.5 Years (4.5 Years Academic + 1 Year Internship)',
    entrance_requirements: 'Class 12 (PCB, min 50% aggregate) + NEET-UG Rank',
    region_availability: 'Pan-India (AIIMS, JIPMER, State Govt & Private Medical Colleges)',
    education_stage: 'Class 12',
    careerTitles: ['Doctor']
  },
  {
    name: 'MD / MS / DNB Postgraduate Medical Specialization',
    type: 'degree',
    duration: '3 Years',
    entrance_requirements: 'Completed MBBS + Internship + NEET-PG / INI-CET',
    region_availability: 'Pan-India (AIIMS, PGI, State Medical Universities)',
    education_stage: 'UG',
    careerTitles: ['Doctor']
  },
  {
    name: 'B.Sc. Nursing (4-Year Honours)',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 (PCB) + AIIMS Nursing Entrance / State Nursing CET / NEET score (select institutes)',
    region_availability: 'Pan-India (AIIMS, Armed Forces Nursing, Govt & INC-approved Colleges)',
    education_stage: 'Class 12',
    careerTitles: ['Nurse']
  },
  {
    name: 'GNM (General Nursing & Midwifery) Diploma',
    type: 'diploma',
    duration: '3 Years (incl. 6-month internship)',
    entrance_requirements: 'Class 12 Pass (Science preferred; Arts/Commerce accepted in select states)',
    region_availability: 'Pan-India (State Nursing Council recognized institutes)',
    education_stage: 'Class 12',
    careerTitles: ['Nurse']
  },
  {
    name: 'Post-Basic Critical Care / ICU Nursing Certification',
    type: 'certification',
    duration: '1 Year',
    entrance_requirements: 'B.Sc. Nursing or GNM + State Nursing Registration',
    region_availability: 'Metro & Tier-1 Teaching Hospitals across India',
    education_stage: 'UG',
    careerTitles: ['Nurse']
  },

  // Civil & Mechanical pathways
  {
    name: 'B.Tech / B.E. in Civil Engineering',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 (PCM) + JEE Main / JEE Advanced / State Engineering CET',
    region_availability: 'Pan-India (IITs, NITs, State Engineering Colleges)',
    education_stage: 'Class 12',
    careerTitles: ['Civil Engineer']
  },
  {
    name: 'M.Tech in Structural Engineering / Construction Management (NICMAR)',
    type: 'degree',
    duration: '2 Years',
    entrance_requirements: 'B.Tech Civil + GATE score or NICMAR Admission Test',
    region_availability: 'Pan-India (IITs, NITs, NICMAR Pune/Hyderabad/Delhi NCR)',
    education_stage: 'UG',
    careerTitles: ['Civil Engineer']
  },
  {
    name: 'B.Tech / B.E. in Mechanical or Mechatronics Engineering',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 (PCM) + JEE Main / JEE Advanced / State CET',
    region_availability: 'Pan-India (IITs, NITs, COEP, VJTI, Private Universities)',
    education_stage: 'Class 12',
    careerTitles: ['Mechanical Engineer']
  },
  {
    name: 'NPTEL / CAD-CAM & EV Robotics Industry Certification',
    type: 'certification',
    duration: '6 Months',
    entrance_requirements: 'Pursuing or completed Diploma / B.Tech in Mechanical',
    region_availability: 'Pan-India (SWAYAM-NPTEL, MSME Tool Rooms, Indo-German Tool Room)',
    education_stage: 'UG',
    careerTitles: ['Mechanical Engineer']
  },

  // Finance, Law, Business pathways
  {
    name: 'ICAI Chartered Accountancy Route (Foundation → Intermediate → Articleship → Final)',
    type: 'certification',
    duration: '4.5 – 5 Years',
    entrance_requirements: 'Register after Class 10 (Provisional); appear Foundation after Class 12 (or Direct Entry after B.Com 55%+)',
    region_availability: 'Pan-India (ICAI Regional Chapters & Online BOS Portal)',
    education_stage: 'Class 12',
    careerTitles: ['Chartered Accountant']
  },
  {
    name: 'B.Com (Hons.) + Direct Entry CA Intermediate / ACCA',
    type: 'degree',
    duration: '3 Years (B.Com) + 3 Years (CA Articleship & Final)',
    entrance_requirements: 'Class 12 (Commerce/Any with Maths) + CUET-UG for DU/Central Universities',
    region_availability: 'Pan-India (Delhi University, Mumbai, Kolkata, Bengaluru & Pan-India Colleges)',
    education_stage: 'UG',
    careerTitles: ['Chartered Accountant', 'Entrepreneur']
  },
  {
    name: '5-Year Integrated BA LL.B / BBA LL.B (Hons.)',
    type: 'degree',
    duration: '5 Years',
    entrance_requirements: 'Class 12 Pass (any stream, min 45%) + CLAT / AILET / MHCET Law / SLAT',
    region_availability: 'Pan-India (24+ National Law Universities & State Law Colleges)',
    education_stage: 'Class 12',
    careerTitles: ['Lawyer']
  },
  {
    name: '3-Year LL.B + All India Bar Examination (AIBE)',
    type: 'degree',
    duration: '3 Years',
    entrance_requirements: 'Any Bachelor’s Degree (UG) + CUET-PG / DU LL.B / MH-CET Law',
    region_availability: 'Pan-India (BCI-recognized Universities)',
    education_stage: 'UG',
    careerTitles: ['Lawyer']
  },
  {
    name: 'Class 11–12 Humanities / Commerce Foundation for Law & Public Policy',
    type: 'certification',
    duration: '2 Years',
    entrance_requirements: 'Class 10 Pass with interest in reading, civics, and debate',
    region_availability: 'Pan-India (All recognized Senior Secondary Boards)',
    education_stage: 'Class 10',
    careerTitles: ['Lawyer', 'Journalist']
  },

  // Teaching pathways
  {
    name: '4-Year Integrated Teacher Education Programme (ITEP: B.A./B.Sc./B.Com B.Ed.)',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 Pass + NCET (National Common Entrance Test by NTA)',
    region_availability: 'Pan-India (IITs, NITs, RIEs, Central & State Universities)',
    education_stage: 'Class 12',
    careerTitles: ['Teacher']
  },
  {
    name: 'D.El.Ed. (Diploma in Elementary Education)',
    type: 'diploma',
    duration: '2 Years',
    entrance_requirements: 'Class 12 Pass (min 50%) + State SCERT Merit / Entrance',
    region_availability: 'Pan-India (DIETs & State Teacher Training Institutes)',
    education_stage: 'Class 12',
    careerTitles: ['Teacher']
  },
  {
    name: 'B.Ed. + CTET / State TET Qualification',
    type: 'degree',
    duration: '2 Years',
    entrance_requirements: 'Bachelor’s or Master’s Degree (UG, min 50%) + State B.Ed. CET / CUET-PG',
    region_availability: 'Pan-India (NCTE-approved Colleges & Central Universities)',
    education_stage: 'UG',
    careerTitles: ['Teacher']
  },

  // Creative, Media, Marketing & Entrepreneurship pathways
  {
    name: 'B.Des (Bachelor of Design) in Communication / UI-UX Design',
    type: 'degree',
    duration: '4 Years',
    entrance_requirements: 'Class 12 Pass (any stream) + UCEED / NID DAT / NIFT',
    region_availability: 'Pan-India (IIT Bombay/Delhi/Guwahati/Hyderabad, NIDs, NIFTs)',
    education_stage: 'Class 12',
    careerTitles: ['Graphic Designer']
  },
  {
    name: 'Certificate / Diploma in Graphic Design & Visual Media',
    type: 'diploma',
    duration: '1 Year',
    entrance_requirements: 'Class 10 or Class 12 Pass + Creative Portfolio',
    region_availability: 'Pan-India & Online (Skill India / NSDC Media & Entertainment Centers)',
    education_stage: 'Class 10',
    careerTitles: ['Graphic Designer', 'Digital Marketer']
  },
  {
    name: 'B.A. in Journalism & Mass Communication (BJMC)',
    type: 'degree',
    duration: '3 – 4 Years',
    entrance_requirements: 'Class 12 Pass (any stream) + CUET-UG / IPU CET / University Entrance',
    region_availability: 'Pan-India (Delhi University, Symbiosis, Xavier’s, State Universities)',
    education_stage: 'Class 12',
    careerTitles: ['Journalist', 'Digital Marketer']
  },
  {
    name: 'PG Diploma in Journalism (English / Hindi / Regional Languages)',
    type: 'diploma',
    duration: '1 Year',
    entrance_requirements: 'Any UG Degree + IIMC / ACJ Entrance Test & Interview',
    region_availability: 'New Delhi, Dhenkanal, Amravati, Jammu, Kottayam, Chennai',
    education_stage: 'UG',
    careerTitles: ['Journalist']
  },
  {
    name: 'BBA / B.Com in Digital Marketing & E-Commerce',
    type: 'degree',
    duration: '3 Years',
    entrance_requirements: 'Class 12 Pass + CUET-UG / IPMAT / University Merit',
    region_availability: 'Pan-India (IIM Integrated, DU, Mumbai, Bengaluru, Pune)',
    education_stage: 'Class 12',
    careerTitles: ['Digital Marketer', 'Entrepreneur']
  },
  {
    name: 'Google Skillshop & HubSpot Performance Marketing Certification',
    type: 'certification',
    duration: '3 – 6 Months',
    entrance_requirements: 'Class 12 or UG Student with basic internet & spreadsheet skills',
    region_availability: 'Pan-India (100% Online, free & paid tracks)',
    education_stage: 'UG',
    careerTitles: ['Digital Marketer', 'Graphic Designer']
  },
  {
    name: 'MBA / PGDM in Entrepreneurship & Venture Management + Startup India Learning Program',
    type: 'degree',
    duration: '2 Years (MBA) / 12 Weeks (Startup India)',
    entrance_requirements: 'Any UG Degree + CAT / XAT / SNAP / CUET-PG (free online module open to all)',
    region_availability: 'Pan-India (IIMs, EDII Ahmedabad, IIT Incubators & Online)',
    education_stage: 'UG',
    careerTitles: ['Entrepreneur']
  },

  // Aviation & Defence pathways
  {
    name: 'Class 11–12 Science (PCM) for Pilot & Defence Eligibility',
    type: 'certification',
    duration: '2 Years',
    entrance_requirements: 'Class 10 Pass (Physics & Maths mandatory in 10+2 for CPL and Air Force/Navy NDA)',
    region_availability: 'Pan-India (CBSE, ICSE, State Boards, Sainik Schools, RIMC)',
    education_stage: 'Class 10',
    careerTitles: ['Pilot', 'Defence Officer']
  },
  {
    name: 'Commercial Pilot License (CPL) via DGCA Ground School + Flying Training (FTO)',
    type: 'certification',
    duration: '18 – 24 Months',
    entrance_requirements: 'Class 12 (PCM, min 50%) + DGCA Class 2 & Class 1 Medical + 200 Flying Hours + DGCA Exams',
    region_availability: 'Pan-India (IGRUA Amethi, Gondia, Hyderabad, Bengaluru, Baramati FTOs)',
    education_stage: 'Class 12',
    careerTitles: ['Pilot']
  },
  {
    name: 'Airline Cadet Pilot Program (IndiGo / Air India Type-Rating Route)',
    type: 'certification',
    duration: '20 – 24 Months',
    entrance_requirements: 'Class 12 (PCM) or UG Degree + Cadet Aptitude Test, Group Activity, Interview & DGCA Medical',
    region_availability: 'India & Partner Flight Academies',
    education_stage: 'UG',
    careerTitles: ['Pilot']
  },
  {
    name: 'National Defence Academy (NDA) — UPSC Entry',
    type: 'degree',
    duration: '3 Years (NDA Khadakwasla) + 1 Year (IMA/INA/AFA)',
    entrance_requirements: 'Class 12 Pass (PCM required for Air Force & Navy; any stream for Army) + UPSC NDA Written + SSB Interview + Medical',
    region_availability: 'All India Selection (Training at Khadakwasla, Pune & Service Academies)',
    education_stage: 'Class 12',
    careerTitles: ['Defence Officer']
  },
  {
    name: 'Combined Defence Services (CDS) / AFCAT Graduate Entry',
    type: 'certification',
    duration: '12 – 18 Months Academy Training',
    entrance_requirements: 'UG Degree (B.Tech/B.Sc./B.A.) + UPSC CDS or IAF AFCAT Exam + 5-Day SSB Interview',
    region_availability: 'Pan-India (IMA Dehradun, OTA Chennai, INA Ezhimala, AFA Dundigal)',
    education_stage: 'UG',
    careerTitles: ['Defence Officer']
  }
];

const OPPORTUNITIES = [
  // Software Engineer
  {
    title: 'Software Developer Intern (Web & APIs)',
    company: 'Zoho Corporation',
    type: 'internship',
    location: 'Chennai, Tamil Nadu',
    link: 'https://www.zoho.com/careers/',
    careerTitle: 'Software Engineer',
    stipend_or_salary: '₹20,000 – ₹30,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Associate Software Engineer (Fresher Graduate)',
    company: 'Infosys / TCS Digital Track',
    type: 'job',
    location: 'Bengaluru / Pune / Hyderabad',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Software Engineer',
    stipend_or_salary: '₹6.5 – ₹9 LPA',
    status: 'approved',
    source: 'ncs_api'
  },
  {
    title: 'Backend Engineering Summer Intern',
    company: 'Razorpay',
    type: 'internship',
    location: 'Bengaluru (Hybrid)',
    link: 'https://razorpay.com/jobs/',
    careerTitle: 'Software Engineer',
    stipend_or_salary: '₹45,000 / month',
    status: 'approved',
    source: 'curated'
  },

  // Data Scientist
  {
    title: 'Data Analytics & Python Intern',
    company: 'Fractal Analytics',
    type: 'internship',
    location: 'Mumbai / Bengaluru',
    link: 'https://fractal.ai/careers/',
    careerTitle: 'Data Scientist',
    stipend_or_salary: '₹25,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior Data Scientist (Graduate Hire)',
    company: 'Mu Sigma / Tiger Analytics',
    type: 'job',
    location: 'Chennai / Bengaluru',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Data Scientist',
    stipend_or_salary: '₹6 – ₹10 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // AI/ML Engineer
  {
    title: 'Applied AI & NLP Research Intern',
    company: 'Sarvam AI / Wadhwani AI',
    type: 'internship',
    location: 'Bengaluru / Mumbai',
    link: 'https://www.wadhwaniai.org/careers/',
    careerTitle: 'AI/ML Engineer',
    stipend_or_salary: '₹35,000 – ₹50,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior Machine Learning Engineer',
    company: 'Jio Platforms (AI Centre)',
    type: 'job',
    location: 'Navi Mumbai / Hyderabad',
    link: 'https://careers.jio.com/',
    careerTitle: 'AI/ML Engineer',
    stipend_or_salary: '₹9 – ₹14 LPA',
    status: 'approved',
    source: 'curated'
  },

  // Doctor
  {
    title: 'Compulsory Rotating Medical Internship (CRMI)',
    company: 'AIIMS / State Govt Medical Teaching Hospitals',
    type: 'internship',
    location: 'Pan-India (New Delhi, Bhopal, Patna, Chennai)',
    link: 'https://www.nmc.org.in/',
    careerTitle: 'Doctor',
    stipend_or_salary: '₹26,300 – ₹30,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior Resident Medical Officer (MBBS)',
    company: 'Apollo Hospitals / ESIC Government Hospitals',
    type: 'job',
    location: 'Delhi NCR / Hyderabad / Pan-India',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Doctor',
    stipend_or_salary: '₹8 – ₹12 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Nurse
  {
    title: 'Clinical Nursing Trainee (Fresh B.Sc. / GNM)',
    company: 'Narayana Health',
    type: 'internship',
    location: 'Bengaluru / Kolkata / Jaipur',
    link: 'https://www.narayanahealth.org/careers',
    careerTitle: 'Nurse',
    stipend_or_salary: '₹15,000 – ₹18,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Staff Nurse / Nursing Officer (NORCET / Private)',
    company: 'AIIMS & Central Govt Health Facilities',
    type: 'job',
    location: 'Pan-India',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Nurse',
    stipend_or_salary: '₹5.5 – ₹8.5 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Civil Engineer
  {
    title: 'Site Civil Engineering Intern (Metro & Bridges)',
    company: 'Larsen & Toubro (L&T Construction)',
    type: 'internship',
    location: 'Mumbai / Ahmedabad / Delhi NCR',
    link: 'https://www.larsentoubro.com/corporate/careers/',
    careerTitle: 'Civil Engineer',
    stipend_or_salary: '₹18,000 – ₹22,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Graduate Engineer Trainee (Civil)',
    company: 'Tata Projects',
    type: 'job',
    location: 'Hyderabad / Pan-India Sites',
    link: 'https://www.tataprojects.com/careers/',
    careerTitle: 'Civil Engineer',
    stipend_or_salary: '₹5 – ₹7.5 LPA',
    status: 'approved',
    source: 'curated'
  },

  // Mechanical Engineer
  {
    title: 'EV Powertrain & CAD Design Intern',
    company: 'Tata Motors / Ather Energy',
    type: 'internship',
    location: 'Pune / Bengaluru',
    link: 'https://www.tatamotors.com/careers/',
    careerTitle: 'Mechanical Engineer',
    stipend_or_salary: '₹20,000 – ₹25,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Graduate Engineer Trainee (Manufacturing & R&D)',
    company: 'Mahindra & Mahindra',
    type: 'job',
    location: 'Nashik / Chennai / Pune',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Mechanical Engineer',
    stipend_or_salary: '₹5.5 – ₹8 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Chartered Accountant
  {
    title: 'CA Articleship Trainee (Audit & Direct Tax)',
    company: 'Deloitte India / Regional CA Firms',
    type: 'internship',
    location: 'Mumbai / Delhi NCR / Ahmedabad',
    link: 'https://www.icai.org/',
    careerTitle: 'Chartered Accountant',
    stipend_or_salary: '₹15,000 – ₹25,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Assistant Manager — Statutory Audit & Finance',
    company: 'ICICI Bank / EY India',
    type: 'job',
    location: 'Mumbai / Gurugram / Bengaluru',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Chartered Accountant',
    stipend_or_salary: '₹9 – ₹13 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Lawyer
  {
    title: 'Legal Research & Litigation Intern',
    company: 'Shardul Amarchand Mangaldas / High Court Chambers',
    type: 'internship',
    location: 'New Delhi / Mumbai / Bengaluru',
    link: 'https://www.barcouncilofindia.org/',
    careerTitle: 'Lawyer',
    stipend_or_salary: '₹12,000 – ₹25,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior Legal Associate (Corporate & Contracts)',
    company: 'Khaitan & Co / In-House Legal Teams',
    type: 'job',
    location: 'Mumbai / Delhi NCR',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Lawyer',
    stipend_or_salary: '₹6 – ₹15 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Teacher
  {
    title: 'Teaching Fellowship (K-12 STEM & English)',
    company: 'Teach For India',
    type: 'internship',
    location: 'Delhi / Mumbai / Pune / Hyderabad / Chennai',
    link: 'https://www.teachforindia.org/fellowship',
    careerTitle: 'Teacher',
    stipend_or_salary: '₹23,000 / month + housing allowance',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Trained Graduate Teacher (TGT) — Maths / Science / English',
    company: 'Kendriya Vidyalaya Sangathan (KVS) & Navodaya Schools',
    type: 'job',
    location: 'Pan-India',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Teacher',
    stipend_or_salary: '₹5.5 – ₹7.5 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Graphic Designer
  {
    title: 'Visual & Brand Design Intern',
    company: 'Canva / Swiggy Design Studio',
    type: 'internship',
    location: 'Bengaluru / Remote India',
    link: 'https://internship.aicte-india.org/',
    careerTitle: 'Graphic Designer',
    stipend_or_salary: '₹18,000 – ₹28,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior Graphic & UI Designer',
    company: 'Nykaa / Creative Digital Agencies',
    type: 'job',
    location: 'Mumbai / Gurugram / Remote',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Graphic Designer',
    stipend_or_salary: '₹4.5 – ₹7.5 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Journalist
  {
    title: 'Editorial & Fact-Check Reporting Intern',
    company: 'The Hindu / Scroll / Regional News Desks',
    type: 'internship',
    location: 'Chennai / New Delhi / Remote',
    link: 'https://www.thehindu.com/',
    careerTitle: 'Journalist',
    stipend_or_salary: '₹12,000 – ₹18,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Sub-Editor & Digital Reporter',
    company: 'Press Trust of India (PTI) / Indian Express',
    type: 'job',
    location: 'New Delhi / Mumbai / State Capitals',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Journalist',
    stipend_or_salary: '₹4 – ₹6.5 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Digital Marketer
  {
    title: 'SEO & Social Media Growth Intern',
    company: 'boAt Lifestyle / D2C Startups',
    type: 'internship',
    location: 'Delhi NCR / Mumbai / Remote',
    link: 'https://internship.aicte-india.org/',
    careerTitle: 'Digital Marketer',
    stipend_or_salary: '₹15,000 – ₹22,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Performance Marketing Executive',
    company: 'Meesho / Flipkart Commerce',
    type: 'job',
    location: 'Bengaluru / Remote',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Digital Marketer',
    stipend_or_salary: '₹5 – ₹8.5 LPA',
    status: 'approved',
    source: 'ncs_api'
  },

  // Entrepreneur
  {
    title: 'Entrepreneur-in-Residence (EIR) Campus Fellowship',
    company: 'Atal Innovation Mission / IIT Incubation Cells',
    type: 'internship',
    location: 'Pan-India (Chennai, Kanpur, Hyderabad, Ahmedabad)',
    link: 'https://aim.gov.in/',
    careerTitle: 'Entrepreneur',
    stipend_or_salary: '₹25,000 – ₹30,000 / month fellowship',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Founder’s Office / Venture Operations Associate',
    company: 'Early-Stage Seed Startups (Startup India Network)',
    type: 'job',
    location: 'Bengaluru / Gurugram / Mumbai',
    link: 'https://www.startupindia.gov.in/',
    careerTitle: 'Entrepreneur',
    stipend_or_salary: '₹6 – ₹11 LPA + Equity',
    status: 'approved',
    source: 'curated'
  },

  // Pilot
  {
    title: 'Flight Dispatch & Ground Operations Trainee',
    company: 'IndiGo / Air India',
    type: 'internship',
    location: 'Gurugram / Mumbai / Bengaluru',
    link: 'https://www.goindigo.in/careers.html',
    careerTitle: 'Pilot',
    stipend_or_salary: '₹20,000 – ₹30,000 / month',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Junior First Officer (CPL + Type Rating)',
    company: 'Air India / Akasa Air / IndiGo',
    type: 'job',
    location: 'Delhi / Mumbai / Bengaluru Bases',
    link: 'https://www.airindia.com/in/en/careers.html',
    careerTitle: 'Pilot',
    stipend_or_salary: '₹15 – ₹24 LPA starting',
    status: 'approved',
    source: 'curated'
  },

  // Defence Officer
  {
    title: 'NCC Special Entry / University Entry Scheme Orientation',
    company: 'Indian Armed Forces Recruiting Directorate',
    type: 'internship',
    location: 'Pan-India Training Wings',
    link: 'https://joinindianarmy.nic.in/',
    careerTitle: 'Defence Officer',
    stipend_or_salary: 'Academy Cadet Stipend ₹56,100 / month during final training',
    status: 'approved',
    source: 'curated'
  },
  {
    title: 'Commissioned Officer (Lieutenant / Flying Officer / Sub-Lieutenant)',
    company: 'Indian Army / Indian Air Force / Indian Navy',
    type: 'job',
    location: 'Pan-India Stations',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Defence Officer',
    stipend_or_salary: '₹10 – ₹14 LPA + Govt Quarters & Benefits',
    status: 'approved',
    source: 'ncs_api'
  },

  // Pending sample listings for Admin approval queue testing
  {
    title: 'AICTE National Internship — Full-Stack React & Node',
    company: 'NIC Digital India Cell',
    type: 'internship',
    location: 'New Delhi / Remote',
    link: 'https://internship.aicte-india.org/',
    careerTitle: 'Software Engineer',
    stipend_or_salary: '₹15,000 / month',
    status: 'pending',
    source: 'partner_board'
  },
  {
    title: 'Public Health Data Analyst Trainee',
    company: 'State Health Mission',
    type: 'internship',
    location: 'Jaipur, Rajasthan',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Data Scientist',
    stipend_or_salary: '₹18,000 / month',
    status: 'pending',
    source: 'ncs_api'
  },
  {
    title: 'Regional Youth Media Correspondent Intern',
    company: 'Prasar Bharati Digital',
    type: 'internship',
    location: 'Lucknow / Bhopal',
    link: 'https://www.ncs.gov.in/',
    careerTitle: 'Journalist',
    stipend_or_salary: '₹14,000 / month',
    status: 'pending',
    source: 'community'
  }
];

const RESOURCES = [
  // Tech, Coding, Data & AI
  {
    title: 'CodeWithHarry — Python, Web Dev & C++ Tutorials (Hindi + English)',
    description: 'Beginner-friendly YouTube playlists covering Python, HTML/CSS/JS, and coding basics from zero.',
    provider: 'YouTube — CodeWithHarry',
    type: 'youtube',
    url: 'https://www.youtube.com/@CodeWithHarry',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer', 'Graphic Designer'],
    skillNames: ['Python Programming', 'Web Development (HTML, CSS, JS)', 'Basic Computer & Office Tools']
  },
  {
    title: 'Apna College — Data Structures, Algorithms & Placement Prep',
    description: 'Structured YouTube courses on DSA, Java/C++, SQL, and software engineering interviews.',
    provider: 'YouTube — Apna College',
    type: 'youtube',
    url: 'https://www.youtube.com/@ApnaCollegeOfficial',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Software Engineer', 'AI/ML Engineer'],
    skillNames: ['Data Structures & Algorithms', 'SQL & Database Management', 'Logical & Analytical Thinking']
  },
  {
    title: 'freeCodeCamp.org — Full Computer Science & Tech Courses',
    description: 'Ad-free full-length YouTube courses on Python, full-stack web dev, SQL, cloud, and UI/UX.',
    provider: 'YouTube — freeCodeCamp',
    type: 'youtube',
    url: 'https://www.youtube.com/@freecodecamp',
    language: 'English',
    is_free: true,
    careerTitles: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer', 'Graphic Designer'],
    skillNames: [
      'Python Programming',
      'Web Development (HTML, CSS, JS)',
      'SQL & Database Management',
      'System Design & Cloud Architecture'
    ]
  },
  {
    title: 'StatQuest with Josh Starmer — Statistics & ML Clearly Explained',
    description: 'Visual, step-by-step YouTube videos making probability, statistics, and machine learning simple.',
    provider: 'YouTube — StatQuest',
    type: 'youtube',
    url: 'https://www.youtube.com/@statquest',
    language: 'English',
    is_free: true,
    careerTitles: ['Data Scientist', 'AI/ML Engineer'],
    skillNames: ['Statistics & Probability', 'Machine Learning & Deep Learning', 'Data Visualization (Excel / BI)']
  },
  {
    title: 'Krish Naik — End-to-End Data Science, GenAI & MLOps',
    description: 'Practical YouTube tutorials on Python data pipelines, deep learning, and deploying ML models.',
    provider: 'YouTube — Krish Naik',
    type: 'youtube',
    url: 'https://www.youtube.com/@krishnaik06',
    language: 'English',
    is_free: true,
    careerTitles: ['Data Scientist', 'AI/ML Engineer'],
    skillNames: ['Machine Learning & Deep Learning', 'MLOps & Model Deployment', 'Python Programming']
  },
  {
    title: '3Blue1Brown — Visual Linear Algebra, Calculus & Neural Networks',
    description: 'Intuitive animated YouTube series building deep intuition for higher mathematics and AI.',
    provider: 'YouTube — 3Blue1Brown',
    type: 'youtube',
    url: 'https://www.youtube.com/@3blue1brown',
    language: 'English',
    is_free: true,
    careerTitles: ['AI/ML Engineer', 'Data Scientist', 'Mechanical Engineer', 'Pilot'],
    skillNames: ['Mathematics & Numerical Fluency', 'Machine Learning & Deep Learning']
  },

  // Healthcare & Medicine
  {
    title: 'Khan Academy India — Class 10 & 12 Biology, Physics & Maths',
    description: 'Free NCERT-aligned YouTube video lessons in English and Hindi for strong science fundamentals.',
    provider: 'YouTube — Khan Academy India',
    type: 'youtube',
    url: 'https://www.youtube.com/@khanacademyindia',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Doctor', 'Nurse', 'Civil Engineer', 'Mechanical Engineer', 'Teacher', 'Pilot'],
    skillNames: [
      'Biology & Human Anatomy Basics',
      'Physics & Mechanics Fundamentals',
      'Mathematics & Numerical Fluency'
    ]
  },
  {
    title: 'Physics Wallah — NCERT Science & NEET/JEE Foundation',
    description: 'Accessible Indian YouTube lectures covering Class 10–12 Physics, Chemistry, and Biology.',
    provider: 'YouTube — Physics Wallah',
    type: 'youtube',
    url: 'https://www.youtube.com/@PhysicsWallah',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Doctor', 'Nurse', 'Civil Engineer', 'Mechanical Engineer', 'Software Engineer'],
    skillNames: ['Biology & Human Anatomy Basics', 'Physics & Mechanics Fundamentals', 'Mathematics & Numerical Fluency']
  },
  {
    title: 'Osmosis — Visual Human Anatomy & Clinical Concepts',
    description: 'Clear illustrated YouTube explainers on human organs, diseases, and patient care.',
    provider: 'YouTube — Osmosis',
    type: 'youtube',
    url: 'https://www.youtube.com/@osmosis',
    language: 'English',
    is_free: true,
    careerTitles: ['Doctor', 'Nurse'],
    skillNames: [
      'Biology & Human Anatomy Basics',
      'Clinical Diagnosis & Pharmacology',
      'Surgical & Emergency Procedures'
    ]
  },
  {
    title: 'RegisteredNurseRN — Practical Nursing & Patient Care Guides',
    description: 'Hands-on clinical demonstrations on checking vitals, first aid, and ICU patient monitoring.',
    provider: 'YouTube — RegisteredNurseRN',
    type: 'youtube',
    url: 'https://www.youtube.com/@RegisteredNurseRN',
    language: 'English',
    is_free: true,
    careerTitles: ['Nurse', 'Doctor'],
    skillNames: ['Patient Care & First Aid', 'ICU & Critical Care Nursing', 'Empathy & Active Listening']
  },

  // Engineering & Infrastructure
  {
    title: 'Practical Engineering — Civil Infrastructure & Bridges Explained',
    description: 'Engaging YouTube videos explaining how dams, bridges, roads, and concrete structures stay safe.',
    provider: 'YouTube — Practical Engineering',
    type: 'youtube',
    url: 'https://www.youtube.com/@PracticalEngineeringChannel',
    language: 'English',
    is_free: true,
    careerTitles: ['Civil Engineer'],
    skillNames: ['Structural & Material Analysis', 'Project & Construction Management', 'Physics & Mechanics Fundamentals']
  },
  {
    title: 'Real Engineering — Machines, EVs & Aerospace Systems',
    description: 'Deep visual explainers on engines, materials, turbines, and modern mechanical design.',
    provider: 'YouTube — Real Engineering',
    type: 'youtube',
    url: 'https://www.youtube.com/@RealEngineering',
    language: 'English',
    is_free: true,
    careerTitles: ['Mechanical Engineer', 'Pilot'],
    skillNames: ['Thermodynamics & Robotics Design', 'Physics & Mechanics Fundamentals', 'Structural & Material Analysis']
  },
  {
    title: 'AutoCAD 2D & 3D Beginner Full Courses (YouTube Search)',
    description: 'Step-by-step AutoCAD drafting tutorials for civil blueprints and mechanical CAD parts.',
    provider: 'YouTube Search — AutoCAD',
    type: 'youtube',
    url: 'https://www.youtube.com/results?search_query=autocad+full+course+beginners+civil+mechanical',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Civil Engineer', 'Mechanical Engineer'],
    skillNames: ['AutoCAD & Technical Drawing']
  },

  // Finance, Law & Business
  {
    title: 'ICAI BoS Official YouTube — CA Foundation, Inter & Final Lectures',
    description: 'Official free lectures by the Institute of Chartered Accountants of India for CA aspirants.',
    provider: 'YouTube — ICAI Official',
    type: 'youtube',
    url: 'https://www.youtube.com/@icaiorgtube',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Chartered Accountant'],
    skillNames: [
      'Financial Literacy & Accounting Basics',
      'Taxation & GST Compliance',
      'Statutory Audit & Corporate Finance'
    ]
  },
  {
    title: 'CA Rachana Ranade — Accounting, Finance & Investing Basics',
    description: 'Simple YouTube lessons on balance sheets, financial ratios, and personal finance.',
    provider: 'YouTube — CA Rachana Ranade',
    type: 'youtube',
    url: 'https://www.youtube.com/@CARachanaRanade',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Chartered Accountant', 'Entrepreneur'],
    skillNames: ['Financial Literacy & Accounting Basics', 'Fundraising, Strategy & P&L Ownership']
  },
  {
    title: 'Finology Legal — Indian Constitution, Law & CLAT Prep',
    description: 'Clear YouTube breakdowns of Indian laws, landmark judgments, and law entrance guidance.',
    provider: 'YouTube — Finology Legal',
    type: 'youtube',
    url: 'https://www.youtube.com/@FinologyLegal',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Lawyer', 'Journalist'],
    skillNames: ['Civics, Reading Comprehension & Logic', 'Legal Research & Drafting', 'Courtroom Advocacy & Negotiation']
  },
  {
    title: 'CLAT Legal Reasoning & Constitutional Law Playlists (YouTube)',
    description: 'Free YouTube lectures covering legal aptitude, contract law, and reading comprehension.',
    provider: 'YouTube Search — CLAT Prep',
    type: 'youtube',
    url: 'https://www.youtube.com/results?search_query=clat+legal+reasoning+basics+india',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Lawyer'],
    skillNames: ['Legal Research & Drafting', 'Civics, Reading Comprehension & Logic']
  },

  // Teaching, Creative, Media, Marketing & Entrepreneurship
  {
    title: "Let's LEARN — Child Pedagogy, B.Ed & CTET Preparation",
    description: 'India’s popular YouTube channel for aspiring teachers covering lesson planning and CTET.',
    provider: "YouTube — Let's LEARN",
    type: 'youtube',
    url: 'https://www.youtube.com/@LetsLEARN2016',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Teacher'],
    skillNames: [
      'Lesson Planning & Classroom Management',
      'Curriculum Design & EdTech Pedagogy',
      'Empathy & Active Listening'
    ]
  },
  {
    title: 'GFXMentor — Complete Graphic Design, Photoshop & Illustrator',
    description: 'Free full beginner playlists teaching typography, color theory, logos, and Adobe tools.',
    provider: 'YouTube — GFXMentor',
    type: 'youtube',
    url: 'https://www.youtube.com/@GFXMentor',
    language: 'Hindi / Urdu',
    is_free: true,
    careerTitles: ['Graphic Designer', 'Digital Marketer'],
    skillNames: ['Visual Sense & Color Basics', 'Figma & Adobe Design Suite', 'Brand Identity & UI/UX Systems']
  },
  {
    title: 'Figma Official — UI/UX & Design Systems Tutorials',
    description: 'Official YouTube tutorials for learning modern app interface design and prototyping in Figma.',
    provider: 'YouTube — Figma',
    type: 'youtube',
    url: 'https://www.youtube.com/@Figma',
    language: 'English',
    is_free: true,
    careerTitles: ['Graphic Designer'],
    skillNames: ['Figma & Adobe Design Suite', 'Brand Identity & UI/UX Systems']
  },
  {
    title: 'StudyIQ Education — Current Affairs, Governance & Policy',
    description: 'Daily analysis of Indian economy, civics, and public affairs useful for journalism and defence.',
    provider: 'YouTube — StudyIQ',
    type: 'youtube',
    url: 'https://www.youtube.com/@StudyIQEducationLtd',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Journalist', 'Defence Officer', 'Lawyer'],
    skillNames: ['Fact-Checking & Interviewing', 'Civics, Reading Comprehension & Logic', 'Writing & Storytelling']
  },
  {
    title: 'Journalism Reporting & Fact-Checking Fundamentals (YouTube)',
    description: 'Curated YouTube tutorials on interviewing, verifying sources, and news writing.',
    provider: 'YouTube Search — Journalism',
    type: 'youtube',
    url: 'https://www.youtube.com/results?search_query=journalism+reporting+fact+checking+basics',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Journalist'],
    skillNames: ['Writing & Storytelling', 'Fact-Checking & Interviewing', 'Investigative & Multimedia Reporting']
  },
  {
    title: 'WsCube Tech — Full Digital Marketing, SEO & Meta Ads',
    description: 'Practical YouTube tutorials on SEO, Google Ads, social media strategy, and freelancing.',
    provider: 'YouTube — WsCube Tech',
    type: 'youtube',
    url: 'https://www.youtube.com/@wscubetech',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Digital Marketer', 'Entrepreneur'],
    skillNames: ['SEO & Social Media Campaigns', 'Performance Marketing & Growth Analytics']
  },
  {
    title: 'Google Skillshop — Official Digital Marketing & Analytics Courses',
    description: 'Free self-paced certification courses directly from Google on Search Ads and Analytics.',
    provider: 'Google Skillshop',
    type: 'course',
    url: 'https://skillshop.withgoogle.com/',
    language: 'English',
    is_free: true,
    careerTitles: ['Digital Marketer'],
    skillNames: ['SEO & Social Media Campaigns', 'Performance Marketing & Growth Analytics']
  },
  {
    title: 'Y Combinator — How to Start a Startup & Talk to Users',
    description: 'World-class YouTube lectures on validating startup ideas, building MVPs, and customer discovery.',
    provider: 'YouTube — Y Combinator',
    type: 'youtube',
    url: 'https://www.youtube.com/@ycombinator',
    language: 'English',
    is_free: true,
    careerTitles: ['Entrepreneur'],
    skillNames: ['Market Research & Customer Discovery', 'Fundraising, Strategy & P&L Ownership']
  },
  {
    title: 'Startup India Learning Program — Free Entrepreneurship Course',
    description: 'Official Government of India 4-week online course covering business plans, legal setup, and funding.',
    provider: 'Startup India (Govt of India)',
    type: 'govt_portal',
    url: 'https://www.startupindia.gov.in/',
    language: 'English / Hindi',
    is_free: true,
    careerTitles: ['Entrepreneur'],
    skillNames: ['Market Research & Customer Discovery', 'Financial Literacy & Accounting Basics']
  },

  // Aviation & Defence
  {
    title: 'Captain Joe — Aviation, Navigation & Cockpit Procedures',
    description: 'Clear YouTube explanations on how planes fly, air traffic control, weather charts, and pilot life.',
    provider: 'YouTube — Captain Joe',
    type: 'youtube',
    url: 'https://www.youtube.com/@flywithcaptainjoe',
    language: 'English',
    is_free: true,
    careerTitles: ['Pilot'],
    skillNames: ['Navigation & Meteorology', 'Multi-Engine Instrument Flying', 'Crisis Decision-Making']
  },
  {
    title: 'DGCA India — Official Pilot Licensing & Medical Portal',
    description: 'Official Directorate General of Civil Aviation rules for Class 2/1 Medical and CPL exams.',
    provider: 'DGCA (Govt of India)',
    type: 'govt_portal',
    url: 'https://www.dgca.gov.in/',
    language: 'English',
    is_free: true,
    careerTitles: ['Pilot'],
    skillNames: ['Navigation & Meteorology', 'Teamwork & Discipline']
  },
  {
    title: 'UPSC NDA, CDS & SSB Interview Preparation (YouTube)',
    description: 'YouTube prep guides covering NDA/CDS syllabus, physical readiness, and 5-day SSB psychology tests.',
    provider: 'YouTube Search — NDA & SSB',
    type: 'youtube',
    url: 'https://www.youtube.com/results?search_query=upsc+nda+cds+ssb+interview+preparation',
    language: 'Hindi / English',
    is_free: true,
    careerTitles: ['Defence Officer'],
    skillNames: ['Physical Fitness & Field Tactics', 'Strategic Command & Leadership', 'Teamwork & Discipline']
  },

  // Pan-India Official Free Portals (Cross-Career)
  {
    title: 'SWAYAM & NPTEL — Free IIT / Central University Online Courses',
    description: 'Ministry of Education portal offering free video courses and optional low-cost certificates.',
    provider: 'SWAYAM / NPTEL (Govt of India)',
    type: 'course',
    url: 'https://swayam.gov.in/',
    language: 'English / Regional',
    is_free: true,
    careerTitles: [
      'Software Engineer',
      'Data Scientist',
      'AI/ML Engineer',
      'Civil Engineer',
      'Mechanical Engineer',
      'Chartered Accountant',
      'Teacher',
      'Lawyer'
    ],
    skillNames: [
      'Python Programming',
      'Data Structures & Algorithms',
      'Statistics & Probability',
      'AutoCAD & Technical Drawing',
      'Curriculum Design & EdTech Pedagogy'
    ]
  },
  {
    title: 'DIKSHA & NCERT — Free Class 10 & 12 Textbooks and Video Lessons',
    description: 'Official Government of India learning portal for school board concepts in 30+ Indian languages.',
    provider: 'DIKSHA / NCERT (Govt of India)',
    type: 'govt_portal',
    url: 'https://diksha.gov.in/',
    language: 'English / Hindi / Regional',
    is_free: true,
    careerTitles: ['Doctor', 'Nurse', 'Teacher', 'Civil Engineer', 'Mechanical Engineer', 'Software Engineer'],
    skillNames: [
      'Biology & Human Anatomy Basics',
      'Physics & Mechanics Fundamentals',
      'Mathematics & Numerical Fluency',
      'Clear Communication'
    ]
  },
  {
    title: 'Skill India Digital Hub — Free Vocational & Job-Ready Skills',
    description: 'Government of India portal offering free online courses on digital literacy, communication, and trades.',
    provider: 'Skill India Digital (MSDE)',
    type: 'govt_portal',
    url: 'https://www.skillindiadigital.gov.in/',
    language: 'English / Hindi / Regional',
    is_free: true,
    careerTitles: ['Graphic Designer', 'Digital Marketer', 'Entrepreneur', 'Nurse', 'Civil Engineer'],
    skillNames: ['Basic Computer & Office Tools', 'Clear Communication', 'Time Management & Collaboration']
  }
];

module.exports = {
  SKILLS,
  CAREERS,
  PATHWAYS,
  OPPORTUNITIES,
  RESOURCES
};
