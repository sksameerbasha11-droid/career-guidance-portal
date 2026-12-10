require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../database/connection');
const User = require('../models/User');
const Skill = require('../models/Skill');
const Career = require('../models/Career');
const Pathway = require('../models/Pathway');
const Opportunity = require('../models/Opportunity');
const Resource = require('../models/Resource');
const Assessment = require('../models/Assessment');
const { SKILLS, CAREERS, PATHWAYS, OPPORTUNITIES, RESOURCES } = require('./seedData');

async function runSeed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB. Clearing existing portal collections...');

    await Promise.all([
      User.deleteMany({}),
      Skill.deleteMany({}),
      Career.deleteMany({}),
      Pathway.deleteMany({}),
      Opportunity.deleteMany({}),
      Resource.deleteMany({}),
      Assessment.deleteMany({})
    ]);

    // 1. Insert Skills
    const insertedSkills = await Skill.insertMany(
      SKILLS.map((s) => ({
        name: s.name,
        category: s.category,
        level: s.level,
        description: s.description,
        career_ids: []
      }))
    );
    const skillByName = new Map(insertedSkills.map((s) => [s.name, s]));
    console.log(`Seeded ${insertedSkills.length} skills.`);

    // 2. Insert Careers with linked Skill IDs
    const careerDocs = CAREERS.map((c, index) => {
      const skillIds = c.skillNames
        .map((name) => skillByName.get(name)?._id)
        .filter(Boolean);

      return {
        title: c.title,
        description: c.description,
        industry: c.industry,
        daily_responsibilities: c.daily_responsibilities,
        work_environment: c.work_environment,
        salary_range: c.salary_range,
        growth_outlook: c.growth_outlook,
        interest_tags: c.interest_tags,
        skills: skillIds,
        // Realistic starter view counts so Admin Analytics immediately shows rich metrics
        views_count: Math.max(12, 120 - index * 6)
      };
    });

    const insertedCareers = await Career.insertMany(careerDocs);
    const careerByTitle = new Map(insertedCareers.map((c) => [c.title, c]));
    console.log(`Seeded ${insertedCareers.length} careers.`);

    // 3. Sync Skill.career_ids for true bidirectional many-to-many
    const skillToCareerIds = new Map();
    for (const career of insertedCareers) {
      for (const skillId of career.skills) {
        const key = skillId.toString();
        if (!skillToCareerIds.has(key)) skillToCareerIds.set(key, []);
        skillToCareerIds.get(key).push(career._id);
      }
    }
    const skillBulkOps = Array.from(skillToCareerIds.entries()).map(([skillId, careerIds]) => ({
      updateOne: {
        filter: { _id: new mongoose.Types.ObjectId(skillId) },
        update: { $set: { career_ids: careerIds } }
      }
    }));
    if (skillBulkOps.length > 0) {
      await Skill.bulkWrite(skillBulkOps);
    }

    // 4. Insert Pathways linked to Career IDs
    const pathwayDocs = PATHWAYS.map((p) => ({
      name: p.name,
      type: p.type,
      duration: p.duration,
      entrance_requirements: p.entrance_requirements,
      region_availability: p.region_availability,
      education_stage: p.education_stage,
      career_ids: p.careerTitles.map((t) => careerByTitle.get(t)?._id).filter(Boolean)
    }));
    const insertedPathways = await Pathway.insertMany(pathwayDocs);
    console.log(`Seeded ${insertedPathways.length} pathways.`);

    // 5. Insert Opportunities linked to Career ID
    const opportunityDocs = OPPORTUNITIES.map((o) => {
      const career = careerByTitle.get(o.careerTitle);
      return {
        title: o.title,
        company: o.company,
        type: o.type,
        location: o.location,
        link: o.link,
        career_id: career._id,
        status: o.status,
        stipend_or_salary: o.stipend_or_salary || '',
        source: o.source || 'curated'
      };
    });
    const insertedOpportunities = await Opportunity.insertMany(opportunityDocs);
    console.log(`Seeded ${insertedOpportunities.length} opportunities.`);

    // 5b. Insert Learning Resources linked to Career IDs and Skill IDs
    const resourceDocs = RESOURCES.map((r) => ({
      title: r.title,
      description: r.description,
      provider: r.provider,
      type: r.type,
      url: r.url,
      language: r.language || 'English',
      is_free: r.is_free !== false,
      career_ids: (r.careerTitles || []).map((t) => careerByTitle.get(t)?._id).filter(Boolean),
      skill_ids: (r.skillNames || []).map((n) => skillByName.get(n)?._id).filter(Boolean)
    }));
    const insertedResources = await Resource.insertMany(resourceDocs);
    console.log(`Seeded ${insertedResources.length} learning resources.`);

    // 6. Create Admin and Demo Student accounts (use .create so pre-save password hashing triggers)
    const adminUser = await User.create({
      name: 'Portal Administrator',
      email: 'admin@portal.com',
      password: 'Admin@123',
      role: 'admin',
      education_stage: 'UG',
      saved_careers: [],
      my_skills: []
    });

    const softwareCareer = careerByTitle.get('Software Engineer');
    const dataCareer = careerByTitle.get('Data Scientist');
    const doctorCareer = careerByTitle.get('Doctor');

    const demoSkills = [
      'Logical & Analytical Thinking',
      'Clear Communication',
      'Basic Computer & Office Tools',
      'Mathematics & Numerical Fluency'
    ]
      .map((name) => skillByName.get(name)?._id)
      .filter(Boolean);

    const demoStudent = await User.create({
      name: 'Aarav Sharma',
      email: 'student@portal.com',
      password: 'Student@123',
      role: 'student',
      education_stage: 'Class 12',
      saved_careers: [softwareCareer?._id, dataCareer?._id].filter(Boolean),
      my_skills: demoSkills
    });

    // Additional sample students so admin analytics shows multi-stage usage
    await User.create([
      {
        name: 'Priya Nair',
        email: 'priya.class10@example.com',
        password: 'Student@123',
        role: 'student',
        education_stage: 'Class 10',
        saved_careers: [doctorCareer?._id, softwareCareer?._id].filter(Boolean),
        my_skills: demoSkills.slice(0, 2)
      },
      {
        name: 'Rohan Verma',
        email: 'rohan.ug@example.com',
        password: 'Student@123',
        role: 'student',
        education_stage: 'UG',
        saved_careers: [dataCareer?._id].filter(Boolean),
        my_skills: demoSkills
      }
    ]);

    console.log('Seeded users:');
    console.log(`  Admin:   ${adminUser.email} / Admin@123`);
    console.log(`  Student: ${demoStudent.email} / Student@123`);

    console.log('Database seeding completed successfully!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
