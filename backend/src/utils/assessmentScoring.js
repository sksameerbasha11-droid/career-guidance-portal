/**
 * Shared 12-question self-assessment quiz and tag-based scoring engine.
 * Designed in simple, accessible language for Class 10, Class 12, and UG students in India.
 */

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Which school subject or activity do you enjoy the most?',
    helper: 'Think about what feels interesting even without exam pressure.',
    options: [
      {
        id: 'q1_a',
        label: 'Mathematics, puzzles, or solving logic problems',
        tags: ['math_analytics', 'coding', 'finance_accounting']
      },
      {
        id: 'q1_b',
        label: 'Biology, human health, or understanding how the body works',
        tags: ['healthcare', 'empathy_service']
      },
      {
        id: 'q1_c',
        label: 'Drawing, posters, photography, or visual crafts',
        tags: ['visual_creativity', 'marketing_persuasion']
      },
      {
        id: 'q1_d',
        label: 'Debating, reading news, writing essays, or social studies',
        tags: ['law_policy', 'writing_media', 'teaching_mentoring']
      }
    ]
  },
  {
    id: 'q2',
    question: 'If your school or college organizes an annual fest, what role would you pick?',
    helper: 'Choose the job you would happily volunteer for.',
    options: [
      {
        id: 'q2_a',
        label: 'Build the event registration website, app, or digital scorekeeper',
        tags: ['coding', 'ai_innovation']
      },
      {
        id: 'q2_b',
        label: 'Manage the budget, sponsor accounts, and ticket money',
        tags: ['finance_accounting', 'business_leadership']
      },
      {
        id: 'q2_c',
        label: 'Design the stage banners, reels, and promote the fest to get crowds',
        tags: ['visual_creativity', 'marketing_persuasion']
      },
      {
        id: 'q2_d',
        label: 'Lead the safety, discipline, and emergency coordination team',
        tags: ['discipline_service', 'business_leadership', 'aviation_navigation']
      }
    ]
  },
  {
    id: 'q3',
    question: 'What kind of everyday problem excites you to solve?',
    helper: 'Pick the challenge that sounds most rewarding.',
    options: [
      {
        id: 'q3_a',
        label: 'Automating boring tasks or teaching computers to recognize patterns',
        tags: ['ai_innovation', 'coding', 'math_analytics']
      },
      {
        id: 'q3_b',
        label: 'Designing stronger bridges, buildings, vehicles, or machines',
        tags: ['infrastructure_design', 'hardware_mechanics']
      },
      {
        id: 'q3_c',
        label: 'Helping a sick, stressed, or confused person feel better and supported',
        tags: ['healthcare', 'empathy_service', 'teaching_mentoring']
      },
      {
        id: 'q3_d',
        label: 'Finding why a small business is losing sales and fixing its plan',
        tags: ['business_leadership', 'marketing_persuasion', 'finance_accounting']
      }
    ]
  },
  {
    id: 'q4',
    question: 'Which kind of workplace feels right for you?',
    helper: 'Imagine where you would like spending your workday.',
    options: [
      {
        id: 'q4_a',
        label: 'A tech office or remote desk working with laptops, data, and software',
        tags: ['coding', 'math_analytics', 'ai_innovation']
      },
      {
        id: 'q4_b',
        label: 'A hospital, clinic, classroom, or community center helping people directly',
        tags: ['healthcare', 'empathy_service', 'teaching_mentoring']
      },
      {
        id: 'q4_c',
        label: 'Construction sites, factories, airfields, or outdoor field missions',
        tags: ['infrastructure_design', 'hardware_mechanics', 'aviation_navigation', 'discipline_service']
      },
      {
        id: 'q4_d',
        label: 'A courtroom, newsroom, creative studio, or startup meeting room',
        tags: ['law_policy', 'writing_media', 'visual_creativity', 'business_leadership']
      }
    ]
  },
  {
    id: 'q5',
    question: 'How do friends and teachers usually describe your strongest quality?',
    helper: 'Think about compliments people give you often.',
    options: [
      {
        id: 'q5_a',
        label: 'Logical, curious, and great at figuring out how tech or numbers work',
        tags: ['coding', 'math_analytics', 'ai_innovation', 'finance_accounting']
      },
      {
        id: 'q5_b',
        label: 'Patient, caring, and good at explaining things clearly to others',
        tags: ['empathy_service', 'teaching_mentoring', 'healthcare']
      },
      {
        id: 'q5_c',
        label: 'Brave, disciplined, calm in pressure, and quick to take charge',
        tags: ['discipline_service', 'aviation_navigation', 'business_leadership']
      },
      {
        id: 'q5_d',
        label: 'Expressive, observant, persuasive, and full of fresh creative ideas',
        tags: ['visual_creativity', 'writing_media', 'marketing_persuasion', 'law_policy']
      }
    ]
  },
  {
    id: 'q6',
    question: 'Suppose you get a free Saturday to learn something new online. What do you pick?',
    helper: 'Pick the topic you would click first.',
    options: [
      {
        id: 'q6_a',
        label: 'Python coding, data charts, or building a simple AI chatbot',
        tags: ['coding', 'ai_innovation', 'math_analytics']
      },
      {
        id: 'q6_b',
        label: 'How aircraft fly, how engines work, or 3D CAD building models',
        tags: ['aviation_navigation', 'hardware_mechanics', 'infrastructure_design']
      },
      {
        id: 'q6_c',
        label: 'Stock markets, personal taxes, or how startups make money',
        tags: ['finance_accounting', 'business_leadership']
      },
      {
        id: 'q6_d',
        label: 'Graphic design tools, video storytelling, or social media growth',
        tags: ['visual_creativity', 'marketing_persuasion', 'writing_media']
      }
    ]
  },
  {
    id: 'q7',
    question: 'Which statement matches how you feel about rules, justice, and public issues?',
    helper: 'There is no right or wrong answer—be honest about your interest.',
    options: [
      {
        id: 'q7_a',
        label: 'I enjoy studying laws, arguing logically with facts, and protecting rights',
        tags: ['law_policy', 'writing_media']
      },
      {
        id: 'q7_b',
        label: 'I want to serve the nation directly in uniform or lead high-stakes missions',
        tags: ['discipline_service', 'aviation_navigation']
      },
      {
        id: 'q7_c',
        label: 'I prefer investigating real stories and sharing truthful news with the public',
        tags: ['writing_media', 'empathy_service']
      },
      {
        id: 'q7_d',
        label: 'I prefer building practical products, tools, or services that improve daily life',
        tags: ['infrastructure_design', 'coding', 'business_leadership', 'healthcare']
      }
    ]
  },
  {
    id: 'q8',
    question: 'What kind of hands-on or practical work makes you proud?',
    helper: 'Think about a finished result you would love to show someone.',
    options: [
      {
        id: 'q8_a',
        label: 'A physical machine, bridge model, robot, or mechanical prototype',
        tags: ['hardware_mechanics', 'infrastructure_design']
      },
      {
        id: 'q8_b',
        label: 'A working mobile app, clean dataset dashboard, or smart prediction model',
        tags: ['coding', 'math_analytics', 'ai_innovation']
      },
      {
        id: 'q8_c',
        label: 'A clean brand logo, poster campaign, or well-written article',
        tags: ['visual_creativity', 'writing_media', 'marketing_persuasion']
      },
      {
        id: 'q8_d',
        label: 'A student who finally understood a tough lesson or a patient recovering well',
        tags: ['teaching_mentoring', 'healthcare', 'empathy_service']
      }
    ]
  },
  {
    id: 'q9',
    question: 'How do you feel about high-pressure decisions where precision matters?',
    helper: 'Think about exams, team deadlines, or emergencies.',
    options: [
      {
        id: 'q9_a',
        label: 'I stay focused and follow checklists carefully—great for flying or emergencies',
        tags: ['aviation_navigation', 'discipline_service', 'healthcare']
      },
      {
        id: 'q9_b',
        label: 'I check every number twice—great for audits, balance sheets, or engineering safety',
        tags: ['finance_accounting', 'infrastructure_design', 'math_analytics']
      },
      {
        id: 'q9_c',
        label: 'I rally the team, take responsibility, and adapt the plan quickly',
        tags: ['business_leadership', 'law_policy']
      },
      {
        id: 'q9_d',
        label: 'I prefer steady creative or analytical focus rather than emergency situations',
        tags: ['visual_creativity', 'writing_media', 'coding', 'teaching_mentoring']
      }
    ]
  },
  {
    id: 'q10',
    question: 'When working in a group project, which part do you naturally take?',
    helper: 'Remember your last school or college group assignment.',
    options: [
      {
        id: 'q10_a',
        label: 'Writing the code, crunching the numbers, or analyzing survey charts',
        tags: ['coding', 'math_analytics', 'ai_innovation']
      },
      {
        id: 'q10_b',
        label: 'Designing the slides, creating visuals, and presenting persuasively',
        tags: ['visual_creativity', 'marketing_persuasion']
      },
      {
        id: 'q10_c',
        label: 'Coordinating teammates, setting goals, and dividing responsibilities',
        tags: ['business_leadership', 'discipline_service', 'teaching_mentoring']
      },
      {
        id: 'q10_d',
        label: 'Researching deep facts, checking rules, and writing the final report',
        tags: ['writing_media', 'law_policy', 'finance_accounting']
      }
    ]
  },
  {
    id: 'q11',
    question: 'Which long-term career reward matters most to you?',
    helper: 'Choose the impact you care about most.',
    options: [
      {
        id: 'q11_a',
        label: 'Building innovative technology or starting my own venture',
        tags: ['ai_innovation', 'coding', 'business_leadership']
      },
      {
        id: 'q11_b',
        label: 'Saving lives, caring for families, or educating the next generation',
        tags: ['healthcare', 'empathy_service', 'teaching_mentoring']
      },
      {
        id: 'q11_c',
        label: 'Respectable leadership in finance, law, aviation, or armed forces',
        tags: ['finance_accounting', 'law_policy', 'aviation_navigation', 'discipline_service']
      },
      {
        id: 'q11_d',
        label: 'Designing physical structures, machines, or creative media seen by millions',
        tags: ['infrastructure_design', 'hardware_mechanics', 'visual_creativity', 'marketing_persuasion']
      }
    ]
  },
  {
    id: 'q12',
    question: 'What kind of study path sounds realistic and exciting after your current class?',
    helper: 'Pick what aligns with your preparation style.',
    options: [
      {
        id: 'q12_a',
        label: 'Engineering, Computer Science, or Data & AI certifications (JEE / B.Tech / BCA)',
        tags: ['coding', 'math_analytics', 'ai_innovation', 'infrastructure_design', 'hardware_mechanics']
      },
      {
        id: 'q12_b',
        label: 'Medical, Nursing, or Teaching degrees (NEET / Nursing CET / B.Ed)',
        tags: ['healthcare', 'empathy_service', 'teaching_mentoring']
      },
      {
        id: 'q12_c',
        label: 'Commerce, Law, Management, or Armed Forces exams (CA / CLAT / BBA / NDA / DGCA)',
        tags: ['finance_accounting', 'law_policy', 'business_leadership', 'discipline_service', 'aviation_navigation']
      },
      {
        id: 'q12_d',
        label: 'Design, Media, Journalism, or Digital Marketing portfolio programs',
        tags: ['visual_creativity', 'writing_media', 'marketing_persuasion']
      }
    ]
  }
];

