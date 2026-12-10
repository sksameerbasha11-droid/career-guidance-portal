const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { SKILLS, CAREERS, PATHWAYS, OPPORTUNITIES, RESOURCES } = require('../seed/seedData');
const { QUIZ_QUESTIONS, scoreAssessment } = require('../utils/assessmentScoring');
const { getJwtSecret } = require('../middleware/auth');

function makeId(prefixNum, index) {
  return `${String(prefixNum).padStart(4, '0')}0000000000000000${String(index + 1).padStart(4, '0')}`;
}

function buildInitialStore() {
  const skills = SKILLS.map((s, i) => ({
    _id: makeId(1, i),
    name: s.name,
    category: s.category,
    level: s.level,
    description: s.description || '',
    career_ids: [],
    createdAt: new Date().toISOString()
  }));
  const skillByName = new Map(skills.map((s) => [s.name, s]));

  const careers = CAREERS.map((c, i) => {
    const skillIds = (c.skillNames || []).map((n) => skillByName.get(n)?._id).filter(Boolean);
    return {
      _id: makeId(2, i),
      title: c.title,
      description: c.description,
      industry: c.industry,
      daily_responsibilities: c.daily_responsibilities || [],
      work_environment: c.work_environment,
      salary_range: c.salary_range,
      growth_outlook: c.growth_outlook,
      interest_tags: c.interest_tags || [],
      skills: skillIds,
      views_count: Math.max(12, 120 - i * 6),
      createdAt: new Date().toISOString()
    };
  });
  const careerByTitle = new Map(careers.map((c) => [c.title, c]));

  // Bidirectional skill.career_ids sync
  for (const c of careers) {
    for (const sid of c.skills) {
      const sk = skills.find((x) => x._id === sid);
      if (sk && !sk.career_ids.includes(c._id)) {
        sk.career_ids.push(c._id);
      }
    }
  }

  const pathways = PATHWAYS.map((p, i) => ({
    _id: makeId(3, i),
    name: p.name,
    type: p.type,
    duration: p.duration,
    entrance_requirements: p.entrance_requirements,
    region_availability: p.region_availability,
    education_stage: p.education_stage,
    career_ids: (p.careerTitles || []).map((t) => careerByTitle.get(t)?._id).filter(Boolean),
    createdAt: new Date().toISOString()
  }));

  const opportunities = OPPORTUNITIES.map((o, i) => ({
    _id: makeId(4, i),
    title: o.title,
    company: o.company,
    type: o.type,
    location: o.location,
    link: o.link,
    career_id: careerByTitle.get(o.careerTitle)?._id,
    status: o.status || 'approved',
    stipend_or_salary: o.stipend_or_salary || '',
    source: o.source || 'curated',
    external_id: null,
    createdAt: new Date().toISOString()
  }));

  const resources = RESOURCES.map((r, i) => ({
    _id: makeId(5, i),
    title: r.title,
    description: r.description || '',
    provider: r.provider,
    type: r.type,
    url: r.url,
    language: r.language || 'English',
    is_free: r.is_free !== false,
    career_ids: (r.careerTitles || []).map((t) => careerByTitle.get(t)?._id).filter(Boolean),
    skill_ids: (r.skillNames || []).map((n) => skillByName.get(n)?._id).filter(Boolean),
    createdAt: new Date().toISOString()
  }));

  const adminPassHash = bcrypt.hashSync('Admin@123', 8);
  const studentPassHash = bcrypt.hashSync('Student@123', 8);

  const softwareId = careerByTitle.get('Software Engineer')?._id;
  const dataId = careerByTitle.get('Data Scientist')?._id;
  const doctorId = careerByTitle.get('Doctor')?._id;
  const demoSkillIds = [
    'Logical & Analytical Thinking',
    'Clear Communication',
    'Basic Computer & Office Tools',
    'Mathematics & Numerical Fluency'
  ]
    .map((n) => skillByName.get(n)?._id)
    .filter(Boolean);

  const users = [
    {
      _id: makeId(9, 0),
      name: 'Portal Administrator',
      email: 'admin@portal.com',
      passwordHash: adminPassHash,
      role: 'admin',
      education_stage: 'UG',
      saved_careers: [],
      my_skills: []
    },
    {
      _id: makeId(9, 1),
      name: 'Aarav Sharma',
      email: 'student@portal.com',
      passwordHash: studentPassHash,
      role: 'student',
      education_stage: 'Class 12',
      saved_careers: [softwareId, dataId].filter(Boolean),
      my_skills: [...demoSkillIds]
    },
    {
      _id: makeId(9, 2),
      name: 'Priya Nair',
      email: 'priya.class10@example.com',
      passwordHash: studentPassHash,
      role: 'student',
      education_stage: 'Class 10',
      saved_careers: [doctorId, softwareId].filter(Boolean),
      my_skills: demoSkillIds.slice(0, 2)
    },
    {
      _id: makeId(9, 3),
      name: 'Rohan Verma',
      email: 'rohan.ug@example.com',
      passwordHash: studentPassHash,
      role: 'student',
      education_stage: 'UG',
      saved_careers: [dataId].filter(Boolean),
      my_skills: [...demoSkillIds]
    }
  ];

  return {
    skills,
    careers,
    pathways,
    opportunities,
    resources,
    users,
    assessments: [],
    nextCounter: 100
  };
}

