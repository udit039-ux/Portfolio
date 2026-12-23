// ─────────────────────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file, not the components.
//  Anything marked  ✏️ EDIT  is something only you can fill in truthfully.
//  Image names refer to files in src/assets/images/ (extension optional).
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Udit Adhikari',
  shortName: 'Udit',
  tagline: 'B.Tech AI student · Kathmandu University',
  domain: 'uditadhikari.com.np',
  email: 'uditadhikari333@gmail.com',
  github: 'https://github.com/udit039-ux',
  linkedin: 'https://www.linkedin.com/in/udit-adhikari-a91147383',
  location: 'Dhulikhel, Nepal',
  status: 'Open to part-time remote work',
  languages: ['English', 'Nepali', 'Hindi', 'Maithili'],
}

export const hero = {
  headline: 'I build AI that sees, segments and helps.',
  sub: 'B.Tech Artificial Intelligence student at Kathmandu University (2025–2029). I work on deep learning, computer vision and applied-AI projects, and I take on part-time remote work in AI, Python, data and web.',
}

export const about = {
  paragraphs: [
    "I'm a B.Tech student in Artificial Intelligence at Kathmandu University's School of Engineering, now in my third semester. What pulled me into AI is how far it reaches: the same ideas can read a medical scan, spot objects through a camera, or help a farmer decide when to spray. I learn by building, so my GitHub is full of segmentation models, detectors, classifiers and a bilingual farming assistant.",
    "Before AI, I was already making things visually: logos, posters, banners and video edits, including freelance design work for international clients on Fiverr. That background shapes how I work. I care about how a project looks and communicates, not only whether the notebook runs. I'm an active member of the KU AI Club (KUAIC) and I volunteer at campus events.",
  ],
  beyondCode: [
    { title: 'Graphic design', text: 'Logos, posters, banners and branding.', icon: 'palette' },
    { title: 'Video editing', text: 'Basic to moderate editing for short-form and event content.', icon: 'film' },
    { title: 'Drawing', text: 'Sketching and illustration, my original creative outlet.', icon: 'pen' },
  ],
}

// What a client / employer can hire you for.
export const services = [
  {
    title: 'AI & ML prototypes',
    text: 'Image classification, object detection and segmentation in PyTorch, plus notebooks and scripts that are clean enough to hand over.',
    icon: 'brain',
  },
  {
    title: 'Python scripting & automation',
    text: 'Data cleaning, file and spreadsheet processing, small tools that remove repetitive work.',
    icon: 'terminal',
  },
  {
    title: 'Data entry & preparation',
    text: 'Careful, accurate data entry, formatting and dataset preparation, including labeling for ML.',
    icon: 'table',
  },
  {
    title: 'Web development',
    text: 'Responsive front-ends with HTML, CSS, JavaScript and React, with FastAPI back-ends for simple AI-powered apps.',
    icon: 'code',
  },
  {
    title: 'Graphic design & video',
    text: 'Logos, banners and branding, plus basic-to-moderate video editing. Already delivered for international clients.',
    icon: 'palette',
  },
]

// level: 'regular' = use it often · 'project' = used in a project · 'learning' = actively learning
// ✏️ EDIT the levels so they are exactly true for you. Recruiters will ask.
export const skillLevels = {
  regular: { label: 'Use regularly', dot: 'bg-accent' },
  project: { label: 'Used in projects', dot: 'bg-accent2' },
  learning: { label: 'Learning', dot: 'bg-slate-500' },
}