/**
 * Score quiz responses against all careers' interest_tags.
 * @param {Array<{question_id: string, selected_option_id?: string, selected_option?: string}>} answers
 * @param {Array<Object>} careers
 * @returns {{ normalizedResponses: Array, rankedAll: Array, topFive: Array }}
 */
function scoreAssessment(answers, careers) {
  const questionMap = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
  const tagWeights = new Map();
  const normalizedResponses = [];

  for (const ans of answers || []) {
    const q = questionMap.get(ans.question_id);
    if (!q) continue;

    const opt = q.options.find(
      (o) => o.id === ans.selected_option_id || o.label === ans.selected_option
    );
    if (!opt) continue;

    normalizedResponses.push({
      question_id: q.id,
      question_text: q.question,
      selected_option: opt.label,
      matched_tags: opt.tags
    });

    opt.tags.forEach((tag, idx) => {
      // Primary tag on an option gets higher weight than supporting tags
      const weight = idx === 0 ? 3 : idx === 1 ? 2 : 1.25;
      tagWeights.set(tag, (tagWeights.get(tag) || 0) + weight);
    });
  }

  const rawResults = careers.map((career) => {
    const tags = Array.isArray(career.interest_tags) ? career.interest_tags : [];
    let score = 0;
    const matchedTags = [];

    tags.forEach((tag, idx) => {
      const w = tagWeights.get(tag) || 0;
      if (w > 0) {
        matchedTags.push(tag);
        // Primary career interest tags (earlier in array) get slight priority
        const careerTagMultiplier = idx === 0 ? 1.35 : idx === 1 ? 1.15 : 1.0;
        score += w * careerTagMultiplier;
      }
    });

    const coverage = tags.length > 0 ? matchedTags.length / tags.length : 0;
    return {
      career,
      career_id: career._id,
      score: Number(score.toFixed(2)),
      coverage,
      matched_tags: matchedTags
    };
  });

  const maxScore = rawResults.reduce((max, item) => Math.max(max, item.score), 0);

  const rankedAll = rawResults
    .map((item) => {
      let matchPercentage = 25;
      if (maxScore > 0) {
        const relativeScore = item.score / maxScore;
        matchPercentage = Math.round(item.coverage * 46 + relativeScore * 50);
        matchPercentage = Math.max(18, Math.min(98, matchPercentage));
      }
      return {
        career_id: item.career_id,
        career: item.career,
        score: item.score,
        match_percentage: matchPercentage,
        matched_tags: item.matched_tags
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.match_percentage - a.match_percentage;
    });

  return {
    normalizedResponses,
    rankedAll,
    topFive: rankedAll.slice(0, 5)
  };
}

module.exports = {
  QUIZ_QUESTIONS,
  scoreAssessment
};