let cachedMemoryApp = null;

function createMemoryApp() {
  if (cachedMemoryApp) return cachedMemoryApp;

  const store = buildInitialStore();
  const app = express();

  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '1mb' }));

  const nextId = (prefix) => {
    store.nextCounter += 1;
    return makeId(prefix, store.nextCounter);
  };

  const signToken = (user) =>
    jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        education_stage: user.education_stage
      },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

  const safeUser = (u) => ({
    _id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    education_stage: u.education_stage,
    saved_careers: u.saved_careers || [],
    my_skills: u.my_skills || []
  });

  const resolveTokenUser = (req) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    try {
      const decoded = jwt.verify(authHeader.split(' ')[1], getJwtSecret());
      let user = store.users.find((u) => u._id === decoded.id);
      // Rehydrate registered student across cold/warm serverless containers from JWT claims
      if (!user && decoded.email) {
        user = {
          _id: decoded.id,
          name: decoded.name || 'Student',
          email: decoded.email,
          passwordHash: '',
          role: decoded.role || 'student',
          education_stage: decoded.education_stage || 'Class 12',
          saved_careers: [],
          my_skills: []
        };
        store.users.push(user);
      }
      return user || null;
    } catch {
      return null;
    }
  };

  const protect = (req, res, next) => {
    const user = resolveTokenUser(req);
    if (!user) return res.status(401).json({ message: 'Authentication required. Please log in.' });
    req.user = user;
    next();
  };

  const optionalAuth = (req, _res, next) => {
    req.user = resolveTokenUser(req);
    next();
  };

  const authorize = (...roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    next();
  };

  const populateCareer = (c) => ({
    ...c,
    skills: (c.skills || []).map((sid) => store.skills.find((s) => s._id === sid)).filter(Boolean)
  });

  const syncCareerSkills = (careerId, skillIds) => {
    const set = new Set(skillIds || []);
    for (const sk of store.skills) {
      const has = sk.career_ids.includes(careerId);
      if (set.has(sk._id) && !has) sk.career_ids.push(careerId);
      if (!set.has(sk._id) && has) sk.career_ids = sk.career_ids.filter((id) => id !== careerId);
    }
  };

  const syncSkillCareers = (skillId, careerIds) => {
    const set = new Set(careerIds || []);
    for (const c of store.careers) {
      const has = c.skills.includes(skillId);
      if (set.has(c._id) && !has) c.skills.push(skillId);
      if (!set.has(c._id) && has) c.skills = c.skills.filter((id) => id !== skillId);
    }
  };

  // Health
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      mode: 'free-serverless-memory',
      service: 'Career Guidance and Information Portal API'
    });
  });

  // Auth
  app.post('/api/auth/register', async (req, res) => {
    const { name, email, password, education_stage } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }
    const cleanEmail = String(email).toLowerCase().trim();
    if (store.users.some((u) => u.email === cleanEmail)) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }
    const stage = ['Class 10', 'Class 12', 'UG'].includes(education_stage)
      ? education_stage
      : 'Class 12';
    const passwordHash = await bcrypt.hash(String(password), 8);
    const user = {
      _id: nextId(9),
      name: String(name).trim(),
      email: cleanEmail,
      passwordHash,
      role: 'student',
      education_stage: stage,
      saved_careers: [],
      my_skills: []
    };
    store.users.push(user);
    res.status(201).json({ token: signToken(user), user: safeUser(user) });
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password.' });
    }
    const cleanEmail = String(email).toLowerCase().trim();
    const user = store.users.find((u) => u.email === cleanEmail);
    if (!user || !(await bcrypt.compare(String(password), user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    res.json({ token: signToken(user), user: safeUser(user) });
  });

  app.get('/api/auth/me', protect, (req, res) => {
    const u = req.user;
    res.json({
      user: {
        ...safeUser(u),
        saved_careers: (u.saved_careers || [])
          .map((cid) => store.careers.find((c) => c._id === cid))
          .filter(Boolean)
          .map((c) => ({
            _id: c._id,
            title: c.title,
            industry: c.industry,
            salary_range: c.salary_range,
            growth_outlook: c.growth_outlook,
            interest_tags: c.interest_tags,
            skills: c.skills
          })),
        my_skills: (u.my_skills || [])
          .map((sid) => store.skills.find((s) => s._id === sid))
          .filter(Boolean)
      }
    });
  });

  // Careers
  app.get('/api/careers/industries', (_req, res) => {
    const map = new Map();
    for (const c of store.careers) {
      if (!map.has(c.industry)) map.set(c.industry, []);
      map.get(c.industry).push(c.title);
    }
    const industries = Array.from(map.entries())
      .map(([name, titles]) => ({
        name,
        count: titles.length,
        sample_careers: titles.slice(0, 3)
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    res.json({ industries });
  });

  app.get('/api/careers', optionalAuth, (req, res) => {
    const { q, industry, interest, education_stage, sort } = req.query;
    let list = store.careers.slice();

    if (industry && industry !== 'all') {
      list = list.filter((c) => c.industry === industry);
    }
    if (interest && interest !== 'all') {
      list = list.filter((c) => (c.interest_tags || []).includes(interest));
    }
    if (q && q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(needle) ||
          c.description.toLowerCase().includes(needle) ||
          c.industry.toLowerCase().includes(needle) ||
          (c.interest_tags || []).some((t) => t.toLowerCase().includes(needle))
      );
    }
    if (education_stage && ['Class 10', 'Class 12', 'UG'].includes(education_stage)) {
      const validIds = new Set(
        store.pathways
          .filter((p) => p.education_stage === education_stage)
          .flatMap((p) => p.career_ids)
      );
      list = list.filter((c) => validIds.has(c._id));
    }

    let latestAssessment = null;
    const matchByCareerId = new Map();
    const rankByCareerId = new Map();

    if (req.user) {
      const userAssessments = store.assessments.filter((a) => a.user_id === req.user._id);
      latestAssessment = userAssessments[userAssessments.length - 1] || null;
      if (latestAssessment) {
        const answers = (latestAssessment.responses || []).map((r) => ({
          question_id: r.question_id,
          selected_option: r.selected_option
        }));
        const { rankedAll } = scoreAssessment(answers, list);
        rankedAll.forEach((item) => matchByCareerId.set(item.career_id, item.match_percentage));
        (latestAssessment.ranked_careers || []).forEach((item, idx) => {
          matchByCareerId.set(item.career_id, item.match_percentage);
          rankByCareerId.set(item.career_id, idx + 1);
        });
      }
    }

    const enriched = list.map((c) => {
      const stages = Array.from(
        new Set(
          store.pathways
            .filter((p) => (p.career_ids || []).includes(c._id))
            .map((p) => p.education_stage)
        )
      );
      return {
        ...populateCareer(c),
        education_stages: stages,
        match_percentage: matchByCareerId.has(c._id) ? matchByCareerId.get(c._id) : null,
        assessment_rank: rankByCareerId.has(c._id) ? rankByCareerId.get(c._id) : null
      };
    });

    if (sort === 'title') {
      enriched.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'popular') {
      enriched.sort((a, b) => (b.views_count || 0) - (a.views_count || 0));
    } else if (latestAssessment) {
      enriched.sort((a, b) => {
        const rA = a.assessment_rank || 999;
        const rB = b.assessment_rank || 999;
        if (rA !== rB) return rA - rB;
        return (b.match_percentage || 0) - (a.match_percentage || 0);
      });
    } else {
      enriched.sort((a, b) => (b.views_count || 0) - (a.views_count || 0));
    }

    res.json({
      careers: enriched,
      has_assessment: Boolean(latestAssessment),
      filters: {
        industries: Array.from(new Set(store.careers.map((c) => c.industry))).sort(),
        interests: Array.from(new Set(store.careers.flatMap((c) => c.interest_tags || []))).sort(),
        education_stages: ['Class 10', 'Class 12', 'UG']
      }
    });
  });

  app.get('/api/careers/:id', optionalAuth, (req, res) => {
    const career = store.careers.find((c) => c._id === req.params.id);
    if (!career) return res.status(404).json({ message: 'Career not found.' });
    if (req.query.skip_view !== '1') {
      career.views_count = (career.views_count || 0) + 1;
    }
    const pathways = store.pathways.filter((p) => (p.career_ids || []).includes(career._id));
    const opportunities = store.opportunities.filter(
      (o) => o.career_id === career._id && o.status === 'approved'
    );
    const skillSet = new Set(career.skills || []);
    const resources = store.resources
      .filter(
        (r) =>
          (r.career_ids || []).includes(career._id) ||
          (r.skill_ids || []).some((sid) => skillSet.has(sid))
      )
      .map((r) => ({
        ...r,
        skill_ids: (r.skill_ids || [])
          .map((sid) => store.skills.find((s) => s._id === sid))
          .filter(Boolean)
      }));

    let matchPercentage = null;
    if (req.user) {
      const userAssessments = store.assessments.filter((a) => a.user_id === req.user._id);
      const latest = userAssessments[userAssessments.length - 1];
      if (latest) {
        const saved = (latest.ranked_careers || []).find((rc) => rc.career_id === career._id);
        if (saved) matchPercentage = saved.match_percentage;
      }
    }

    res.json({
      career: { ...populateCareer(career), match_percentage: matchPercentage },
      pathways,
      opportunities,
      resources
    });
  });

  app.post('/api/careers', protect, authorize('admin'), (req, res) => {
    const career = {
      _id: nextId(2),
      title: req.body.title,
      description: req.body.description,
      industry: req.body.industry,
      daily_responsibilities: Array.isArray(req.body.daily_responsibilities)
        ? req.body.daily_responsibilities
        : [],
      work_environment: req.body.work_environment || '',
      salary_range: req.body.salary_range || '',
      growth_outlook: req.body.growth_outlook || '',
      interest_tags: Array.isArray(req.body.interest_tags) ? req.body.interest_tags : [],
      skills: Array.isArray(req.body.skills) ? req.body.skills : [],
      views_count: 0,
      createdAt: new Date().toISOString()
    };
    store.careers.push(career);
    syncCareerSkills(career._id, career.skills);
    res.status(201).json({ career: populateCareer(career) });
  });

  app.put('/api/careers/:id', protect, authorize('admin'), (req, res) => {
    const career = store.careers.find((c) => c._id === req.params.id);
    if (!career) return res.status(404).json({ message: 'Career not found.' });
    Object.assign(career, req.body, { _id: career._id, views_count: career.views_count });
    if (Array.isArray(req.body.skills)) syncCareerSkills(career._id, career.skills);
    res.json({ career: populateCareer(career) });
  });

  app.delete('/api/careers/:id', protect, authorize('admin'), (req, res) => {
    const idx = store.careers.findIndex((c) => c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Career not found.' });
    const [removed] = store.careers.splice(idx, 1);
    for (const sk of store.skills) {
      sk.career_ids = sk.career_ids.filter((id) => id !== removed._id);
    }
    for (const p of store.pathways) {
      p.career_ids = p.career_ids.filter((id) => id !== removed._id);
    }
    store.opportunities = store.opportunities.filter((o) => o.career_id !== removed._id);
    for (const r of store.resources) {
      r.career_ids = r.career_ids.filter((id) => id !== removed._id);
    }
    for (const u of store.users) {
      u.saved_careers = (u.saved_careers || []).filter((id) => id !== removed._id);
    }
    res.json({ message: 'Career deleted successfully.' });
  });

  // Skills
  app.get('/api/skills', (req, res) => {
    const { category, level, q } = req.query;
    let list = store.skills.slice();
    if (category && category !== 'all') list = list.filter((s) => s.category === category);
    if (level && level !== 'all') list = list.filter((s) => s.level === level);
    if (q && q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(needle) || s.description.toLowerCase().includes(needle)
      );
    }
    res.json({
      skills: list.map((s) => ({
        ...s,
        career_ids: (s.career_ids || [])
          .map((cid) => store.careers.find((c) => c._id === cid))
          .filter(Boolean)
          .map((c) => ({ _id: c._id, title: c.title, industry: c.industry }))
      }))
    });
  });

  app.post('/api/skills', protect, authorize('admin'), (req, res) => {
    const skill = {
      _id: nextId(1),
      name: req.body.name,
      category: req.body.category,
      level: req.body.level,
      description: req.body.description || '',
      career_ids: Array.isArray(req.body.career_ids) ? req.body.career_ids : [],
      createdAt: new Date().toISOString()
    };
    store.skills.push(skill);
    syncSkillCareers(skill._id, skill.career_ids);
    res.status(201).json({ skill });
  });

  app.put('/api/skills/:id', protect, authorize('admin'), (req, res) => {
    const skill = store.skills.find((s) => s._id === req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found.' });
    Object.assign(skill, req.body, { _id: skill._id });
    if (Array.isArray(req.body.career_ids)) syncSkillCareers(skill._id, skill.career_ids);
    res.json({ skill });
  });

  app.delete('/api/skills/:id', protect, authorize('admin'), (req, res) => {
    const idx = store.skills.findIndex((s) => s._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Skill not found.' });
    const [removed] = store.skills.splice(idx, 1);
    for (const c of store.careers) c.skills = c.skills.filter((id) => id !== removed._id);
    for (const r of store.resources) r.skill_ids = r.skill_ids.filter((id) => id !== removed._id);
    for (const u of store.users) u.my_skills = (u.my_skills || []).filter((id) => id !== removed._id);
    res.json({ message: 'Skill deleted successfully.' });
  });

  // Pathways
  app.get('/api/pathways', (req, res) => {
    const { education_stage, type, career_id } = req.query;
    let list = store.pathways.slice();
    if (education_stage && education_stage !== 'all') {
      list = list.filter((p) => p.education_stage === education_stage);
    }
    if (type && type !== 'all') list = list.filter((p) => p.type === type);
    if (career_id) list = list.filter((p) => (p.career_ids || []).includes(career_id));
    res.json({
      pathways: list.map((p) => ({
        ...p,
        career_ids: (p.career_ids || [])
          .map((cid) => store.careers.find((c) => c._id === cid))
          .filter(Boolean)
          .map((c) => ({ _id: c._id, title: c.title, industry: c.industry }))
      }))
    });
  });

  app.post('/api/pathways', protect, authorize('admin'), (req, res) => {
    const pw = { _id: nextId(3), ...req.body, createdAt: new Date().toISOString() };
    store.pathways.push(pw);
    res.status(201).json({ pathway: pw });
  });

  app.put('/api/pathways/:id', protect, authorize('admin'), (req, res) => {
    const pw = store.pathways.find((p) => p._id === req.params.id);
    if (!pw) return res.status(404).json({ message: 'Pathway not found.' });
    Object.assign(pw, req.body, { _id: pw._id });
    res.json({ pathway: pw });
  });

  app.delete('/api/pathways/:id', protect, authorize('admin'), (req, res) => {
    const idx = store.pathways.findIndex((p) => p._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Pathway not found.' });
    store.pathways.splice(idx, 1);
    res.json({ message: 'Pathway deleted successfully.' });
  });

  // Opportunities
  app.get('/api/opportunities', optionalAuth, (req, res) => {
    const { type, career_id, status, q, include_all } = req.query;
    let list = store.opportunities.slice();
    const isAdmin = req.user && req.user.role === 'admin';
    if (isAdmin && include_all === '1') {
      if (status && ['pending', 'approved'].includes(status)) {
        list = list.filter((o) => o.status === status);
      }
    } else {
      list = list.filter((o) => o.status === 'approved');
    }
    if (type && ['job', 'internship'].includes(type)) list = list.filter((o) => o.type === type);
    if (career_id) list = list.filter((o) => o.career_id === career_id);
    if (q && q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(
        (o) =>
          o.title.toLowerCase().includes(needle) ||
          o.company.toLowerCase().includes(needle) ||
          o.location.toLowerCase().includes(needle)
      );
    }
    res.json({
      opportunities: list.map((o) => {
        const c = store.careers.find((x) => x._id === o.career_id);
        return { ...o, career_id: c ? { _id: c._id, title: c.title, industry: c.industry } : null };
      })
    });
  });

  app.post('/api/opportunities', protect, authorize('admin'), (req, res) => {
    const opp = {
      _id: nextId(4),
      ...req.body,
      status: req.body.status || 'pending',
      source: req.body.source || 'curated',
      createdAt: new Date().toISOString()
    };
    store.opportunities.push(opp);
    res.status(201).json({ opportunity: opp });
  });

  app.put('/api/opportunities/:id', protect, authorize('admin'), (req, res) => {
    const opp = store.opportunities.find((o) => o._id === req.params.id);
    if (!opp) return res.status(404).json({ message: 'Opportunity not found.' });
    Object.assign(opp, req.body, { _id: opp._id });
    res.json({ opportunity: opp });
  });

  app.patch('/api/opportunities/:id/status', protect, authorize('admin'), (req, res) => {
    const opp = store.opportunities.find((o) => o._id === req.params.id);
    if (!opp) return res.status(404).json({ message: 'Opportunity not found.' });
    if (!['pending', 'approved'].includes(req.body.status)) {
      return res.status(400).json({ message: 'Status must be either pending or approved.' });
    }
    opp.status = req.body.status;
    res.json({ opportunity: opp });
  });

  app.delete('/api/opportunities/:id', protect, authorize('admin'), (req, res) => {
    const idx = store.opportunities.findIndex((o) => o._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Opportunity not found.' });
    store.opportunities.splice(idx, 1);
    res.json({ message: 'Opportunity deleted successfully.' });
  });

  // Resources
  app.get('/api/resources', (req, res) => {
    const { career_id, skill_id, type, is_free, q } = req.query;
    let list = store.resources.slice();
    if (career_id) list = list.filter((r) => (r.career_ids || []).includes(career_id));
    if (skill_id) list = list.filter((r) => (r.skill_ids || []).includes(skill_id));
    if (type && type !== 'all') list = list.filter((r) => r.type === type);
    if (is_free === 'true') list = list.filter((r) => r.is_free === true);
    if (q && q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(needle) ||
          r.description.toLowerCase().includes(needle) ||
          r.provider.toLowerCase().includes(needle)
      );
    }
    res.json({
      resources: list.map((r) => ({
        ...r,
        career_ids: (r.career_ids || [])
          .map((cid) => store.careers.find((c) => c._id === cid))
          .filter(Boolean)
          .map((c) => ({ _id: c._id, title: c.title, industry: c.industry })),
        skill_ids: (r.skill_ids || [])
          .map((sid) => store.skills.find((s) => s._id === sid))
          .filter(Boolean)
          .map((s) => ({ _id: s._id, name: s.name, level: s.level, category: s.category }))
      }))
    });
  });

  app.post('/api/resources', protect, authorize('admin'), (req, res) => {
    const resource = { _id: nextId(5), ...req.body, createdAt: new Date().toISOString() };
    store.resources.push(resource);
    res.status(201).json({ resource });
  });

  app.put('/api/resources/:id', protect, authorize('admin'), (req, res) => {
    const resource = store.resources.find((r) => r._id === req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });
    Object.assign(resource, req.body, { _id: resource._id });
    res.json({ resource });
  });

  app.delete('/api/resources/:id', protect, authorize('admin'), (req, res) => {
    const idx = store.resources.findIndex((r) => r._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Resource not found.' });
    store.resources.splice(idx, 1);
    res.json({ message: 'Resource deleted successfully.' });
  });

  // Assessments
  app.get('/api/assessments/questions', (_req, res) => {
    res.json({ questions: QUIZ_QUESTIONS });
  });

  app.post('/api/assessments/preview', (req, res) => {
    const { responses } = req.body || {};
    if (!Array.isArray(responses) || responses.length === 0) {
      return res.status(400).json({ message: 'Please answer the assessment questions.' });
    }
    const { topFive } = scoreAssessment(responses, store.careers);
    res.json({
      ranked_careers: topFive.map((item) => ({
        career_id: item.career,
        score: item.score,
        match_percentage: item.match_percentage,
        matched_tags: item.matched_tags
      }))
    });
  });

  app.post('/api/assessments', protect, (req, res) => {
    const { responses } = req.body || {};
    if (!Array.isArray(responses) || responses.length === 0) {
      return res.status(400).json({ message: 'Please answer the assessment questions.' });
    }
    const { normalizedResponses, topFive } = scoreAssessment(responses, store.careers);
    const assessment = {
      _id: nextId(6),
      user_id: req.user._id,
      responses: normalizedResponses,
      ranked_careers: topFive.map((item) => ({
        career_id: item.career_id,
        score: item.score,
        match_percentage: item.match_percentage,
        matched_tags: item.matched_tags
      })),
      createdAt: new Date().toISOString()
    };
    store.assessments.push(assessment);
    res.status(201).json({
      assessment: {
        ...assessment,
        ranked_careers: assessment.ranked_careers.map((rc) => ({
          ...rc,
          career_id: store.careers.find((c) => c._id === rc.career_id)
        }))
      }
    });
  });

  app.get('/api/assessments/latest', protect, (req, res) => {
    const list = store.assessments.filter((a) => a.user_id === req.user._id);
    const latest = list[list.length - 1] || null;
    if (!latest) return res.json({ assessment: null });
    res.json({
      assessment: {
        ...latest,
        ranked_careers: (latest.ranked_careers || []).map((rc) => ({
          ...rc,
          career_id: store.careers.find((c) => c._id === rc.career_id)
        }))
      }
    });
  });

  // User Dashboard & Preferences
  app.get('/api/users/me/dashboard', protect, (req, res) => {
    const u = req.user;
    const mySkillIds = new Set(u.my_skills || []);
    const mySkillsPopulated = (u.my_skills || [])
      .map((sid) => store.skills.find((s) => s._id === sid))
      .filter(Boolean);

    const savedCareersWithGap = (u.saved_careers || [])
      .map((cid) => store.careers.find((c) => c._id === cid))
      .filter(Boolean)
      .map((career) => {
        const populated = populateCareer(career);
        const required = populated.skills || [];
        const matched = required.filter((s) => mySkillIds.has(s._id));
        const missing = required.filter((s) => !mySkillIds.has(s._id));
        const readiness = required.length > 0 ? Math.round((matched.length / required.length) * 100) : 100;
        return {
          ...populated,
          skill_progress: {
            total_skills: required.length,
            completed_skills: matched.length,
            readiness_percentage: readiness,
            skill_gap_percentage: 100 - readiness,
            missing_skills: missing
          }
        };
      });

    const userAssessments = store.assessments.filter((a) => a.user_id === u._id);
    const rawLatest = userAssessments[userAssessments.length - 1] || null;
    const latestAssessment = rawLatest
      ? {
          ...rawLatest,
          ranked_careers: (rawLatest.ranked_careers || []).map((rc) => ({
            ...rc,
            career_id: store.careers.find((c) => c._id === rc.career_id)
          }))
        }
      : null;

    const targetIds = new Set(u.saved_careers || []);
    if (latestAssessment) {
      (latestAssessment.ranked_careers || []).slice(0, 3).forEach((rc) => {
        if (rc.career_id?._id) targetIds.add(rc.career_id._id);
      });
    }

    let recommendedPathways =
      targetIds.size > 0
        ? store.pathways.filter((p) => (p.career_ids || []).some((cid) => targetIds.has(cid)))
        : store.pathways.filter((p) => p.education_stage === u.education_stage).slice(0, 6);

    recommendedPathways = recommendedPathways.slice().sort((a, b) => {
      const aM = a.education_stage === u.education_stage ? 0 : 1;
      const bM = b.education_stage === u.education_stage ? 0 : 1;
      if (aM !== bM) return aM - bM;
      return a.name.localeCompare(b.name);
    });

    const missingIds = new Set(
      savedCareersWithGap.flatMap((c) => (c.skill_progress?.missing_skills || []).map((s) => s._id))
    );
    let recommendedResources = store.resources.filter(
      (r) =>
        (r.skill_ids || []).some((sid) => missingIds.has(sid)) ||
        (r.career_ids || []).some((cid) => targetIds.has(cid))
    );
    if (recommendedResources.length === 0) recommendedResources = store.resources.slice(0, 4);

    res.json({
      user: {
        _id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        education_stage: u.education_stage,
        my_skills: mySkillsPopulated
      },
      saved_careers: savedCareersWithGap,
      latest_assessment: latestAssessment,
      recommended_pathways: recommendedPathways,
      recommended_resources: recommendedResources.slice(0, 8).map((r) => ({
        ...r,
        skill_ids: (r.skill_ids || [])
          .map((sid) => store.skills.find((s) => s._id === sid))
          .filter(Boolean)
      }))
    });
  });

  app.put('/api/users/me/stage', protect, (req, res) => {
    const { education_stage } = req.body || {};
    if (!['Class 10', 'Class 12', 'UG'].includes(education_stage)) {
      return res.status(400).json({ message: 'Education stage must be Class 10, Class 12, or UG.' });
    }
    req.user.education_stage = education_stage;
    res.json({ user: safeUser(req.user) });
  });

  app.post('/api/users/me/bookmarks/:careerId', protect, (req, res) => {
    const { careerId } = req.params;
    if (!store.careers.some((c) => c._id === careerId)) {
      return res.status(404).json({ message: 'Career not found.' });
    }
    const exists = (req.user.saved_careers || []).includes(careerId);
    if (exists) {
      req.user.saved_careers = req.user.saved_careers.filter((id) => id !== careerId);
    } else {
      req.user.saved_careers.push(careerId);
    }
    res.json({ bookmarked: !exists, saved_careers: req.user.saved_careers });
  });

  app.put('/api/users/me/skills', protect, (req, res) => {
    const { my_skills, toggle_skill_id } = req.body || {};
    if (toggle_skill_id) {
      const exists = (req.user.my_skills || []).includes(toggle_skill_id);
      if (exists) {
        req.user.my_skills = req.user.my_skills.filter((id) => id !== toggle_skill_id);
      } else {
        req.user.my_skills.push(toggle_skill_id);
      }
    } else if (Array.isArray(my_skills)) {
      req.user.my_skills = Array.from(new Set(my_skills));
    } else {
      return res.status(400).json({ message: 'Provide my_skills array or toggle_skill_id.' });
    }
    res.json({
      my_skills: (req.user.my_skills || [])
        .map((sid) => store.skills.find((s) => s._id === sid))
        .filter(Boolean)
    });
  });

  // Admin Analytics
  app.get('/api/admin/analytics', protect, authorize('admin'), (_req, res) => {
    const students = store.users.filter((u) => u.role === 'student');
    const stageCounts = new Map();
    for (const st of students) {
      stageCounts.set(st.education_stage, (stageCounts.get(st.education_stage) || 0) + 1);
    }
    const bookmarkCounts = new Map();
    for (const u of store.users) {
      for (const cid of u.saved_careers || []) {
        bookmarkCounts.set(cid, (bookmarkCounts.get(cid) || 0) + 1);
      }
    }

    res.json({
      totals: {
        users: store.users.length,
        students: students.length,
        careers: store.careers.length,
        skills: store.skills.length,
        pathways: store.pathways.length,
        opportunities: store.opportunities.length,
        pending_opportunities: store.opportunities.filter((o) => o.status === 'pending').length,
        approved_opportunities: store.opportunities.filter((o) => o.status === 'approved').length,
        resources: store.resources.length,
        assessments: store.assessments.length
      },
      students_by_stage: Array.from(stageCounts.entries()).map(([stage, count]) => ({ stage, count })),
      most_viewed_careers: store.careers
        .slice()
        .sort((a, b) => (b.views_count || 0) - (a.views_count || 0))
        .slice(0, 8)
        .map((c) => ({
          _id: c._id,
          title: c.title,
          industry: c.industry,
          views_count: c.views_count,
          salary_range: c.salary_range
        })),
      most_bookmarked_careers: Array.from(bookmarkCounts.entries())
        .map(([cid, count]) => {
          const c = store.careers.find((x) => x._id === cid);
          return c ? { _id: c._id, title: c.title, industry: c.industry, bookmark_count: count } : null;
        })
        .filter(Boolean)
        .sort((a, b) => b.bookmark_count - a.bookmark_count)
        .slice(0, 8)
    });
  });

  app.use((req, res) => {
    res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
  });

  cachedMemoryApp = app;
  return cachedMemoryApp;
}

module.exports = createMemoryApp;