export const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'Python', level: 'regular' },
      { name: 'JavaScript', level: 'project' },
      { name: 'HTML', level: 'project' },
      { name: 'CSS', level: 'project' },
      { name: 'SQL', level: 'learning' },
      { name: 'C', level: 'learning' },
      { name: 'C++', level: 'learning' },
      { name: 'Java', level: 'learning' },
      { name: 'Rust', level: 'learning' },
    ],
  },
  {
    id: 'ai',
    label: 'AI / ML',
    skills: [
      { name: 'Deep Learning', level: 'regular' },
      { name: 'PyTorch', level: 'regular' },
      { name: 'CNNs', level: 'project' },
      { name: 'Machine Learning', level: 'project' },
      { name: 'scikit-learn', level: 'project' },
      { name: 'OpenCV', level: 'project' },
      { name: 'YOLO (Ultralytics)', level: 'project' },
      { name: 'MONAI', level: 'project' },
      { name: 'Generative AI tools', level: 'project' },
      { name: 'TensorFlow', level: 'learning' },
      { name: 'XGBoost', level: 'learning' },
      { name: 'Hugging Face', level: 'learning' },
    ],
  },
  {
    id: 'data',
    label: 'Data & Science',
    skills: [
      { name: 'NumPy', level: 'regular' },
      { name: 'Pandas', level: 'regular' },
      { name: 'Matplotlib', level: 'project' },
      { name: 'Seaborn', level: 'project' },
      { name: 'SciPy', level: 'learning' },
      { name: 'Scilab', level: 'learning' },
    ],
  },
  {
    id: 'web',
    label: 'Web & Backend',
    skills: [
      { name: 'FastAPI', level: 'project' },
      { name: 'React', level: 'project' },
      { name: 'Streamlit', level: 'learning' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Cloud',
    skills: [
      { name: 'Git', level: 'regular' },
      { name: 'GitHub', level: 'regular' },
      { name: 'Google Colab', level: 'regular' },
      { name: 'Docker', level: 'learning' },
      { name: 'MLOps', level: 'learning' },
      { name: 'AWS (basics)', level: 'learning' },
      { name: 'Azure (basics)', level: 'learning' },
    ],
  },
  {
    id: 'design',
    label: 'Design & Media',
    skills: [
      { name: 'Graphic design', level: 'regular' },
      { name: 'Logo & branding', level: 'regular' },
      { name: 'Video editing', level: 'regular' },
      { name: 'Drawing', level: 'regular' },
    ],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  PROJECTS  (facts below are taken from each repo's README: nothing invented)
//  role: ✏️ EDIT. Say exactly what YOU built. It is hidden until you fill it in.
//  media: screenshots / diagrams. Add files and they appear automatically.
// ─────────────────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 'kheti-sathi',
    title: 'Kheti Sathi (खेती साथी)',
    hook: 'Bilingual English/Nepali AI farming assistant: crop guidance, weather advice and Kalimati market prices in one app.',
    category: 'Applied AI',
    featured: true,
    event: 'DevFest Nepal 2026 Buildathon · GDG Kathmandu · 5 Dec 2026 · team of 4',
    tags: ['React', 'Vite', 'FastAPI', 'Gemini API', 'Ollama', 'SQLite', 'Open-Meteo', 'Google ADK', 'MCP'],
    repo: 'https://github.com/udit039-ux/kheti-sathi',
    demo: null, // ✏️ EDIT: put a live URL here if you deploy it
    cover: 'projects/kheti-sathi-1',
    role: '', // ✏️ EDIT, e.g. "I built the FastAPI endpoints for weather and the pesticide safety checks."
    problem:
      'Farmers in Nepal have to piece together crop-problem advice, weather forecasts and wholesale market prices from different places, rarely in Nepali. We prototyped one assistant that brings them together in English and Nepali.',
    features: [
      'Crop guidance looked up from a curated crop-problem dataset, with unmatched cases referred to a local agriculture office instead of guessed.',
      'Weather-aware spray and harvest suitability from the Open-Meteo forecast API, with an offline baseline if the service is unavailable.',
      'Latest recorded wholesale prices from a bundled Kalimati market SQLite database, clearly labelled as historical records, not live quotes.',
      'AI assistant that tries Gemini first, falls back to a local Ollama model, then to a rule-based answer.',
      'Safety layer that scans prompts and replies for a configured list of prohibited or high-hazard pesticides.',
      'English and Nepali interface with chat, diagnosis, weather and market pages.',
    ],
    architecture: 'React + Vite app → FastAPI backend → Gemini / Ollama · crop guide CSV · Kalimati SQLite · Open-Meteo',
    highlights: [
      'Built in a team of four at a one-day buildathon',
      'Graceful degradation: three levels of AI fallback',
      '20-scenario evaluation script for the local data and helper logic',
    ],
    limits:
      'This is a prototype, not a certified agricultural advisory service. There is no public hosted demo yet; it runs locally.',
    media: [
      { name: 'projects/kheti-sathi-1', label: 'Screenshot: chat page' },
      { name: 'projects/kheti-sathi-2', label: 'Screenshot: weather / market page' },
      { name: 'projects/kheti-sathi-architecture', label: 'Architecture diagram' },
    ],
  },
  {
    id: 'prostate-segmentation',
    title: 'Prostate Tumor Segmentation',
    hook: '3D U-Net in MONAI and PyTorch that segments prostate tumors from MRI scans (Medical Segmentation Decathlon, Task05).',
    category: 'Medical Imaging',
    featured: true,
    tags: ['PyTorch', 'MONAI', '3D U-Net', 'NIfTI', 'Jupyter'],
    repo: 'https://github.com/udit039-ux/Prostate_Tumor_Segmentation',
    demo: null,
    cover: 'projects/prostate-1',
    role: '', // ✏️ EDIT
    problem:
      'Outlining tumors in 3D medical scans is slow manual work. This project trains a deep-learning model to segment prostate tumors automatically from volumetric scans.',
    features: [
      'Preprocessing pipeline that converts DICOM to NIfTI and prepares volumes for training.',
      '3D U-Net trained with MONAI and PyTorch on the public Medical Segmentation Decathlon Task05_Prostate dataset.',
      'Saved model weights plus training loss and metric history for evaluation.',
      'Testing notebook for running the model and visualising predictions against ground truth.',
    ],
    architecture: 'DICOM / NIfTI volumes → preprocessing → 3D U-Net (MONAI) → segmentation masks → metrics & visualisation',
    highlights: ['Works with real 3D medical imaging data', 'End-to-end: preprocess → train → evaluate → visualise'],
    results: '', // ✏️ EDIT: add your real Dice score here if you have one, e.g. "Mean Dice 0.xx on the validation split"
    media: [
      { name: 'projects/prostate-1', label: 'Prediction vs ground-truth slice' },
      { name: 'projects/prostate-2', label: 'Training loss curve' },
    ],
  },
  {
    id: 'yolo-detect',
    title: 'YOLOv8 Real-Time Detection',
    hook: 'Real-time object detection from a live camera or video file with a custom-trained YOLOv8 model.',
    category: 'Computer Vision',
    featured: true,
    tags: ['YOLOv8', 'Ultralytics', 'OpenCV', 'PyTorch', 'Python'],
    repo: 'https://github.com/udit039-ux/yolo_detect',
    demo: null,
    cover: 'projects/yolo-1',
    role: '', // ✏️ EDIT
    problem:
      'A reusable detection framework: point it at a webcam or a video, load trained weights and get live bounding boxes.',
    features: [
      'Detection script for live camera feeds or video files.',
      'Camera-indexing helper that finds which camera devices are available.',
      'Training configuration, metrics (results.csv) and best/last weights kept with the project.',
      'Saved prediction runs for each detection session.',
    ],
    architecture: 'Camera / video → OpenCV frames → YOLOv8 model → bounding boxes drawn in real time',
    highlights: ['Live inference from a webcam', 'Training config and metrics included'],
    results: '', // ✏️ EDIT: add mAP / what the model detects, if you know it
    media: [
      { name: 'projects/yolo-1', label: 'Screenshot / GIF: live detection' },
      { name: 'projects/yolo-2', label: 'Training metrics plot' },
    ],
  },
  {
    id: 'food-classifier',
    title: 'Food Image Classifier',
    hook: 'PyTorch CNN with transfer learning that classifies images as pizza, steak or sushi.',
    category: 'Computer Vision',
    featured: true,
    tags: ['PyTorch', 'CNN', 'Transfer learning', 'torchvision', 'Matplotlib'],
    repo: 'https://github.com/udit039-ux/Food-Classification-Model',
    demo: null,
    cover: 'projects/food-1',
    role: '', // ✏️ EDIT
    problem:
      'A complete image-classification workflow in one notebook, from raw images to predictions on a photo you provide.',
    features: [
      'Custom dataset and DataLoader pipeline with image transforms.',
      'CNN model with transfer-learning capability and a clean training loop with loss and accuracy tracking.',
      'Training curves and a confusion matrix for evaluation.',
      'Inference on custom images.',
    ],
    architecture: 'Images → transforms → DataLoaders → CNN / transfer learning → predictions',
    highlights: ['Full train → evaluate → predict workflow', 'Device-agnostic code (CPU or GPU)'],
    results: '', // ✏️ EDIT: add your test accuracy if you have it
    media: [
      { name: 'projects/food-1', label: 'Confusion matrix / training curves' },
      { name: 'projects/food-2', label: 'Sample predictions' },
    ],
  },
]

// Smaller repos, shown as a compact list
export const moreRepos = [
  {
    title: 'Hybrid Recommendation System',
    // ✏️ EDIT: add a README to this repo on GitHub, then describe it properly here.
    text: 'Recommender-system notebook (hybrid approach).',
    repo: 'https://github.com/udit039-ux/Hybrid-Recommendation-System',
    tags: ['Jupyter', 'Python'],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  EDUCATION & EXPERIENCE
// ─────────────────────────────────────────────────────────────────────────────
export const education = [
  {
    school: 'Kathmandu University · School of Engineering',
    degree: 'B.Tech in Artificial Intelligence',
    period: '2025 – 2029 (expected)',
    note: 'Currently in 3rd semester',
    gpa: [
      { label: 'Semester 1', value: '3.67' },
      { label: 'Semester 2', value: '3.47' },
    ],
    current: true,
  },
  {
    school: 'Mithila Institute of Technology',
    degree: '+2 Science',
    period: 'Completed 2024',
  },
  {
    school: 'Mother Teresa Public School',
    degree: 'SEE (up to Grade 10)',
    period: 'Completed 2022',
  },
]

export const gpaScaleNote = 'SGPA on a 4.0 scale' // ✏️ EDIT if your scale differs

export const experience = [
  {
    role: 'Buildathon participant',
    org: 'DevFest Nepal 2026 · GDG Kathmandu',
    period: '5 Dec 2026',
    text: 'Built Kheti Sathi, a bilingual AI farming assistant prototype, in a team of four.',
    kind: 'event',
  },
  {
    role: 'Participant',
    org: 'AWS Student Community Day Dhulikhel 2026 · AWS Student Builder Group, KU',
    period: '4 Dec 2026',
    text: 'Cloud skills and career-development sessions at Kathmandu University.',
    kind: 'event',
  },
  {
    role: 'Volunteer (robotics) & attendee',
    org: 'AI Conclave 2026 · KUAIC with the Department of AI, KU',
    period: 'Jan 2026',
    text: 'Volunteered on the robotics side and attended the National AI Summit (12 Jan 2026, CV Raman Hall).',
    kind: 'volunteer',
  },
  {
    role: 'Participant',
    org: 'AI CANVAS (DataCamp track) · KUAIC',
    period: '21–28 Dec 2025',
    text: 'Week-long learning programme at the KU International Center; completed with a certificate.',
    kind: 'event',
  },
  {
    role: 'General member',
    org: 'KU AI Club (KUAIC)',
    period: 'Ongoing',
    text: "Take part in the club's workshops, events and projects.",
    kind: 'community',
  },
  {
    role: 'Volunteer',
    org: '31st Convocation Ceremony · Kathmandu University',
    period: '',
    text: 'Event volunteer at the university convocation.',
    kind: 'volunteer',
  },
  {
    role: 'Graphic designer (freelance)',
    org: 'Fiverr',
    period: '',
    text: 'Delivered logo editing and design services to international clients. Earned first revenue and positive feedback while building client-communication skills.',
    kind: 'work',
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  CERTIFICATES & BADGES
//  image: photo/scan of the certificate (crop out any ID numbers).
//  verifyUrl: put a verification link here when one exists, it is more credible than a photo.
// ─────────────────────────────────────────────────────────────────────────────
export const certificates = [
  {
    title: 'AI CANVAS: DataCamp (Certificate of Completion)',
    issuer: 'KU AI Club (KUAIC)',
    date: '21–28 Dec 2025',
    detail: 'Held at KU International Center, Dhulikhel.',
    type: 'Completion',
    image: 'certs/ai-canvas-datacamp',
    verifyUrl: null,
  },
  {
    title: 'National AI Summit, AI Conclave (Participation)',
    issuer: 'KUAIC with the Department of Artificial Intelligence, KU',
    date: '12 Jan 2026',
    detail: 'CV Raman Hall, Kathmandu University.',
    type: 'Participation',
    image: 'certs/national-ai-summit',
    verifyUrl: null,
  },
  {
    title: 'AI Conclave: Volunteer Certificate',
    issuer: 'KUAIC with the Department of Artificial Intelligence, KU',
    date: 'Jan 2026',
    detail: 'Volunteered on the robotics side of the event.',
    type: 'Volunteer',
    verifyUrl: null,
  },
  {
    title: 'Introduction to Cloud Computing with Azure (Workshop Completion)',
    issuer: 'Microsoft Student Ambassadors',
    date: '',
    detail: 'Workshop on cloud-computing fundamentals with Microsoft Azure.',
    type: 'Completion',
    pdf: '/certificates/microsoft-student-ambassador.pdf',
    verifyUrl: null,
  },
  {
    title: 'AWS Student Community Day Dhulikhel 2026 (Participation)',
    issuer: 'AWS Student Builder Group, Kathmandu University',
    date: '4 Dec 2026',
    detail: 'Kathmandu University, Dhulikhel.',
    type: 'Participation',
    pdf: '/certificates/aws-student-community-day.pdf',
    verifyUrl: null,
  },
]

export const badges = [
  {
    title: 'AWS Student Community Day Participant',
    issuer: 'AWS Student Builder Group',
    skills: ['AWS', 'Career development', 'Cloud skills'],
    image: 'certs/badge-aws',
    verifyUrl: null,
  },
  {
    title: 'AI Convergence Badge',
    issuer: 'AI Conclave · KUAIC (volunteer)',
    skills: ['Volunteering', 'Robotics', 'AI community'],
    image: 'certs/badge-ai-convergence',
    verifyUrl: null,
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  GALLERY: event photos and participation cards.
// ─────────────────────────────────────────────────────────────────────────────
export const gallery = {
  moments: [
    { name: 'gallery/ai-conclave-hall', label: 'AI Conclave at CV Raman Hall' },
    { name: 'gallery/ai-conclave-audience', label: 'National AI Summit audience' },
    { name: 'gallery/ai-conclave-robotics', label: 'Robotics demonstration at AI Conclave' },
    { name: 'gallery/ai-conclave-personal', label: 'At AI Conclave' },
    { name: 'gallery/ai-conclave-participant-card', label: 'AI Conclave participant card' },
    { name: 'gallery/aws-community-day-personal', label: 'At AWS Student Community Day' },
    { name: 'gallery/personal-photo', label: 'Personal photo' },
    { name: 'gallery/devfest-buildathon-team', label: 'DevFest Nepal 2026 buildathon team' },
    { name: 'gallery/devfest-buildathon-teams', label: 'Teams at DevFest Nepal 2026' },
    { name: 'gallery/devfest-buildathon-wristbands-1', label: 'Buildathon team wristbands' },
    { name: 'gallery/devfest-buildathon-wristbands-2', label: 'Buildathon team wristbands' },
    { name: 'gallery/devfest-buildathon-hall', label: 'DevFest Nepal 2026 buildathon venue' },
    { name: 'gallery/devfest-buildathon-personal', label: 'At the DevFest Nepal buildathon' },
    { name: 'gallery/devfest-buildathon-poster', label: 'Agents of Change: Buildathon poster' },
  ],
}

export const contact = {
  heading: "Let's work together",
  text: "Looking for help with an AI/ML task, a Python script, data work or a small web project? I'm available for part-time remote work. Tell me what you need and I'll reply by email.",
  availableFor: ['AI / ML tasks', 'Python scripting', 'Data entry & preparation', 'Web development', 'Graphic design'],
}
