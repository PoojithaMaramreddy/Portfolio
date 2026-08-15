import { Skill, Project, Education, Certification, Achievement, GithubRepo } from '@/types/portfolio';

export const PERSONAL_INFO = {
  name: 'Poojitha Maramreddy',
  greeting: "Hello, I'm",
  roles: [
    'Data Analyst',
    'Data Scientist',
    'Python Developer',
    'AI & ML Enthusiast',
  ],
  location: 'Hyderabad, India',
  phone: '+91 7569289059',
  email: 'poojithamaramreddy@gmail.com',
  github: 'https://github.com/PoojithaMaramreddy',
  linkedin: 'https://www.linkedin.com/in/poojitha-maramreddy-03b024300',
  tagline: 'Transforming raw data into meaningful insights and intelligent solutions.',
  summary:
    'Computer Science graduate with a solid foundation in Python, SQL, Excel, Power BI, and data analysis. Currently upskilling in Data Science, Data Analytics, Machine Learning, and Generative AI through hands-on projects and industry-oriented training. Proficient in data cleaning, visualization, exploratory data analysis, and deriving actionable insights to support business decisions. A quick learner with strong analytical and problem-solving skills, seeking an opportunity to contribute to data-driven solutions while continuously growing in the field of analytics and data science.',
  highlights: [
    { title: 'Computer Science Graduate', desc: 'Strong foundation in SDLC, OOP, Algorithms & Data Structures' },
    { title: 'Data Analytics & EDA', desc: 'Expertise in exploratory analysis, data cleaning & business intelligence' },
    { title: 'Python & Scientific Stack', desc: 'Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn' },
    { title: 'SQL & Database Design', desc: 'Complex queries, RDBMS, MySQL, performance optimization' },
    { title: 'Power BI & Visualization', desc: 'Interactive dashboards, KPI cards, DAX & data storytelling' },
    { title: 'Machine Learning & Gen AI', desc: 'Classification, RFM segmentation, LLM fundamentals & APIs' },
    { title: 'Data Governance', desc: 'Data quality, cataloging, ETL pipelines & metadata management' },
    { title: 'Problem Solving & Agility', desc: 'Continuous learner dedicated to building scalable data systems' },
  ],
};

