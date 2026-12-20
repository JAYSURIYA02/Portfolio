const micro1Certificate = '/certificates/micro1-interview.jpg';
const internshipCertificate = '/certificates/inamigos-internship.pdf';

export const portfolioConfig = {
  seo: {
    title: 'Jay Suriya R — AI/ML, Data Science & Full-Stack Development',
    description: 'Explore Jay Suriya R’s work in computer vision, Hindi question generation, data analysis and full-stack development at IIIT Sri City.',
    url: 'https://jaysuriya-portfolio.vercel.app/',
    keywords:
      'Jay Suriya R, IIIT Sri City, Data Science, Full-Stack Development, NLP, Machine Learning, Computer Vision, YOLOv8, PyTorch, FastAPI, NestJS, React, Portfolio',
  },

  personal: {
    firstName: 'JAY',
    lastName: 'SURIYA R',
    fullName: 'JAY SURIYA R',
    initials: 'JAY SURIYA R',
    heroRole: 'AI / ML · DATA SCIENCE · FULL-STACK DEVELOPMENT',
    heroStatement: 'I’m a computer science student at IIIT Sri City. I build tools for visual inspection, Hindi question generation and coding practice.',
    location: 'Chennai, Tamil Nadu, India',
    institution: 'Indian Institute of Information Technology (IIIT) Sri City',
    degree: 'B.Tech in Computer Science and Engineering',
    expectedGraduation: '2024–2028 (Expected)',
    cgpa: '8.32 / 10',
    email: 'jaysuriya.rv@gmail.com',
    phone: '+91 6382982096',
    // Set to '/profile.jpg' for Hero 3D Core and '/about-portrait.jpg' for About section
    profileImage: '/profile.jpg',
    aboutImage: '/about-portrait.jpg',
  },

  documents: [
    { track: 'AI & Machine Learning', resume: '/Jay_Suriya_R_Resume.pdf', cv: '/documents/cv-aiml.pdf' },
    { track: 'Data Science', resume: '/documents/resume-ds.pdf', cv: '/documents/cv-ds.pdf' },
    { track: 'Full-Stack Development', resume: '/documents/resume-fsd.pdf', cv: '/documents/cv-fsd.pdf' },
  ],

  socials: {
    github: 'https://github.com/JAYSURIYA02',
    linkedin: 'https://www.linkedin.com/in/jay-suriya-963582323/',
    leetcode: 'https://leetcode.com/u/jaysuriya_r/',
    portfolio: 'https://jaysuriya-portfolio.vercel.app/',
    email: 'mailto:jaysuriya.rv@gmail.com',
  },

  navigation: [
    { label: 'HOME', href: '#hero', id: 'hero' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'WORK', href: '#work', id: 'work' },
    { label: 'EXPERIENCE', href: '#experience', id: 'experience' },
    { label: 'EDUCATION', href: '#education', id: 'education' },
    { label: 'ACHIEVEMENTS', href: '#achievements', id: 'achievements' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ],

  about: {
    heading: 'BEYOND THE CODE.',
    paragraphs: [
      'I’m Jay, a B.Tech student at IIIT Sri City, graduating in 2028. I’m interested in how machine learning systems behave when the data they rely on changes.',
      'For Prashn-Setu, my team and I built a tool that generates questions from Hindi textbooks. I compared the questions it produced using reference answers with those it produced when it had to find the answers itself.',
      'I evaluate Tamil-language AI responses for Outlier AI and compare how mobile agents perform for micro1. Outside that work, I build web apps like ReviseDSA, a tracker that schedules coding practice based on how confident you feel about each problem.',
    ],
    researchInterests: [
      'Computer Vision', 'Natural Language Processing', 'Anomaly Detection',
      'AI Evaluation', 'Data Visualization', 'Full-Stack Development',
    ],
  },

  skills: {
    tickerItems: [
      'PYTHON', 'PYTORCH', 'OPENCV', 'YOLOV8', 'INDICBART', 'SCIKIT-LEARN',
      'FASTAPI', 'NESTJS', 'TYPESCRIPT', 'REACT', 'PANDAS', 'NUMPY', 'MYSQL', 'PLOTLY',
    ],
    categories: [
      {
        index: '01',
        title: 'PROGRAMMING',
        accent: 'Languages',
        items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML / CSS'],
      },
      {
        index: '02',
        title: 'DATA SCIENCE',
        accent: 'Analysis & Visualization',
        items: [
          'NumPy', 'Pandas', 'SciPy', 'Matplotlib', 'Plotly', 'Streamlit', 'Data Cleaning',
          'Normalization', 'Aggregation', 'Exploratory Data Analysis', 'Spreadsheets',
        ],
      },
      {
        index: '03',
        title: 'ML & VISION',
        accent: 'Models & Evaluation',
        items: [
          'PyTorch', 'torchvision', 'scikit-learn', 'OpenCV', 'YOLOv8', 'DeepFace', 'MediaPipe',
          'CNNs & Autoencoders', 'Transfer Learning', 'Object Detection', 'Segmentation',
          'Multi-Object Tracking', 'Data Augmentation', 'Precision & Recall', 'F1', 'ROC-AUC', 'IoU',
        ],
      },
      {
        index: '04',
        title: 'LANGUAGE & AI',
        accent: 'NLP & Agent Evaluation',
        items: [
          'IndicBART', 'LoRA Fine-Tuning', 'Answer Extraction', 'Question Generation',
          'Beam Search', 'SacreBLEU', 'ROUGE-L', 'AI Agent Evaluation', 'Multimodal Annotation',
        ],
      },
      {
        index: '05',
        title: 'FULL-STACK',
        accent: 'Web Apps, APIs & Databases',
        items: [
          'React', 'Redux Toolkit', 'Vite', 'Node.js', 'Express.js', 'NestJS',
          'FastAPI', 'Flask', 'REST APIs', 'MySQL', 'SQLite',
        ],
      },
      {
        index: '06',
        title: 'TOOLS & CORE CS',
        accent: 'Foundations & Workflow',
        items: [
          'Git', 'GitHub', 'Jupyter Notebook', 'CUDA', 'Data Structures & Algorithms',
          'Object-Oriented Programming', 'Database Management Systems',
        ],
      },
    ],
  },

  projects: [
    {
      id: 'prashn-setu',
      category: 'Natural language processing',
      groups: ['ai'],
      title: 'PRASHN-SETU',
      description: 'I co-developed a tool that generates Hindi questions from NCERT textbooks. On 50 passages, an automated rubric rated 76% of questions valid with reference answers and 68% with automatically extracted answers.',
      technologies: ['IndicBART', 'LoRA', 'Beam search'],
      visualType: 'questions',
      repoUrl: 'https://github.com/JAYSURIYA02/Prashn-Setu-Automated-Question-Generation',
      status: 'Team project',
      architecture: [
        'Our eight-stage pipeline extracts candidate answers, generates questions from the surrounding sentences and flags questions without supporting evidence.',
        'We fine-tuned IndicBART for five epochs on 69,979 question pairs, then froze the base model and trained 1.18 million LoRA parameters.',
        'The fully fine-tuned model scored 27.33 ROUGE-L, 29.40 chrF++ and 10.20 SacreBLEU on 10,553 test examples.',
        'Replacing three hardcoded terms with general Hindi suffix rules gave the answer extractor 100% precision and 82% recall.',
      ],
      metrics: [
        { label: 'Training pairs', value: '69,979' },
        { label: 'LoRA share', value: '0.48%' },
        { label: 'ROUGE-L', value: '27.33' },
      ],
    },
    {
      id: 'revise-dsa',
      category: 'Full-stack',
      groups: ['fullstack'],
      title: 'REVISEDSA',
      description: 'I built a tracker for solved LeetCode problems. After each attempt, you rate your confidence and the app schedules the next review in one, three or seven days.',
      technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express.js', 'MySQL', 'Vite'],
      visualType: 'revision',
      repoUrl: 'https://github.com/JAYSURIYA02/Revise-DSA',
      status: 'Study tool',
      architecture: [
        'The React dashboard tracks total problems, pending reviews and high-confidence solutions. Redux Toolkit manages the dashboard state.',
        'Eight REST endpoints handle application health, problem records and review scheduling. Express middleware validates inputs and handles errors.',
        'Parameterized MySQL queries support search, filtering and updates to review dates.',
      ],
      metrics: [
        { label: 'Intervals', value: '1, 3, 7 days' },
        { label: 'REST endpoints', value: '8' },
        { label: 'Database', value: 'MySQL' },
      ],
    },
    {
      id: 'git-wrapped',
      category: 'Data science',
      groups: ['data'],
      title: 'GITWRAPPED',
      description: 'I built an interactive dashboard to explore a GitHub profile. It breaks down language use by code volume, ranks repositories by stars and shows how many repositories were created each year.',
      technologies: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'GitHub REST API'],
      visualType: 'analytics',
      repoUrl: 'https://github.com/JAYSURIYA02/git-wrapped',
      status: 'Dashboard',
      architecture: [
        'Fetched public repository data through the GitHub REST API and used Pandas to summarize stars, forks and creation dates.',
        'Excluded forked repositories and calculated each language’s share of total code bytes.',
        'Built three interactive Plotly charts in Streamlit for comparing language shares, the five most-starred repositories and annual activity.',
      ],
      metrics: [
        { label: 'Charts', value: '3' },
        { label: 'Ranking', value: 'Top 5 by stars' },
        { label: 'Language use', value: '% of bytes' },
      ],
    },
    {
      id: 'manufacturing-anomaly',
      category: 'Computer vision',
      groups: ['ai', 'data'],
      title: 'MANUFACTURING DEFECT DETECTION',
      description: 'I trained one autoencoder for each of the 15 MVTec AD categories using only defect-free images. The models learn to reconstruct normal products. Large differences between the input and reconstruction help locate defects.',
      technologies: ['Python', 'PyTorch', 'scikit-learn', 'SciPy', 'NumPy'],
      visualType: 'anomaly',
      repoUrl: 'https://github.com/JAYSURIYA02/Anomaly-detector-for-Manufacturing-products',
      status: 'Faculty-guided research',
      architecture: [
        'Split 3,629 normal images into 2,900 training and 729 validation examples. Tested five model iterations on bottles before training each model for 20 epochs on augmented 256 × 256 RGB images.',
        'Set thresholds from validation errors, smoothed pixel-level error maps with a Gaussian filter and compared the predicted masks with ground truth.',
        'Mean ROC-AUC was 0.665 across 1,725 test images and 0.753 at pixel level on the 1,258 defective images.',
        'Lowering the cutoff from the 99th to the 90th percentile of validation errors increased mean F1 from 0.229 to 0.364.',
      ],
      metrics: [
        { label: 'Test images', value: '1,725' },
        { label: 'Image ROC-AUC', value: '0.665' },
        { label: 'Pixel ROC-AUC', value: '0.753' },
      ],
    },
    {
      id: 'cloudpulse',
      category: 'Full-stack',
      groups: ['fullstack'],
      title: 'CLOUDPULSE',
      description: 'CloudPulse checks websites every minute, even with the dashboard closed. It sends Telegram alerts when a site goes down, comes back online or has an SSL certificate due to expire within seven days.',
      technologies: ['Python', 'FastAPI', 'JavaScript', 'Telegram Bot API', 'JSON'],
      visualType: 'monitor',
      repoUrl: 'https://github.com/JAYSURIYA02/CloudPulse',
      status: 'Monitoring',
      architecture: [
        'FastAPI background tasks run independently of the dashboard, which displays status, HTTP codes, latency and certificate expiration dates.',
        'The Telegram integration suppresses duplicate alerts for the same event.',
        'URL validation restricts private, local and reserved destinations. A JSON file stores the list of monitored websites.',
      ],
      metrics: [
        { label: 'Check interval', value: '60 seconds' },
        { label: 'SSL warning', value: '7 days' },
        { label: 'Alerts', value: 'Telegram' },
      ],
    },
    {
      id: 'grid-traffic-analysis',
      category: 'Computer vision',
      groups: ['data', 'ai'],
      title: 'GRID-BASED TRAFFIC ANALYSIS',
      description: 'I used motion between video frames to classify, count and estimate the speed of cars, vans and buses. I compared sequential and parallel implementations on the same footage to measure processing time and accuracy.',
      technologies: ['Python', 'OpenCV', 'NumPy', 'Pandas', 'Flask'],
      image: '/projects/traffic-calibration.png',
      secondaryImage: '/projects/traffic-flow.png',
      visualType: 'image',
      repoUrl: 'https://gitlab.com/jay-suriya-group/grid-based-traffic-analysis',
      status: 'Research',
      architecture: [
        'Compared consecutive frames and grouped adjacent grid cells showing motion to locate vehicles.',
        'Tracked vehicle centroids across frames and converted pixel distances into meters for speed estimates.',
        'Compared precision, recall, F1 scores and confusion matrices across grid resolutions on UA-DETRAC.',
      ],
      metrics: [
        { label: 'Dataset', value: 'UA-DETRAC' },
        { label: 'Classes', value: 'Car / Van / Bus' },
        { label: 'Modes', value: 'Sequential / Parallel' },
      ],
    },
    {
      id: 'swifttrack-logistics',
      category: 'Full-stack',
      groups: ['fullstack'],
      title: 'SWIFTTRACK',
      description: 'I developed role-based delivery workflows for SwiftTrack. Merchants dispatch orders, hub managers coordinate transfers and delivery agents update the status customers see.',
      technologies: ['NestJS', 'TypeScript', 'Node.js', 'React', 'SQLite'],
      visualType: 'swifttrack',
      repoUrl: 'https://github.com/IIIT-Sricity-FSD-2024-2028/38_TransitCoders',
      status: 'Logistics',
      architecture: [
        'Built interfaces for merchants, hub managers, delivery agents, customers and administrators.',
        'Implemented NestJS APIs for authentication, dispatch queues, inter-hub transfers and SQLite storage.',
        'Integrated pricing, payment handling, order management and revenue reporting.',
      ],
      metrics: [
        { label: 'User roles', value: '5' },
        { label: 'Backend', value: 'NestJS' },
        { label: 'Database', value: 'SQLite' },
      ],
    },
    {
      id: 'mysterious-road',
      category: 'Computer vision',
      groups: ['ai', 'data'],
      title: 'MYSTERIOUS ROAD TECHNOLOGY',
      description: 'At Nexsync, I trained a YOLOv8 detector to distinguish potholes from speed bumps. A separate segmentation model marks lanes so the team can inspect both outputs on road images.',
      technologies: ['Python', 'YOLOv8', 'OpenCV', 'Canny edge detection'],
      image: '/projects/road-detection.png',
      visualType: 'image',
      repoUrl: 'https://github.com/JAYSURIYA02/mysterious-road-detection',
      status: 'Nexsync',
      architecture: [
        'Standardized class labels and prepared 6,936 training images and 1,628 validation images for hazard detection.',
        'Combined detector predictions with lane segmentation masks and overlaid them on road scenes for inspection.',
      ],
      metrics: [
        { label: 'Training images', value: '6,936' },
        { label: 'Validation images', value: '1,628' },
        { label: 'Hazard classes', value: '2' },
      ],
    },
    {
      id: 'collegenator',
      category: 'Full-stack · Data',
      groups: ['fullstack', 'data'],
      title: 'COLLEGENATOR',
      description: 'I co-developed a guessing game for IIIT Sri City’s class of 2028. Each answer narrows the list of possible classmates and determines which question the game asks next.',
      technologies: ['Python', 'FastAPI', 'Pandas', 'HTML/CSS', 'JavaScript'],
      visualType: 'collegenator',
      repoUrl: 'https://github.com/JAYSURIYA02/Collegenator',
      demoUrl: 'https://collegenator.vercel.app/',
      status: 'Live demo',
      architecture: [
        'Cleaned and normalized student records, mapping academic branches, clubs, domains and roles into a consistent dataset.',
        'Built an adaptive M-way decision tree that selects questions using attributes of the remaining candidates.',
        'Connected the web interface to FastAPI for real-time filtering and deployed the frontend on Vercel.',
      ],
      metrics: [
        { label: 'Structure', value: 'M-way tree' },
        { label: 'API', value: 'FastAPI' },
        { label: 'Frontend', value: 'Vercel' },
      ],
    },
    {
      id: 'face-to-place-gesture',
      category: 'Computer vision',
      groups: ['ai'],
      title: 'FACE TO PLACE & GESTURE CONTROL',
      description: 'At Epoch, I built an attendance app that recognizes faces or reads QR codes. I also helped train a gesture controller that turns hand movements into game inputs.',
      technologies: ['Python', 'OpenCV', 'DeepFace', 'Pyzbar', 'Tkinter', 'MediaPipe'],
      visualType: 'vision-suite',
      repoUrl: 'https://github.com/JAYSURIYA02/FACE-TO-PLACE',
      secondaryGithubUrl: 'https://github.com/moparthipranav/GestureControl',
      secondaryGithubLabel: 'GestureControl repo',
      status: 'Epoch AI/ML',
      architecture: [
        'Built a Tkinter app using DeepFace with VGG-Face for matching faces and Pyzbar for decoding QR codes from camera frames.',
        'Contributed gesture data collection and augmentation for a MediaPipe controller for Subway Surfers.',
      ],
      metrics: [
        { label: 'Matching', value: 'VGG-Face' },
        { label: 'QR decoding', value: 'Pyzbar' },
        { label: 'Tracking', value: 'MediaPipe' },
      ],
    },
  ].map((project, i) => ({ ...project, number: String(i + 1).padStart(2, '0') })),

  experience: [
    {
      period: 'Nov 2026 – Present',
      roleType: 'FREELANCE · REMOTE',
      title: 'AI Trainer',
      organization: 'Outlier AI',
      highlight: 'Tamil & multimodal AI',
      bullets: [
        'Score Tamil-language responses against rubrics and use execution traces to explain where an agent missed an instruction.',
        'Write image descriptions and annotate differences between pairs of images for multimodal training.',
      ],
    },
    {
      period: 'Nov 2026 – Present',
      roleType: 'FREELANCE · REMOTE',
      title: 'AI Agent Evaluator & Video Data Annotation Specialist',
      organization: 'micro1',
      highlight: 'Mobile agents · Audio & video',
      bullets: [
        'Compare two agents on identical mobile tasks, recording completion, output quality, user control and time taken.',
        'Check AI-generated descriptions against audio and video clips and flag inaccuracies.',
      ],
      links: [{ label: 'AI interview certificate', url: micro1Certificate }],
    },
    {
      period: '24 Jun 2026 – 12 Jul 2026',
      roleType: 'INTERNSHIP',
      title: 'AI Data Analytics Intern',
      organization: 'InAmigos Foundation',
      highlight: '5 sectors · 15+ opportunities',
      bullets: [
        'Compared NGO initiatives in education, healthcare, women’s empowerment, animal welfare and conservation.',
        'Tracked eligibility, application links and deadlines for 15+ internships, fellowships and volunteer roles across India.',
        'Used AI to summarize the research and proposed five strategies for fundraising, volunteer engagement and outreach.',
      ],
      links: [{ label: 'Internship certificate', url: internshipCertificate }],
    },
    {
      period: 'Aug 2025 – Aug 2026',
      roleType: 'CLUB LEADERSHIP',
      title: 'Core Member — Computer Vision Domain',
      organization: 'Epoch AI/ML Club, IIIT Sri City',
      highlight: 'Computer Vision & Image Processing',
      bullets: [
        'Built Face to Place, a desktop attendance app that matches faces or scans QR codes.',
        'Collected and augmented hand gesture data for a game controller built with OpenCV and MediaPipe.',
      ],
      links: [
        { label: 'GestureControl ↗', url: 'https://github.com/moparthipranav/GestureControl' },
        { label: 'Face to Place ↗', url: 'https://github.com/JAYSURIYA02/FACE-TO-PLACE' },
      ],
    },
    {
      period: 'Aug 2025 – Aug 2026',
      roleType: 'CLUB LEADERSHIP',
      title: 'Core Member — AI/ML Domain',
      organization: 'Nexsync Smart Mobility Club, IIIT Sri City',
      highlight: 'Intelligent Transportation Systems',
      bullets: [
        'Prepared road images for training and validation, standardized hazard labels and trained YOLOv8 to detect potholes and speed bumps.',
        'Segmented lane markings and overlaid the masks on road images for visual inspection.',
      ],
      links: [
        { label: 'Mysterious-road-detection ↗', url: 'https://github.com/JAYSURIYA02/mysterious-road-detection' },
      ],
    },
  ],

  education: {
    entries: [
      {
        index: '01',
        period: '2024 – 2028 (Expected)',
        level: 'UNDERGRADUATE',
        degree: 'B.Tech in Computer Science and Engineering',
        institution: 'Indian Institute of Information Technology (IIIT) Sri City',
        metrics: ['CGPA: 8.32 / 10'],
        summary:
          'Focused on Data Structures & Algorithms, Machine Learning, Deep Learning, Computer Vision, Databases, and Full-Stack Software Engineering.',
      },
      {
        index: '02',
        period: '2022 – 2024',
        level: 'SENIOR SECONDARY · CBSE',
        degree: 'Senior Secondary & Secondary Education',
        institution: 'Everwin Vidhyashram, Kolathur, Chennai',
        metrics: ['Class XII: 93.4%', 'Class X: 94.2%'],
        summary:
          'Completed CBSE Board Examinations with distinction across Science, Mathematics, and Computer Science foundations.',
      },
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Machine Learning',
      'Deep Learning',
      'Linear Algebra',
      'Probability & Statistics',
      'Operating Systems',
      'Computer Networks',
      'Database Management Systems (DBMS)',
      'Object-Oriented Programming',
      'Discrete Mathematics',
      'Signals and Systems',
      'Full-Stack Development',
      'Digital Logic',
    ],
  },

  achievements: [
    {
      index: '01',
      scope: 'CFI IIT MADRAS',
      title: 'Intro to AI Hackathon',
      badge: '8th of 168 entries',
      description: 'Predicted passenger survival from tabular data and placed eighth on the Kaggle leaderboard.',
      link: { label: 'Kaggle leaderboard', url: 'https://www.kaggle.com/competitions/summer-school-24-25-hackathon/leaderboard' },
    },
    {
      index: '02',
      scope: 'LEETCODE',
      title: 'Data Structures & Algorithms',
      badge: '200+ problems solved',
      description: 'Solved more than 200 coding problems on LeetCode and built ReviseDSA to schedule reviews.',
      link: { label: 'LeetCode profile', url: 'https://leetcode.com/u/jaysuriya_r/' },
    },
    {
      index: '03',
      scope: 'INTER-IIIT · 2026',
      title: 'UDHBHAV Hackathon',
      badge: 'Round 1 winner',
      description: 'Won the IIIT Sri City round and qualified for the second round of the Inter-IIIT Hackathon.',
    },
    {
      index: '04',
      scope: 'ABISARGA · 2026',
      title: 'Ideaverse Healthcare Hackathon',
      badge: 'Promising Idea Award',
      description: 'Received the Promising Idea Award in the healthcare hackathon at Abisarga 2026.',
    },
  ],

  certificates: [
    {
      title: 'The Complete Full-Stack Web Development Bootcamp',
      issuer: 'Udemy · Dr. Angela Yu · 62 hours',
      date: '17 Dec 2026',
      url: '/certificates/udemy-full-stack.pdf',
    },
    {
      title: 'Outstanding Performance in the AI Interview',
      issuer: 'micro1',
      date: '9 Dec 2026',
      url: micro1Certificate,
    },
    {
      title: 'AI Data Analytics Internship',
      issuer: 'InAmigos Foundation',
      date: '12 Jul 2026',
      url: internshipCertificate,
    },
    {
      title: 'HTML Certification Course',
      issuer: 'Programming Hub · Certificate of Excellence',
      date: '29 Dec 2024',
      url: '/certificates/programming-hub-html.pdf',
    },
    {
      title: 'Intro to AI',
      issuer: 'AI Club, IIT Madras · Certificate of Achievement',
      date: 'Summer School 2024',
      url: '/certificates/iitm-intro-to-ai.pdf',
    },
  ],

  contact: {
    heading: 'GET IN TOUCH.',
    subheading: 'Have a project, internship or research opportunity in mind? I’d love to hear from you.',
    // Optional EmailJS credentials — leave empty to use the built-in mailto fallback cleanly.
    emailjs: {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
    },
  },
};
