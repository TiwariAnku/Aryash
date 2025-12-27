
// src/data/roundsData.js
// Contains all interview rounds for each stream specialization

const roundsData = {
  engineering: {
    aiml: [
      { id: 1, title: 'Aptitude', description: 'Quant, Logical reasoning, puzzles', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Machine Learning, Python, Deep Learning', type: 'quiz' },
      { id: 3, title: 'Tech Interview 1', description: 'Build simple ML models', type: 'practice' },
      { id: 4, title: 'Tech Interview 2', description: 'NLP/CNN problem solving', type: 'practice' },
      { id: 5, title: 'Managerial', description: 'Teamwork and decision-making', type: 'practice' },
      { id: 6, title: 'HR', description: 'HR questions and cultural fit', type: 'hr' }
    ],
    cse: [
      { id: 1, title: 'Aptitude', description: 'Numerical, logical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'DSA, DBMS, OS, CN', type: 'quiz' },
      { id: 3, title: 'Tech Interview 1', description: 'Data structure and algorithm problems', type: 'practice' },
      { id: 4, title: 'Tech Interview 2', description: 'System design and coding', type: 'practice' },
      { id: 5, title: 'Managerial', description: 'Problem solving & leadership', type: 'practice' },
      { id: 6, title: 'HR', description: 'Behavioral questions', type: 'hr' }
    ],
    mechanical: [
      { id: 1, title: 'Aptitude', description: 'Numerical, reasoning, mechanical aptitude', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Thermodynamics, Manufacturing, Design', type: 'quiz' },
      { id: 3, title: 'Technical Interview', description: 'Design, calculations, problem-solving', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Scenario based, project management', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & cultural questions', type: 'hr' }
    ],
    civil: [
      { id: 1, title: 'Aptitude', description: 'Numerical reasoning & spatial skills', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Structures, Surveying, Construction', type: 'quiz' },
      { id: 3, title: 'Technical Interview', description: 'Load calculation, design problems', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making, teamwork', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & ethics questions', type: 'hr' }
    ],
    electrical: [
      { id: 1, title: 'Aptitude', description: 'Quantitative and logical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Circuits, Power systems, Control', type: 'quiz' },
      { id: 3, title: 'Technical Interview', description: 'Problem solving & practical tasks', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Scenario based, leadership', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral questions', type: 'hr' }
    ]
  },

  management: {
    hr: [
      { id: 1, title: 'Aptitude', description: 'Quant & Logical reasoning', type: 'quiz' },
      { id: 2, title: 'HR Technical Test', description: 'HR policies, labor laws, recruitment', type: 'quiz' },
      { id: 3, title: 'Case Study / Role Play', description: 'Conflict resolution, recruitment planning', type: 'practice' },
      { id: 4, title: 'Managerial / Situational', description: 'Team management & problem-solving', type: 'practice' },
      { id: 5, title: 'HR / Cultural Fit', description: 'Communication skills and attitude', type: 'hr' }
    ],
    marketing: [
      { id: 1, title: 'Aptitude', description: 'Numerical & analytical reasoning', type: 'quiz' },
      { id: 2, title: 'Marketing Knowledge', description: 'Digital marketing, consumer behavior', type: 'quiz' },
      { id: 3, title: 'Case Study / Practical', description: 'Campaign planning, product strategy', type: 'practice' },
      { id: 4, title: 'Managerial / Situational', description: 'Decision making, creativity', type: 'practice' },
      { id: 5, title: 'HR / Cultural Fit', description: 'Presentation & communication', type: 'hr' }
    ],
    finance: [
      { id: 1, title: 'Aptitude', description: 'Numbers, data interpretation, financial calculations', type: 'quiz' },
      { id: 2, title: 'Finance Test', description: 'Accounting, budgeting, investment', type: 'quiz' },
      { id: 3, title: 'Case Study', description: 'Financial analysis, risk assessment', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making, ethics in finance', type: 'practice' },
      { id: 5, title: 'HR', description: 'Teamwork, communication', type: 'hr' }
    ],
    operations: [
      { id: 1, title: 'Aptitude', description: 'Analytical reasoning, problem-solving', type: 'quiz' },
      { id: 2, title: 'Operations Test', description: 'Supply chain, logistics, inventory', type: 'quiz' },
      { id: 3, title: 'Scenario Analysis', description: 'Process improvement, cost reduction', type: 'practice' },
      { id: 4, title: 'Managerial / Situational', description: 'Conflict resolution & decision-making', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication, teamwork, behavioral questions', type: 'hr' }
    ]
  },

  commerce: {
    accounting: [
      { id: 1, title: 'Aptitude', description: 'Numerical & logical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Financial & cost accounting', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Problem solving, case studies', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & analysis', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral questions', type: 'hr' }
    ],
    banking: [
      { id: 1, title: 'Aptitude', description: 'Quantitative & logical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Banking concepts & exams', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Scenario based problem solving', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication & teamwork', type: 'hr' }
    ],
    taxation: [
      { id: 1, title: 'Aptitude', description: 'Numerical & reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'GST, Income Tax basics', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Problem solving & case study', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Scenario handling', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & ethics', type: 'hr' }
    ],
    business: [
      { id: 1, title: 'Aptitude', description: 'Numerical & logical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Commerce fundamentals', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Case studies & problem solving', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & teamwork', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral questions', type: 'hr' }
    ]
  },

  arts: {
    psychology: [
      { id: 1, title: 'Aptitude', description: 'Logical & reasoning skills', type: 'quiz' },
      { id: 2, title: 'Technical', description: 'Human behavior, psychology basics', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Case studies, behavioral analysis', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making scenarios', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication & ethics', type: 'hr' }
    ],
    sociology: [
      { id: 1, title: 'Aptitude', description: 'Analytical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical', description: 'Social research & analysis', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Problem solving & case studies', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & teamwork', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication & ethics', type: 'hr' }
    ],
    literature: [
      { id: 1, title: 'Aptitude', description: 'Reasoning & verbal skills', type: 'quiz' },
      { id: 2, title: 'Technical', description: 'Critical thinking & analysis', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Case studies & writing', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & problem solving', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication & cultural fit', type: 'hr' }
    ],
    journalism: [
      { id: 1, title: 'Aptitude', description: 'Reasoning & comprehension', type: 'quiz' },
      { id: 2, title: 'Technical', description: 'Media, writing & reporting basics', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Scenario-based tasks', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & teamwork', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & communication', type: 'hr' }
    ]
  },

  'it-computer-science': {
    frontend: [
      { id: 1, title: 'Aptitude', description: 'Logical & quantitative reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'HTML, CSS, React', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Build UI components', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Team scenarios & problem solving', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & cultural fit', type: 'hr' }
    ],
    backend: [
      { id: 1, title: 'Aptitude', description: 'Numerical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Node.js, APIs, Databases', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'API & database exercises', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Decision making & teamwork', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & communication', type: 'hr' }
    ],
    fullstack: [
      { id: 1, title: 'Aptitude', description: 'Logical & numerical reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'Frontend + Backend exercises', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Full stack project tasks', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Team & problem solving scenarios', type: 'practice' },
      { id: 5, title: 'HR', description: 'Communication & ethics', type: 'hr' }
    ],
    cloud: [
      { id: 1, title: 'Aptitude', description: 'Quantitative & reasoning', type: 'quiz' },
      { id: 2, title: 'Technical Test', description: 'AWS, Docker, CI/CD', type: 'quiz' },
      { id: 3, title: 'Practice', description: 'Cloud deployment exercises', type: 'practice' },
      { id: 4, title: 'Managerial', description: 'Scenario based tasks', type: 'practice' },
      { id: 5, title: 'HR', description: 'Behavioral & cultural fit', type: 'hr' }
    ]
  },

  'general-freshers': {
    aptitude: [
      { id: 1, title: 'Aptitude', description: 'Quant & logical reasoning', type: 'quiz' },
      { id: 2, title: 'Practice', description: 'Problem solving exercises', type: 'practice' },
      { id: 3, title: 'HR', description: 'Behavioral & cultural fit', type: 'hr' }
    ],
    communication: [
      { id: 1, title: 'Communication', description: 'English & confidence', type: 'quiz' },
      { id: 2, title: 'Practice', description: 'Role plays & exercises', type: 'practice' },
      { id: 3, title: 'HR', description: 'Cultural fit & attitude', type: 'hr' }
    ],
    'hr-round': [
      { id: 1, title: 'HR', description: 'Behavioral & HR interview questions', type: 'hr' }
    ],
    resume: [
      { id: 1, title: 'Resume', description: 'Profile, projects, achievements', type: 'practice' }
    ]
  }
};

export default roundsData;