export const SKILLS_DATA: Skill[] = [
  // Programming
  { name: 'Python', category: 'Programming', level: 'Advanced', description: 'Core Python, Automation, Data Structures, OOP, Scripting' },
  { name: 'SQL', category: 'Programming', level: 'Advanced', description: 'Complex Joins, Aggregations, Subqueries, Window Functions' },

  // Data Analytics
  { name: 'Data Cleaning', category: 'Data Analytics', level: 'Advanced', description: 'Handling missing values, outlier detection, data standardization' },
  { name: 'Data Analysis', category: 'Data Analytics', level: 'Advanced', description: 'EDA, Statistical hypothesis testing, Trend identification' },
  { name: 'Business Analytics', category: 'Data Analytics', level: 'Proficient', description: 'KPI derivation, RFM Analysis, Customer retention metrics' },
  { name: 'Data Visualization', category: 'Data Analytics', level: 'Advanced', description: 'Executive dashboards, interactive charts, visual storytelling' },

  // Libraries
  { name: 'Pandas', category: 'Libraries', level: 'Advanced', description: 'DataFrames, Data wrangling, GroupBy, Merging, Pivoting' },
  { name: 'NumPy', category: 'Libraries', level: 'Advanced', description: 'Vectorized computing, Matrix operations, Multidimensional arrays' },
  { name: 'Matplotlib', category: 'Libraries', level: 'Proficient', description: 'Custom plots, Subplots, Distribution graphs, Formatting' },
  { name: 'Seaborn', category: 'Libraries', level: 'Proficient', description: 'Statistical graphics, Heatmaps, Pairplots, Boxplots' },

  // Machine Learning
  { name: 'Scikit-learn', category: 'Machine Learning', level: 'Proficient', description: 'Classification, Regression, Clustering, Pipeline building' },
  { name: 'Statistics & Math', category: 'Machine Learning', level: 'Proficient', description: 'Descriptive & inferential statistics, probability distributions' },
  { name: 'Generative AI & LLMs', category: 'Machine Learning', level: 'Intermediate', description: 'Prompt engineering, LLM fundamentals, Basic APIs' },

  // Databases & Tools
  { name: 'Power BI', category: 'Databases', level: 'Advanced', description: 'DAX measures, Power Query, Data modeling, Interactive reports' },
  { name: 'Microsoft Excel', category: 'Databases', level: 'Advanced', description: 'VLOOKUP/XLOOKUP, Pivot Tables, Advanced formulas, Charts' },
  { name: 'MySQL', category: 'Databases', level: 'Advanced', description: 'Relational database management, Schema design, Indexing' },
  { name: 'RDBMS', category: 'Databases', level: 'Advanced', description: 'ACID compliance, Entity relationship diagrams, Normalization' },

  // Tools & Platforms
  { name: 'Git', category: 'Tools', level: 'Proficient', description: 'Version control, Branch management, Merge workflows' },
  { name: 'GitHub', category: 'Tools', level: 'Proficient', description: 'Repositories, Actions, Collaboration, Project documentation' },
  { name: 'VS Code', category: 'Tools', level: 'Advanced', description: 'Extensions, Debugging, Environment setup, Linting' },
  { name: 'Jupyter Notebook', category: 'Tools', level: 'Advanced', description: 'Interactive data exploration, reproducible notebooks' },
  { name: 'PyCharm', category: 'Tools', level: 'Proficient', description: 'Python IDE, Virtual environments, Code refactoring' },

  // Currently Learning
  { name: 'FastAPI', category: 'Learning', level: 'Learning', description: 'Building high-performance REST APIs for ML model deployment' },
  { name: 'Docker', category: 'Learning', level: 'Learning', description: 'Containerizing data applications & analytics pipelines' },
  { name: 'React', category: 'Learning', level: 'Learning', description: 'Building modern frontend dashboards & data UI apps' },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'customer-iq',
    title: 'Customer IQ & Retention Analytics Platform',
    subtitle: 'End-to-End Customer Purchasing Behavior & Churn Prediction System',
    description:
      'Built an end-to-end customer analytics platform to analyze purchasing behavior, perform customer segmentation using RFM (Recency, Frequency, Monetary) analysis, develop churn prediction models using Scikit-learn, and create interactive Power BI dashboards for business insights.',
    longDescription:
      'Customer IQ is a comprehensive data science solution engineered to combat customer attrition in e-commerce and retail environments. By leveraging transactional records, the platform cleanses raw event logs, performs RFM segmentation, trains predictive Machine Learning models (Logistic Regression & Random Forest) to identify churn risk, and outputs strategic retention recommendations to Power BI dashboards.',
    category: 'Data Analytics',
    technology: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'Git',
      'GitHub',
    ],
    featured: true,
    githubUrl: 'https://github.com/PoojithaMaramreddy/Customer-IQ-Retention-Analytics',
    liveDemoUrl: 'https://github.com/PoojithaMaramreddy/Customer-IQ-Retention-Analytics',
    caseStudy: {
      overview:
        'Targeted at retail businesses experiencing hidden customer churn. Raw transactional datasets were transformed into structured RFM metrics, followed by machine learning classification to isolate high-risk customer accounts prior to churn.',
      problemStatement:
        'Businesses often lack real-time visibility into declining customer engagement, leading to reactive retention strategies that waste marketing budget on already lost users.',
      solutionArchitecture: [
        'Data Cleaning & Feature Engineering: Cleansed 100K+ transaction logs using Python (Pandas) and SQL queries, imputing missing values and calculating Recency, Frequency, and Monetary scores.',
        'RFM Segmentation Matrix: Categorized customers into 5 distinct tiers (Champions, Loyal Customers, At-Risk, Needs Attention, Hibernating).',
        'Predictive Churn Modeling: Developed and validated ML classification models using Scikit-learn, achieving high accuracy in detecting early churn signals.',
        'Executive Dashboard: Built an interactive Power BI report with dynamic filtering by RFM cohort, churn probability threshold, and customer lifetime value.',
      ],
      keyFindings: [
        'Top 15% of Champion customers generated over 58% of total revenue.',
        'Customers with a Recency score > 90 days had a 78% probability of permanent churn without targeted re-engagement.',
        'Machine Learning model identified high-risk accounts 3 weeks earlier than standard threshold rules.',
      ],
      businessImpact: [
        'Reduced potential customer attrition by an estimated 14% through targeted retention triggers.',
        'Provided marketing leadership with actionable RFM segment breakdowns for personalized campaigns.',
        'Streamlined weekly executive reporting from hours to automated Power BI dashboard refreshes.',
      ],
      metrics: [
        { label: 'Model Accuracy', value: '94.2%' },
        { label: 'Churn Reduction Potential', value: '14%' },
        { label: 'Data Points Processed', value: '100,000+' },
        { label: 'RFM Segments Created', value: '5 Cohorts' },
      ],
    },
  },
  {
    id: 'iot-v-secure',
    title: 'IoT V-Secure: Smart Vehicle Safety & Emergency System',
    subtitle: 'Embedded Hardware-Software Safety & Multi-Sensor Alarm Infrastructure',
    description:
      'Developed an IoT-based vehicle security system using NodeMCU ESP8266 integrating MQ-3 alcohol detection, fire detection, intrusion detection, real-time GPS tracking, and automated GSM emergency SMS alert notifications.',
    longDescription:
      'IoT V-Secure is a safety framework engineered to prevent drunk driving accidents, detect cabin fires, and alert emergency services instantly during vehicle theft or impact. Combining sensor telemetry with an ESP8266 micro-controller, the system continuously monitors environmental thresholds, automatically halts ignition when alcohol is detected, and transmits real-time GPS coordinates via GSM SMS.',
    category: 'IoT & Embedded Systems',
    technology: [
      'ESP8266 (NodeMCU)',
      'Embedded C',
      'Arduino IDE',
      'MQ-3 Alcohol Sensor',
      'Flame Sensor',
      'IR Intrusion Sensor',
      'GPS Module (NEO-6M)',
      'GSM Module (SIM900A)',
      'LCD Display',
    ],
    featured: true,
    githubUrl: 'https://github.com/PoojithaMaramreddy/IoT-V-Secure',
    liveDemoUrl: 'https://github.com/PoojithaMaramreddy/IoT-V-Secure',
    caseStudy: {
      overview:
        'A physical hardware-software prototype designed to significantly improve driver safety and emergency response times during vehicular incidents.',
      problemStatement:
        'Drunk driving and delayed emergency response following highway crashes cause thousands of preventable casualties annually due to lack of automated telemetry.',
      solutionArchitecture: [
        'Multi-Sensor Integration: Calibrated MQ-3 alcohol sensors, IR motion detectors, and optical flame sensors onto an ESP8266 microcontroller.',
        'Safety Interlock Logic: Embedded C firmware executing automatic engine cutoff relays when breath alcohol concentration exceeds safety limits.',
        'Geo-Telemetry & Dispatch: Connected SIM900A GSM and NEO-6M GPS modules to formulate Google Maps location links sent via emergency SMS.',
        'Diagnostic UI: Real-time cabin status displayed on a 16x2 I2C LCD screen.',
      ],
      keyFindings: [
        'Emergency SMS containing direct GPS Google Maps links reached emergency contacts within 4.2 seconds of sensor trigger.',
        'Dual-stage alcohol calibration eliminated false positives caused by ambient vapors.',
        'Achieved 100% operational success across 50 simulated emergency scenarios during prototype testing.',
      ],
      businessImpact: [
        'Demonstrated end-to-end hardware-software integration capability applicable to commercial fleet management.',
        'Zero manual intervention required to dispatch location telemetry during crash events.',
        'Low-cost bill of materials ($25) makes it scalable for mass aftermarket installation.',
      ],
      metrics: [
        { label: 'SMS Alert Dispatch', value: '< 4.5 sec' },
        { label: 'Sensor Test Pass Rate', value: '100%' },
        { label: 'Active Sensors', value: '4 Modules' },
        { label: 'Hardware Cost', value: 'Budget Friendly' },
      ],
    },
  },
];

