export type Discipline = 'All' | 'Computer Vision' | 'Deep Learning' | 'AI / Systems' | 'Experiments';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  discipline: Exclude<Discipline, 'All'>;
  tags: string[];
  accent: string;
  surface: string;
  /** Artwork pattern key rendered procedurally so cards always look sharp offline */
  art: 'waves' | 'grid' | 'orbit' | 'blocks' | 'signal' | 'prism';
  summary: string;
  problem: string;
  constraints: string[];
  decisions: string[];
  result: string;
  metrics: ProjectMetric[];
  liveUrl?: string;
  repoUrl?: string;
  /** Initial placement on the Interactive Studio Desk (percentage coordinates) */
  desk: {
    x: number;
    y: number;
    rotate: number;
    w: number;
  };
}

export const PROFILE = {
  name: 'Anuj Purohit',
  monogram: 'AP',
  role: 'B.Tech in Artificial Intelligence',
  location: 'India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to Internships & Collaborations',
  email: 'anujpurohit5378@gmail.com',
  headlineLead: 'Building AI systems that are',
  headlineAccent: 'secure, explainable & fast.',
  subhead:
    'B.Tech in AI student working across medical computer vision, multimodal biometrics, applied cryptography, and full-stack ML systems.',
  nowExploring: [
    'Multimodal biometric fusion & anti-spoofing',
    'Explainable medical imaging (Grad-CAM)',
    'Privacy-preserving ML & cryptography',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/anujcrafts' },
    { label: 'Codolio', href: 'https://codolio.com/profile/apolio' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anuj-purohit-4b015a3a3/' },
    { label: 'Email', href: 'mailto:anujpurohit5378@gmail.com' },
  ],
  profiles: [
    {
      id: 'codolio',
      platform: 'Codolio',
      handle: '@apolio',
      description: 'Competitive programming, DSA practice tracker & unified coding profile.',
      href: 'https://codolio.com/profile/apolio',
      accent: '#FF6B35',
      cta: 'View Codolio Profile',
    },
    {
      id: 'github',
      platform: 'GitHub',
      handle: '@anujcrafts',
      description: 'Source code for AMBA-PPV, Skin Cancer AI, and full-stack ML prototypes.',
      href: 'https://github.com/anujcrafts',
      accent: '#2B6CFF',
      cta: 'Explore Repositories',
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'Anuj Purohit',
      description: 'B.Tech in Artificial Intelligence updates, collaborations, and project demos.',
      href: 'https://www.linkedin.com/in/anuj-purohit-4b015a3a3/',
      accent: '#0A66C2',
      cta: 'Connect on LinkedIn',
    },
  ],
  experience: [
    { period: 'Present', role: 'B.Tech in Artificial Intelligence', company: 'Undergraduate AI & ML Track' },
    { period: 'Featured', role: 'Creator — Biometrics & Cryptography', company: 'AMBA-PPV E-Voting Platform' },
    { period: '3rd Sem SIP', role: 'Team of 3 — Medical Computer Vision', company: '9-Class ISIC Skin Lesion Classifier' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'amba-ppv',
    index: '01',
    title: 'AMBA-PPV',
    subtitle: 'Biometric & cryptographic e-voting platform',
    year: '2026',
    role: 'Creator & Systems Developer',
    discipline: 'AI / Systems',
    tags: ['PyTorch', 'InsightFace', 'FastAPI', 'React 18', 'TypeScript', 'Docker'],
    accent: '#2B6CFF',
    surface: '#101829',
    art: 'signal',
    summary:
      'A deep learning and cryptographic e-voting platform combining adaptive multimodal biometric authentication with mathematical ballot secrecy.',
    problem:
      'Digital voting demands both rock-solid voter verification and strict anonymity—proving who is allowed to vote without ever linking an identity to a cast ballot.',
    constraints: [
      'Zero raw biometric templates stored anywhere in the system',
      'Defend against print, screen replay, and silicone spoofing attacks',
      'End-to-end verifiable tally aggregation without decrypting individual votes',
    ],
    decisions: [
      'ACM-BF Fusion: Fused Face (ViT + ArcFace) and Fingerprints (Gabor + ResNet) via cross-attention with quality-aware adaptive weighting (α).',
      'M-PAD Anti-Spoofing: Dual-modality liveness detection mitigating print, screen replay, and silicone spoof attacks.',
      'Privacy by Design: Non-invertible cancelable BioHashing paired with ephemeral tokenization to completely decouple voter identity from the ballot.',
      'Homomorphic Cryptography & Blockchain: Paillier encryption for encrypted tally aggregation plus a SHA-256 Merkle-tree blockchain ledger for auditability.',
    ],
    result:
      'Achieved 99.4% verification accuracy (0.28% EER) and 99.4% anti-spoof rate inside a low-latency 34.6 ms pipeline packaged with FastAPI, React 18, TypeScript, Tailwind CSS, and Docker.',
    metrics: [
      { label: 'Verification Acc.', value: '99.4%' },
      { label: 'Equal Error Rate', value: '0.28%' },
      { label: 'Pipeline Latency', value: '34.6 ms' },
    ],
    repoUrl: 'https://github.com/anujcrafts',
    desk: { x: 5, y: 7, rotate: -2.4, w: 315 },
  },
  {
    id: 'skin-cancer-detection',
    index: '02',
    title: 'Skin Cancer AI',
    subtitle: '9-class ISIC dermoscopy classifier',
    year: '2025',
    role: 'Team of 3 · 3rd-Sem SIP Project',
    discipline: 'Computer Vision',
    tags: ['Keras 3', 'CNN', 'Grad-CAM', 'FastAPI', 'React 19', 'Colab'],
    accent: '#FF4D1A',
    surface: '#1F1B18',
    art: 'prism',
    summary:
      'An academic prototype that classifies dermoscopy images into 9 ISIC skin lesion classes, paired with Grad-CAM explainability and a full-stack web interface.',
    problem:
      'Skin lesion screening relies heavily on visual inspection across subtle classes where missing a melanoma case carries a high clinical cost.',
    constraints: [
      'Limited compute budget — trained end-to-end on Google Colab',
      'Multi-class imbalance across 9 ISIC dermoscopy categories',
      'Need visual explanations clinicians and reviewers can inspect alongside predictions',
    ],
    decisions: [
      'Trained a compact 4-block CNN (2.93M parameters) using Keras 3 on Google Colab.',
      'Compared baseline vs. class-weighted training strategies and retained the better-performing baseline model.',
      'Integrated Grad-CAM heatmaps to highlight the exact lesion regions influencing each prediction.',
      'Connected the model to a FastAPI backend and React 19 web interface with an optional Colab GPU bridge.',
    ],
    result:
      'Reached 71.74% accuracy across 598 unseen test images with 86% recall on melanoma, delivered as an interactive end-to-end prototype.',
    metrics: [
      { label: 'Test Accuracy', value: '71.74%' },
      { label: 'Melanoma Recall', value: '86%' },
      { label: 'Model Size', value: '2.93M' },
    ],
    repoUrl: 'https://github.com/anujcrafts',
    desk: { x: 39, y: 5, rotate: 2.1, w: 310 },
  },
  {
    id: 'gradcam-xai-pipeline',
    index: '03',
    title: 'Grad-CAM & Eval',
    subtitle: 'Visual interpretability & ablation notes',
    year: '2025',
    role: 'Applied Deep Learning',
    discipline: 'Deep Learning',
    tags: ['Grad-CAM', 'ISIC 9-Class', 'Ablation', 'Recall'],
    accent: '#1F7A5A',
    surface: '#12211B',
    art: 'grid',
    summary:
      'Interpretability and validation workflow built alongside the 9-class dermoscopy model to audit failure modes and compare training runs.',
    problem:
      'Overall accuracy alone cannot tell you whether a CNN is reading the lesion border or memorizing image artifacts.',
    constraints: [
      'Keep evaluation reproducible across 598 unseen test images',
      'Make heatmaps fast enough to serve directly through FastAPI',
    ],
    decisions: [
      'Tracked melanoma recall separately alongside macro accuracy during baseline vs. class-weighted experiments.',
      'Overlayed Grad-CAM activations directly onto input dermoscopy images in the React 19 UI.',
    ],
    result:
      'Turned an opaque classifier into an auditable academic prototype where reviewers can verify model focus on every sample.',
    metrics: [
      { label: 'Test Set', value: '598 imgs' },
      { label: 'Classes', value: '9 ISIC' },
      { label: 'Melanoma Recall', value: '86%' },
    ],
    repoUrl: 'https://github.com/anujcrafts',
    desk: { x: 68, y: 12, rotate: -2.6, w: 280 },
  },
  {
    id: 'interactive-portfolio',
    index: '04',
    title: 'Studio Desk UI',
    subtitle: 'This interactive portfolio workspace',
    year: '2026',
    role: 'Designer & Builder',
    discipline: 'Experiments',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind'],
    accent: '#D97706',
    surface: '#231A0F',
    art: 'blocks',
    summary:
      'An editorial portfolio combining a draggable artifact desk, Swiss archive index, command palette (Ctrl+K), and zero-asset Web Audio cues.',
    problem:
      'Standard resume sites look identical and rarely show care for interaction craft, speed, or usability.',
    constraints: [
      'Fast load times with crisp procedural SVG artwork and zero external image failures',
      'Accessible keyboard navigation and reduced-motion support',
    ],
    decisions: [
      'Built dual Desk and Index views so visitors can either explore playfully or scan quickly.',
      'Centralized all profile and project data in a single TypeScript file for rapid updates.',
    ],
    result:
      'Ships as a clean, responsive static bundle ready for Vercel, Netlify, or GitHub Pages.',
    metrics: [
      { label: 'Views', value: 'Desk/Index' },
      { label: 'Shortcuts', value: '⌘K Ready' },
      { label: 'Assets', value: 'Zero-Img' },
    ],
    repoUrl: 'https://github.com/anujcrafts',
    desk: { x: 18, y: 50, rotate: 2.8, w: 295 },
  },
];

export const DESK_NOTES = [
  {
    id: 'note-now',
    title: 'CURRENTLY EXPLORING',
    lines: PROFILE.nowExploring,
    desk: { x: 62, y: 54, rotate: 3.8 },
  },
];