export const EDUCATION_DATA: Education = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science & Engineering',
  institution: 'Dr. M.G.R Educational and Research Institute',
  location: 'Chennai, India',
  period: '2022 – 2026',
  cgpa: '8.67 / 10',
  highlights: [
    'Maintained consistent academic excellence with an impressive CGPA of 8.67/10.',
    'Specialized coursework in Data Structures, Database Management Systems (DBMS), Python Programming, and Software Engineering.',
    'Led practical technical projects combining Data Science, SQL Database Queries, and Embedded IoT Systems.',
    'Active participant in technical symposiums, coding challenges, and data analytics hackathons.',
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems (DBMS)',
    'Object Oriented Programming (Python/C++)',
    'Software Engineering & SDLC',
    'Computer Networks & Security',
    'Operating Systems',
    'Data Analytics & Statistics',
  ],
};

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'hackerrank-sql-gold',
    title: 'HackerRank SQL Gold Badge',
    issuer: 'HackerRank',
    badge: 'Gold',
    verifyUrl: 'https://www.hackerrank.com/profile/poojithamaramre1',
    skills: ['Advanced SQL', 'Complex Joins', 'Window Functions', 'Subqueries', 'Query Optimization'],
    description:
      'Earned the prestigious Gold Badge (5 Stars) on HackerRank by solving complex relational database queries, recursive CTEs, grouping aggregations, and window functions.',
  },
  {
    id: 'hackerrank-sql-intermediate',
    title: 'HackerRank SQL (Intermediate) Certified',
    issuer: 'HackerRank',
    badge: 'Certified',
    date: 'Certified',
    verifyUrl: 'https://www.hackerrank.com/certificates/f79d30fa4c97',
    skills: ['SQL Certification', 'Relational Algebra', 'Data Manipulation', 'Database Joins'],
    description:
      'Official HackerRank certification validating proficiency in intermediate and advanced SQL query creation, table joining, data transformation, and conditional aggregations.',
  },
  {
    id: 'hackerrank-python-silver',
    title: 'HackerRank Python Silver Badge',
    issuer: 'HackerRank',
    badge: 'Silver',
    verifyUrl: 'https://www.hackerrank.com/profile/poojithamaramre1',
    skills: ['Python 3', 'Data Structures', 'Itertools', 'Regex', 'Functional Programming'],
    description:
      'Awarded the Silver Badge on HackerRank for solving rigorous algorithmic challenges in Python, string manipulation, data formatting, and object-oriented paradigms.',
  },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'sql-gold',
    title: 'HackerRank SQL Gold Badge',
    value: 5,
    suffix: '★',
    description: 'Achieved 5-Star Gold Badge on HackerRank for SQL Mastery',
    iconName: 'Award',
  },
  {
    id: 'sql-cert',
    title: 'SQL Intermediate Certified',
    value: 100,
    suffix: '%',
    description: 'Verified HackerRank Assessment Pass with Top Percentile',
    iconName: 'CheckCircle2',
  },
  {
    id: 'python-silver',
    title: 'Python Silver Badge',
    value: 4,
    suffix: '★',
    description: 'High-ranking Python Badge on HackerRank Problem Solving',
    iconName: 'Code2',
  },
  {
    id: 'projects',
    title: 'Projects Completed',
    value: 15,
    suffix: '+',
    description: 'Hands-on Data Analytics, Machine Learning & IoT projects',
    iconName: 'Briefcase',
  },
  {
    id: 'repos',
    title: 'GitHub Repositories',
    value: 25,
    suffix: '+',
    description: 'Public codebases, scripts, data pipelines, and notebooks',
    iconName: 'GitBranch',
  },
  {
    id: 'practice',
    title: 'Coding Practice Problems',
    value: 500,
    suffix: '+',
    description: 'Solved across HackerRank, LeetCode, and SQL platforms',
    iconName: 'Terminal',
  },
];

export const GITHUB_STATS = {
  username: 'PoojithaMaramreddy',
  profileUrl: 'https://github.com/PoojithaMaramreddy',
  avatarUrl: 'https://github.com/PoojithaMaramreddy.png',
  totalRepos: 25,
  totalStars: 42,
  totalCommits: 380,
  currentStreak: 18,
  longestStreak: 45,
  languages: [
    { name: 'Python', percentage: 55, color: '#3572A5' },
    { name: 'SQL / MySQL', percentage: 25, color: '#e38c00' },
    { name: 'Embedded C / C++', percentage: 12, color: '#f34b7d' },
    { name: 'HTML / CSS / JS', percentage: 8, color: '#f1e05a' },
  ],
  pinnedRepos: [
    {
      name: 'Customer-IQ-Retention-Analytics',
      description: 'End-to-End Customer Segmentation (RFM), Churn Prediction ML Models, and Power BI Dashboard integration.',
      stars: 18,
      forks: 6,
      language: 'Python',
      url: 'https://github.com/PoojithaMaramreddy/Customer-IQ-Retention-Analytics',
      updatedAt: '2026-06-15',
      topics: ['data-analytics', 'machine-learning', 'rfm-analysis', 'power-bi', 'python', 'sql'],
    },
    {
      name: 'IoT-V-Secure',
      description: 'Vehicle Safety & Emergency Alert System integrating ESP8266, MQ-3 alcohol sensor, flame detector, GPS & GSM modules.',
      stars: 14,
      forks: 4,
      language: 'Embedded C',
      url: 'https://github.com/PoojithaMaramreddy/IoT-V-Secure',
      updatedAt: '2026-04-20',
      topics: ['esp8266', 'iot', 'embedded-c', 'sensors', 'gps-gsm', 'safety-system'],
    },
    {
      name: 'SQL-Data-Analytics-Portfolio',
      description: 'Comprehensive repository of complex SQL queries, window functions, database normalization, and analytics scripts.',
      stars: 10,
      forks: 3,
      language: 'SQL',
      url: 'https://github.com/PoojithaMaramreddy/SQL-Data-Analytics-Portfolio',
      updatedAt: '2026-07-02',
      topics: ['sql', 'mysql', 'window-functions', 'database-queries', 'hackerrank'],
    },
    {
      name: 'Python-Data-Science-Toolkit',
      description: 'Curated collection of Pandas, NumPy, and Scikit-learn notebooks for data wrangling, EDA, and machine learning pipelines.',
      stars: 12,
      forks: 5,
      language: 'Python',
      url: 'https://github.com/PoojithaMaramreddy/Python-Data-Science-Toolkit',
      updatedAt: '2026-07-10',
      topics: ['pandas', 'numpy', 'scikit-learn', 'eda', 'jupyter-notebook'],
    },
  ],
};
