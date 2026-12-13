import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Code2,
  Database,
  Globe,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  Send,
  CheckCircle2,
  ChevronRight,
  Layers,
  Bot,
  FileText,
  ShoppingBag,
  Share2,
  BookOpen,
  Menu,
  X,
  Rocket,
  Copy,
  Check
} from 'lucide-react';

// ==========================================
// DATA (STRICTLY FROM TANYA'S RESUME & PROMPT)
// ==========================================
const PROFILE = {
  name: 'Tanya Rajesh Tiwari',
  shortName: 'Tanya Tiwari',
  role: 'Aspiring AI Engineer | Python Developer',
  location: 'Lucknow, Uttar Pradesh, India',
  graduationYear: '2027',
  phone: '+91 8604895066',
  email: 'tanyatiwari9505@gmail.com',
  linkedin: 'https://linkedin.com/in/tanya-tiwari-3354452a0',
  github: 'https://github.com/tanyasync',
  objective:
    'B.Tech CSE (AI) student aspiring to become an AI Engineer, with hands-on experience in Generative AI, Agentic AI and Large Language Models. Seeking an entry-level role to build real-world AI applications and continuously grow my technical expertise.',
  languages: ['Hindi', 'English'],
  extracurricular: ['NSS Volunteer'],
  strengths: [
    'Quick Learner',
    'Analytical Thinking',
    'Problem Solving',
    'Team Collaboration',
    'Time Management',
    'Adaptability',
    'Continuous Learning'
  ]
};

const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
    institution: 'Babu Banarasi Das University, Lucknow',
    period: '2023 – 2027 (Expected)',
    score: 'CGPA: 7.9 / 10  •  Percentage: 75.91%',
    highlight: true
  },
  {
    degree: 'Class XII (Senior Secondary – CBSE)',
    institution: 'Dr. A.K. Public School',
    period: 'Completed',
    score: 'Percentage: 68.83%',
    highlight: false
  },
  {
    degree: 'Class X (Secondary – CBSE)',
    institution: "St. Xavier's High School",
    period: 'Completed',
    score: 'Percentage: 71.66%',
    highlight: false
  }
];

const SKILLS = [
  {
    category: 'AI & Generative AI',
    icon: Bot,
    color: 'from-cyan-400 to-blue-500',
    items: [
      'Generative AI',
      'Agentic AI',
      'Large Language Models (LLMs)',
      'RAG Pipelines',
      'LangChain',
      'LangGraph',
      'Prompt Engineering',
      'Machine Learning',
      'NLP'
    ]
  },
  {
    category: 'Programming & Core',
    icon: Code2,
    color: 'from-blue-400 to-indigo-500',
    items: ['Python', 'C (Data Structures & Algorithms)', 'JavaScript', 'SQL']
  },
  {
    category: 'Web & App Frameworks',
    icon: Globe,
    color: 'from-sky-400 to-cyan-500',
    items: ['Django', 'Streamlit', 'HTML5', 'CSS3', 'REST API Integration']
  },
  {
    category: 'Databases & Dev Tools',
    icon: Database,
    color: 'from-indigo-400 to-purple-500',
    items: ['ChromaDB (Vector DB)', 'SQL / DBMS', 'Git', 'GitHub', 'MS Excel', 'Canva']
  }
];

const PROJECTS = [
  {
    id: 'docchat',
    title: 'AI Document Assistant',
    subtitle: 'Chat with Your Documents (RAG Pipeline)',
    category: 'AI & LLMs',
    featured: true,
    description:
      'PDF question-answering web application built with Streamlit that enables users to query and extract grounded answers directly from uploaded PDF documents.',
    highlights: [
      'Implemented semantic vector search using ChromaDB and Sentence Transformers to retrieve top-k relevant document chunks.',
      'Integrated Groq API for ultra-fast, low-latency LLM responses grounded strictly in document context.',
      'Built an interactive Streamlit interface for seamless multi-document querying.'
    ],
    tech: ['Python', 'Streamlit', 'ChromaDB', 'Groq API', 'RAG', 'Sentence Transformers'],
    github: 'https://github.com/tanyasync/Doc-Chat-AI',
    demo: '#contact',
    visualType: 'docchat'
  },
  {
    id: 'codepilot',
    title: 'Intelligent Code Review Assistant',
    subtitle: 'LLM-Powered Debugging & Code Explainer',
    category: 'AI & LLMs',
    featured: true,
    description:
      'AI-powered developer assistant that inspects, debugs, and explains code snippets in plain language using structured LLM prompt engineering.',
    highlights: [
      'Integrated OpenAI / Groq LLM APIs to detect syntax/logical issues and suggest contextual bug fixes.',
      'Generates beginner-friendly, line-by-line explanations to simplify complex code logic.',
      'Engineered structured prompts to maximize diagnostic precision and clarity.'
    ],
    tech: ['Python', 'OpenAI / Groq API', 'Prompt Engineering', 'LLMs'],
    github: 'https://github.com/tanyasync/CODEPILOT-AI',
    demo: '#contact',
    visualType: 'codepilot'
  },
  {
    id: 'higher-ed',
    title: 'AI in Higher Education System',
    subtitle: 'Academic Analytics & Recommendation Platform',
    category: 'AI & LLMs',
    featured: true,
    description:
      'AI-driven academic performance analysis platform designed to help students and institutions track progress, attendance, and learning outcomes.',
    highlights: [
      'Analyzed student academic scores and attendance datasets to uncover actionable performance trends.',
      'Delivered personalized study and intervention recommendations using Machine Learning and NLP.',
      'Architected relational SQL storage for structured student and institutional records.'
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'SQL'],
    github: 'https://github.com/tanyasync/Higher-Education-System',
    demo: '#contact',
    visualType: 'highered'
  },
  {
    id: 'vibely',
    title: 'VIBELY',
    subtitle: 'Interactive Social Media Platform',
    category: 'Full Stack / Web',
    featured: false,
    description:
      'Modern full-stack social networking web application crafted for real-time community engagement, media sharing, and responsive user feeds.',
    highlights: [
      'Designed clean, responsive social feeds with user profiles, posts, and interactive engagement controls.',
      'Structured modular backend APIs and relational database models for scalable user interactions.',
      'Focused on intuitive UX, fast transitions, and mobile-first responsiveness.'
    ],
    tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    github: 'https://github.com/tanyasync/Vibely-Social-Messaging-App',
    demo: '#contact',
    visualType: 'vibely'
  },
  {
    id: 'lume',
    title: 'LUME',
    subtitle: 'Modern E-Commerce Web Platform',
    category: 'Full Stack / Web',
    featured: false,
    description:
      'Full-stack e-commerce storefront featuring curated product catalogs, dynamic cart management, and streamlined checkout workflows.',
    highlights: [
      'Built responsive product discovery pages with category filtering and detailed product views.',
      'Implemented backend order, cart, and inventory management using Python and Django.',
      'Crafted a sleek, conversion-focused storefront interface.'
    ],
    tech: ['Python', 'Django', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    github: 'https://github.com/tanyasync/Lume-Ecommerce',
    demo: '#contact',
    visualType: 'lume'
  },
  {
    id: 'chat-with-db',
    title: 'Chat with Database',
    subtitle: 'Persistent Memory AI Chatbot',
    category: 'AI & LLMs',
    featured: true,
    description:
      'Stateful conversational AI chatbot that stores chat history in a database and automatically recalls past user details and context in future sessions without needing repetition.',
    highlights: [
      'Persisted multi-turn conversation history in a relational/vector database for long-term memory across sessions.',
      'Automatically retrieves relevant past messages to answer follow-up questions with full historical context.',
      'Eliminates the need for users to repeat previously shared facts or preferences.'
    ],
    tech: ['Python', 'LLMs', 'SQL / Database', 'LangChain', 'Memory Management'],
    github: 'https://github.com/tanyasync/CHAT_WITH_DATABASE',
    demo: '#contact',
    visualType: 'docchat'
  },
];

const INTERNSHIPS = [
  {
    role: 'Full Stack Development Intern',
    company: 'CodeAlpha',
    location: 'Remote',
    period: '20 Nov 2026 – 20 Dec 2026',
    points: [
      'Developed responsive frontend interfaces using HTML, CSS, and JavaScript.',
      'Built server-side logic, models, and REST API integrations using Python and Django.'
    ]
  },
  {
    role: 'Summer Training Intern (Generative AI & Agentic AI)',
    company: 'Softpro India Pvt. Ltd.',
    location: '45 Days Training',
    period: 'Summer 2026',
    points: [
      'Completed intensive hands-on training in Generative AI and Agentic AI architectures.',
      'Gained practical experience building and deploying GenAI and multi-step agentic workflows.'
    ]
  }
];

const CERTIFICATIONS = [
  {
    title: 'Data Science Certification',
    issuer: 'Verified Technical Credential',
    desc: 'Data analysis, statistical modeling, exploratory data visualization, and Python data workflows.'
  },
  {
    title: 'Machine Learning Certification',
    issuer: 'Verified Technical Credential',
    desc: 'Supervised & unsupervised learning algorithms, feature engineering, and model evaluation.'
  }
];

// ==========================================
// 3D BACKGROUND SCENE (THREE.JS)
// ==========================================
const ThreeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.035);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1e3a8a, 1.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLight1.position.set(12, 10, 12);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x3b82f6, 3, 50);
    pointLight2.position.set(-14, -10, 10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x8b5cf6, 1.5, 40);
    pointLight3.position.set(0, 14, -10);
    scene.add(pointLight3);

    // Group for mouse parallax
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Floating Geometric Objects
    const shapes = [];
    const geometries = [
      new THREE.IcosahedronGeometry(1.6, 0),
      new THREE.OctahedronGeometry(1.4, 0),
      new THREE.TorusGeometry(1.5, 0.35, 16, 48),
      new THREE.DodecahedronGeometry(1.3, 0),
      new THREE.TetrahedronGeometry(1.5, 0)
    ];

    const wireMatCyan = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });

    const wireMatBlue = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.3,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      metalness: 0.1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.18
    });

    const positions = [
      [-11, 6, -4],
      [12, 5, -6],
      [-9, -7, -3],
      [11, -6, -5],
      [0, 9, -10],
      [-15, 0, -9],
      [15, 1, -8]
    ];

    positions.forEach((pos, idx) => {
      const geo = geometries[idx % geometries.length];
      const mat = idx % 2 === 0 ? wireMatCyan : wireMatBlue;
      const mesh = new THREE.Mesh(geo, mat);

      const innerMesh = new THREE.Mesh(geo, glassMat);
      innerMesh.scale.set(0.92, 0.92, 0.92);
      mesh.add(innerMesh);

      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      worldGroup.add(mesh);
      shapes.push({
        mesh,
        baseY: pos[1],
        speedX: 0.002 + Math.random() * 0.003,
        speedY: 0.003 + Math.random() * 0.003,
        floatOffset: Math.random() * Math.PI * 2
      });
    });

    // Subtle Orbital Ring
    const ringGeo = new THREE.TorusGeometry(9.5, 0.03, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.6;
    orbitalRing.rotation.y = -0.25;
    orbitalRing.position.z = -6;
    worldGroup.add(orbitalRing);

    // Neural Particle Field
    const particleCount = 420;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 48;
      particlePositions[i + 1] = (Math.random() - 0.5) * 36;
      particlePositions[i + 2] = (Math.random() - 0.5) * 28 - 4;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.11,
      transparent: true,
      opacity: 0.65
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    // Mouse & Scroll Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      worldGroup.rotation.y = currentMouseX * 0.18;
      worldGroup.rotation.x = currentMouseY * 0.12;

      const scrollY = window.scrollY || 0;
      worldGroup.position.y = scrollY * 0.003;

      shapes.forEach((item) => {
        item.mesh.rotation.x += item.speedX;
        item.mesh.rotation.y += item.speedY;
        item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.9 + item.floatOffset) * 0.45;
      });

      orbitalRing.rotation.z = elapsed * 0.06;
      particles.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
    />
  );
};

// ==========================================
// 3D TILT PROJECT CARD WRAPPER
// ==========================================
const TiltCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms ease-out'
      }}
      className={`relative group ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(56, 189, 248, 0.16), transparent 65%)`
        }}
      />
      {children}
    </div>
  );
};

// ==========================================
// GENERATED UI MOCKUP PREVIEWS FOR PROJECTS
// ==========================================
const ProjectVisualPreview = ({ type }) => {
  if (type === 'docchat') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#071329] via-[#0c2347] to-[#081730] border border-cyan-500/20 p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] text-cyan-300/80 border-b border-cyan-500/15 pb-2">
          <span className="flex items-center gap-1.5 font-mono">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            DOCCHAT • ChromaDB + Groq RAG
          </span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px]">
            3 PDFs Indexed
          </span>
        </div>
        <div className="space-y-2 my-auto py-1">
          <div className="ml-auto max-w-[82%] rounded-lg bg-blue-600/30 border border-blue-400/25 px-2.5 py-1.5 text-[11px] text-blue-100">
            Summarize key findings from Section 4?
          </div>
          <div className="mr-auto max-w-[88%] rounded-lg bg-slate-900/80 border border-cyan-500/25 px-2.5 py-1.5 text-[11px] text-slate-200">
            <span className="text-cyan-400 font-semibold">Groq LLM:</span> Semantic retrieval found
            3 matching chunks (cosine similarity 0.89)...
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span>Embeddings: SentenceTransformers</span>
          <span className="text-emerald-400">● Grounded Response</span>
        </div>
      </div>
    );
  }

  if (type === 'codepilot') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#061024] via-[#0a1d3d] to-[#09152b] border border-blue-500/20 p-3.5 flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between text-[11px] text-blue-300 border-b border-blue-500/15 pb-2">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            CODEPILOT-AI • Static + LLM Review
          </span>
          <span className="text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">
            1 Bug Fixed
          </span>
        </div>
        <div className="text-[11px] space-y-1 my-auto">
          <div className="text-rose-300/90 bg-rose-500/10 px-2 py-0.5 rounded">
            - if user_list = None:
          </div>
          <div className="text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
            + if user_list is None:
          </div>
          <div className="text-slate-300 text-[10px] pt-1 font-sans">
            <span className="text-cyan-400 font-semibold">Plain Explanation:</span> Replaced
            assignment <code className="text-cyan-300">=</code> with identity check{' '}
            <code className="text-cyan-300">is None</code>.
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>Prompt Mode: Strict Debugger</span>
          <span className="text-cyan-400">Ready</span>
        </div>
      </div>
    );
  }

  if (type === 'highered') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#07142b] via-[#0d264d] to-[#08162e] border border-sky-500/20 p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] text-sky-300 border-b border-sky-500/15 pb-2">
          <span className="flex items-center gap-1.5 font-medium">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            Higher Ed AI Analytics
          </span>
          <span className="text-[10px] text-cyan-300 font-mono">ML + NLP + SQL</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="rounded-lg bg-slate-900/75 border border-cyan-500/15 p-2">
            <div className="text-[10px] text-slate-400">Attendance</div>
            <div className="text-sm font-bold text-cyan-300">88.4%</div>
          </div>
          <div className="rounded-lg bg-slate-900/75 border border-blue-500/15 p-2">
            <div className="text-[10px] text-slate-400">Predicted GPA</div>
            <div className="text-sm font-bold text-blue-300">8.2 / 10</div>
          </div>
          <div className="rounded-lg bg-slate-900/75 border border-indigo-500/15 p-2">
            <div className="text-[10px] text-slate-400">Risk Status</div>
            <div className="text-sm font-bold text-emerald-400">Low</div>
          </div>
        </div>
        <div className="text-[10px] text-slate-300 bg-cyan-950/50 border border-cyan-500/20 rounded px-2 py-1 truncate">
          AI Insight: Focus on Data Structures lab modules (+12% projected boost)
        </div>
      </div>
    );
  }

  if (type === 'vibely') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#081229] via-[#112452] to-[#0a1633] border border-indigo-500/25 p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] text-indigo-300 border-b border-indigo-500/15 pb-2">
          <span className="flex items-center gap-1.5 font-semibold tracking-wide">
            <Share2 className="w-3.5 h-3.5 text-cyan-400" />
            VIBELY • Social Feed
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200">
            Live Community
          </span>
        </div>
        <div className="rounded-lg bg-slate-900/75 border border-indigo-400/20 p-2.5 my-auto space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center text-[10px] font-bold text-slate-950">
              TT
            </div>
            <div>
              <div className="text-[11px] font-semibold text-white">@tanyasync</div>
              <div className="text-[9px] text-slate-400">Lucknow • Just now</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300">
            Shipping new AI & full-stack builds! Connecting developers across campuses.
          </p>
        </div>
        <div className="flex gap-4 text-[10px] text-cyan-300/80 font-mono">
          <span>♥ 128 Likes</span>
          <span>💬 24 Comments</span>
          <span>↗ Share</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#061326] via-[#0c264a] to-[#071830] border border-cyan-500/25 p-3.5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] text-cyan-300 border-b border-cyan-500/15 pb-2">
        <span className="flex items-center gap-1.5 font-semibold tracking-wider">
          <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
          LUME • E-Commerce Store
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200">
          Cart (2)
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 my-auto">
        <div className="rounded-lg bg-slate-900/80 border border-cyan-500/15 p-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-white">Minimal Desk Lamp</div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs font-bold text-cyan-300">₹1,499</span>
            <span className="text-[10px] bg-blue-600/40 text-blue-100 px-1.5 py-0.5 rounded">
              + Add
            </span>
          </div>
        </div>
        <div className="rounded-lg bg-slate-900/80 border border-blue-500/15 p-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-white">Studio Audio Pod</div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs font-bold text-cyan-300">₹2,999</span>
            <span className="text-[10px] bg-blue-600/40 text-blue-100 px-1.5 py-0.5 rounded">
              + Add
            </span>
          </div>
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-slate-400">
        <span>Django Backend • Secure Checkout</span>
        <span className="text-cyan-400">In Stock</span>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PORTFOLIO APPLICATION
// ==========================================
export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState('');

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | sent

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleDownloadResume = () => {
    const resumeContent = `TANYA RAJESH TIWARI
Location: Lucknow, Uttar Pradesh, India
Phone: +91 8604895066 | Email: tanyatiwari9505@gmail.com
LinkedIn: linkedin.com/in/tanya-tiwari-3354452a0 | GitHub: github.com/tanyasync

CAREER OBJECTIVE
B.Tech CSE (AI) student aspiring to become an AI Engineer, with hands-on experience in Generative AI, Agentic AI and Large Language Models. Seeking an entry-level role to build real-world AI applications and continuously grow my technical expertise.

EDUCATION
- B.Tech in Computer Science & Engineering (Artificial Intelligence)
  Babu Banarasi Das University (Graduation Year: 2027) | CGPA: 7.9/10 | Percentage: 75.91%
- Class XII (CBSE) — Dr. A.K. Public School | Percentage: 68.83%
- Class X (CBSE) — St. Xavier's High School | Percentage: 71.66%

TECHNICAL SKILLS
- Programming: Python, C (Data Structures & Algorithms), JavaScript, SQL
- AI / ML: Generative AI, Agentic AI, LLMs, RAG, LangChain, LangGraph, Prompt Engineering, Machine Learning, NLP
- Web & Frameworks: Django, Streamlit, HTML, CSS
- Database & Tools: ChromaDB (Vector Database), SQL, Git, GitHub, MS Excel, Canva

PROJECTS
1. AI Document Assistant: Chat with Your Documents | Python, Streamlit, ChromaDB, Groq API, RAG
   - Developed a PDF question-answering application using Streamlit to get answers directly from PDF documents.
   - Implemented semantic search with ChromaDB and Sentence Transformers to retrieve the most relevant content.
   - Integrated the Groq API to generate fast, context-based LLM responses using a RAG pipeline.

2. Intelligent Code Review Assistant using LLMs | Python, LLM API (OpenAI/Groq), Prompt Engineering
   - Built an AI-powered code assistant that reviews, debugs and explains code snippets using LLM-based analysis.
   - Integrated an LLM API (OpenAI/Groq) to generate contextual bug fixes for the submitted code.
   - Produced plain-language explanations of code to help beginners understand logic easily.

3. AI in Higher Education System | ML, NLP, SQL
   - Designed an AI-based academic performance analysis platform to help students and institutions track progress.
   - Analysed student performance and attendance data to generate meaningful insights and personalized recommendations.

4. VIBELY — Social Media Platform | Python, Django, HTML, CSS, JavaScript, SQL
5. LUME — E-commerce Website | Python, Django, HTML, CSS, JavaScript, SQL

INTERNSHIPS
- Full Stack Development Intern — CodeAlpha | Remote | 20 Nov 2026 - 20 Dec 2026
- Summer Training Intern (Generative AI & Agentic AI) — Softpro India Pvt. Ltd. (45 Days)

CERTIFICATIONS & EXTRACURRICULAR
- Data Science Certification | Machine Learning Certification
- NSS Volunteer | Languages: Hindi, English
`;
    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tanya_Rajesh_Tiwari_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 800);
  };

  const copyCommand = (cmd) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(''), 2000);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden font-sans">
      {/* Ambient Radial Navy/Blue Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_rgba(14,116,144,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(30,64,175,0.22),_transparent_55%)]"
      />

      {/* Interactive 3D Three.js Canvas */}
      <ThreeBackground />

      {/* ==========================================
          STICKY GLASS NAVBAR
         ========================================== */}
      <header className="sticky top-0 z-40 border-b border-blue-500/15 bg-[#030712]/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-bold tracking-tight text-white group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 font-extrabold shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              TT
            </div>
            <span className="text-base sm:text-lg">
              tanya<span className="text-cyan-400">sync</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDeployModalOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-950/70 hover:bg-blue-900/70 text-cyan-300 border border-cyan-500/25 flex items-center gap-1.5 transition-all"
            >
              <Rocket className="w-3.5 h-3.5" />
              Deploy Guide
            </button>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all"
            >
              Hire / Connect
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800/70"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-blue-500/15 bg-[#050b1a]/95 backdrop-blur-xl px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm text-slate-200 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDeployModalOpen(true);
                }}
                className="flex-1 py-2 rounded-lg text-xs font-medium bg-blue-950 text-cyan-300 border border-cyan-500/30"
              >
                Vercel Deploy Guide
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleDownloadResume();
                }}
                className="flex-1 py-2 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950"
              >
                Download Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-28 pb-24">
        {/* ==========================================
            1. HERO SECTION
           ========================================== */}
        <section id="hero" className="pt-14 sm:pt-20 lg:pt-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Class of 2027 • B.Tech CSE (Artificial Intelligence)</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                  Hi, I&apos;m{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                    {PROFILE.name}
                  </span>
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-blue-200/90">
                  {PROFILE.role}
                </p>
              </div>

              <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                {PROFILE.objective}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {PROFILE.location}
                </span>
                <span className="hidden sm:inline text-slate-600">•</span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  Generative AI, RAG &amp; Agentic Workflows
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={handleDownloadResume}
                  className="px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>

                <button
                  onClick={() => setResumeModalOpen(true)}
                  className="px-5 py-3 rounded-xl font-medium text-sm bg-slate-900/75 hover:bg-slate-800/85 text-cyan-200 border border-cyan-500/30 flex items-center gap-2 backdrop-blur-md transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-cyan-400" />
                  Preview Resume
                </button>

                <a
                  href="#contact"
                  className="px-5 py-3 rounded-xl font-medium text-sm bg-blue-950/50 hover:bg-blue-900/60 text-white border border-blue-400/25 flex items-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-blue-400" />
                  Contact Me
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-blue-950/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-blue-950/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-blue-950/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Hero Profile / Interactive 3D Developer Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <TiltCard className="rounded-3xl bg-gradient-to-b from-[#0b1730]/90 to-[#050c1d]/95 border border-cyan-500/25 p-6 sm:p-7 shadow-2xl shadow-blue-950/60 backdrop-blur-xl">
                <div className="flex flex-col items-center text-center space-y-5">
                  {/* Profile Avatar Placeholder with Glowing Orbital Ring */}
                  <div className="relative">
                    <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 opacity-55 blur-md animate-pulse" />
                    <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#0e2247] to-[#071124] border-2 border-cyan-400/50 flex flex-col items-center justify-center overflow-hidden">
                      <span className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                        TRT
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-cyan-300/75 mt-1">
                        AI Developer
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white">{PROFILE.name}</h2>
                    <p className="text-xs text-cyan-300 font-medium mt-0.5">
                      B.Tech CSE (AI) • BBDU Lucknow
                    </p>
                  </div>

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-3 gap-2.5 w-full pt-1">
                    <div className="rounded-2xl bg-slate-950/70 border border-blue-500/20 p-3">
                      <div className="text-lg font-bold text-cyan-300">7.9</div>
                      <div className="text-[11px] text-slate-400">B.Tech CGPA</div>
                    </div>
                    <div className="rounded-2xl bg-slate-950/70 border border-blue-500/20 p-3">
                      <div className="text-lg font-bold text-blue-300">5+</div>
                      <div className="text-[11px] text-slate-400">AI &amp; Web Apps</div>
                    </div>
                    <div className="rounded-2xl bg-slate-950/70 border border-blue-500/20 p-3">
                      <div className="text-lg font-bold text-sky-300">2027</div>
                      <div className="text-[11px] text-slate-400">Graduating</div>
                    </div>
                  </div>

                  {/* Live Stack Pill Bar */}
                  <div className="w-full rounded-2xl bg-[#040917]/90 border border-cyan-500/15 p-3.5 text-left font-mono text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>~/tanyasync/focus</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        Open to Roles
                      </span>
                    </div>
                    <div className="text-cyan-300 truncate">
                      &gt; Python • LangChain • LangGraph • RAG • Django
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </section>

        {/* ==========================================
            2. ABOUT ME SECTION
           ========================================== */}
        <section id="about" className="scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              01. Profile Overview
            </span>
            <h2 className="text-3xl font-bold text-white">About Me</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl bg-[#071126]/80 border border-blue-500/20 p-6 sm:p-7 backdrop-blur-xl space-y-4">
              <p className="text-slate-200 leading-relaxed">
                I am a <strong className="text-cyan-300">B.Tech Computer Science &amp; Engineering (Artificial Intelligence)</strong> undergraduate at{' '}
                <strong className="text-white">Babu Banarasi Das University, Lucknow</strong> (graduating in 2027) with a strong academic record (CGPA 7.9/10) and practical experience building Generative AI and Full-Stack applications.
              </p>
              <p className="text-slate-300 leading-relaxed">
                My technical focus centers on <strong className="text-cyan-300">Retrieval-Augmented Generation (RAG)</strong>, <strong className="text-cyan-300">Agentic AI workflows</strong> using LangChain and LangGraph, vector databases like ChromaDB, and Python-powered backends with Django and Streamlit.
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {PROFILE.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-blue-950/70 text-cyan-200 border border-cyan-500/20"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#071126]/80 border border-blue-500/20 p-6 backdrop-blur-xl flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                  Quick Facts
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="text-slate-100 font-medium">{PROFILE.location}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Extracurricular</div>
                    <div className="text-slate-100 font-medium">
                      {PROFILE.extracurricular.join(', ')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Languages</div>
                    <div className="text-slate-100 font-medium">
                      {PROFILE.languages.join(' & ')}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-blue-950/70 hover:bg-blue-900/70 border border-blue-400/25 text-xs font-semibold text-cyan-300 transition-all"
              >
                <span>Connect on LinkedIn</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ==========================================
            3. TECHNICAL SKILLS SECTION
           ========================================== */}
        <section id="skills" className="scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              02. Tech Stack
            </span>
            <h2 className="text-3xl font-bold text-white">Technical Skills</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {SKILLS.map((group, idx) => {
              const IconComponent = group.icon;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl bg-[#071126]/80 border border-blue-500/20 hover:border-cyan-400/40 p-6 backdrop-blur-xl transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.color} p-2.5 text-slate-950 shadow-lg`}
                    >
                      <IconComponent className="w-full h-full" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{group.category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0b1b38]/90 text-slate-200 border border-blue-400/20 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ==========================================
            4. FEATURED PROJECTS SECTION
           ========================================== */}
        <section id="projects" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                03. Portfolio Builds
              </span>
              <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            </div>

            {/* Working Project Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex p-1 rounded-xl bg-[#071226] border border-blue-500/20 self-start"
            >
              {['All', 'AI & LLMs', 'Full Stack / Web'].map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeFilter === tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeFilter === tab
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <TiltCard
                key={project.id}
                className="rounded-2xl bg-[#071126]/85 border border-blue-500/20 hover:border-cyan-400/45 p-5 backdrop-blur-xl flex flex-col justify-between shadow-xl shadow-blue-950/30"
              >
                <div className="space-y-4">
                  {/* AI-Generated Interactive UI Screenshot */}
                  <ProjectVisualPreview type={project.visualType} />

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/20">
                          Core AI Build
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="text-xs text-cyan-200/80 font-medium">{project.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-blue-950/80 text-cyan-200 border border-cyan-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-5 mt-5 border-t border-blue-500/15 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Architecture &amp; Details
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="p-2 rounded-lg bg-slate-900/90 hover:bg-blue-900/60 border border-slate-700/80 text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demo}
                      aria-label={`${project.title} Live Demo`}
                      className="p-2 rounded-lg bg-slate-900/90 hover:bg-blue-900/60 border border-slate-700/80 text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ==========================================
            5. EXPERIENCE & INTERNSHIPS
           ========================================== */}
        <section id="experience" className="scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              04. Industry Exposure
            </span>
            <h2 className="text-3xl font-bold text-white">Experience &amp; Internships</h2>
          </div>

          <div className="space-y-5">
            {INTERNSHIPS.map((intern) => (
              <div
                key={intern.role}
                className="rounded-2xl bg-[#071126]/80 border border-blue-500/20 hover:border-cyan-400/35 p-6 backdrop-blur-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{intern.role}</h3>
                      <p className="text-sm font-medium text-cyan-300">
                        {intern.company} • <span className="text-slate-400">{intern.location}</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-950/90 text-blue-200 border border-blue-400/25 self-start sm:self-center">
                    {intern.period}
                  </span>
                </div>

                <ul className="space-y-2 pl-2 sm:pl-13 text-sm text-slate-300 list-disc list-inside">
                  {intern.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            6 & 7. EDUCATION + CERTIFICATIONS
           ========================================== */}
        <section id="education" className="scroll-mt-24 grid lg:grid-cols-12 gap-8">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                05. Academic Background
              </span>
              <h2 className="text-3xl font-bold text-white">Education</h2>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className={`rounded-2xl p-5 backdrop-blur-xl border transition-all ${
                    edu.highlight
                      ? 'bg-gradient-to-br from-[#0a1b3b]/90 to-[#071126]/90 border-cyan-400/35'
                      : 'bg-[#071126]/80 border-blue-500/20'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                      <p className="text-sm text-slate-300">{edu.institution}</p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-2.5 py-0.5 rounded-md">
                          {edu.score}
                        </span>
                        <span className="text-xs text-slate-400">{edu.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                06. Credentials
              </span>
              <h2 className="text-3xl font-bold text-white">Certifications</h2>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl bg-[#071126]/80 border border-blue-500/20 p-5 backdrop-blur-xl space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{cert.title}</h3>
                      <p className="text-xs text-cyan-300">{cert.issuer}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {cert.desc}
                  </p>
                </div>
              ))}

              {/* NSS Achievement Card */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-950/70 to-[#071126]/90 border border-cyan-500/25 p-5 backdrop-blur-xl">
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-1">
                  Community &amp; Leadership
                </div>
                <h3 className="text-base font-bold text-white">
                  National Service Scheme (NSS) Volunteer
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Active student volunteer contributing to campus initiatives, community outreach, and collaborative teamwork.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            8. CONTACT SECTION
           ========================================== */}
        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl bg-gradient-to-br from-[#081630]/95 via-[#061024]/95 to-[#091b3d]/95 border border-cyan-500/25 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Contact Info */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                    07. Get In Touch
                  </span>
                  <h2 className="text-3xl font-bold text-white">Let&apos;s Build Together</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Looking for an AI Engineer or Python Developer intern/fresher? Reach out directly via email, LinkedIn, or the message form.
                  </p>
                </div>

                <div className="space-y-3.5 text-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-blue-500/20 hover:border-cyan-400/40 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-slate-200 truncate">{PROFILE.email}</span>
                  </a>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-blue-500/20 hover:border-cyan-400/40 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-slate-200">{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-blue-500/20 hover:border-cyan-400/40 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-slate-200 truncate">
                      linkedin.com/in/tanya-tiwari-3354452a0
                    </span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-blue-500/20 hover:border-cyan-400/40 transition-colors"
                  >
                    <Github className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-slate-200">github.com/tanyasync</span>
                  </a>
                </div>
              </div>

              {/* Functional Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleFormSubmit}
                  className="rounded-2xl bg-[#040a18]/85 border border-blue-500/20 p-5 sm:p-6 space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="AI Internship / Full-Time Role / Project Collaboration"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
                  >
                    {formStatus === 'submitting' ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {formStatus === 'sent' && (
                    <div
                      role="status"
                      className="flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 rounded-xl p-3"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Thank you! Your message for Tanya Rajesh Tiwari has been recorded. You can also reach her directly at {PROFILE.email}.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================
          FOOTER
         ========================================== */}
      <footer className="relative z-10 border-t border-blue-500/15 bg-[#020611]/90 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 <span className="text-slate-200 font-semibold">{PROFILE.name}</span>. Built with
            React, Three.js &amp; Tailwind CSS.
          </div>
          <div className="flex items-center gap-5">
            <button
              onClick={() => setDeployModalOpen(true)}
              className="text-cyan-400 hover:underline cursor-pointer"
            >
              GitHub &amp; Vercel Deployment Guide
            </button>
            <a href="#hero" className="hover:text-white">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* ==========================================
          PROJECT ARCHITECTURE MODAL
         ========================================== */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full rounded-2xl bg-[#071226] border border-cyan-500/35 p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-0.5">{selectedProject.title}</h3>
                <p className="text-xs text-slate-300">{selectedProject.subtitle}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ProjectVisualPreview type={selectedProject.visualType} />

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Key Implementation Details
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-950 text-cyan-200 border border-cyan-500/25"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          RESUME PREVIEW MODAL
         ========================================== */}
      {resumeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setResumeModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-[#071226] border border-cyan-500/35 p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-blue-500/20 pb-3">
              <div>
                <h3 className="text-xl font-bold text-white">{PROFILE.name}</h3>
                <p className="text-xs text-cyan-300">
                  {PROFILE.location} • {PROFILE.email} • {PROFILE.phone}
                </p>
              </div>
              <button
                onClick={() => setResumeModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-200">
              <div>
                <h4 className="font-bold text-cyan-300 uppercase text-xs mb-1">Career Objective</h4>
                <p className="text-slate-300">{PROFILE.objective}</p>
              </div>

              <div>
                <h4 className="font-bold text-cyan-300 uppercase text-xs mb-1">Education</h4>
                <ul className="space-y-1 text-slate-300">
                  {EDUCATION.map((e) => (
                    <li key={e.degree}>
                      <strong className="text-white">{e.degree}</strong> — {e.institution} (
                      {e.score})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-cyan-300 uppercase text-xs mb-1">Internships</h4>
                <ul className="space-y-1 text-slate-300">
                  {INTERNSHIPS.map((i) => (
                    <li key={i.role}>
                      <strong className="text-white">{i.role}</strong> at {i.company} ({i.period})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-blue-500/20">
              <button
                onClick={handleDownloadResume}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          GITHUB & VERCEL DEPLOYMENT GUIDE MODAL
         ========================================== */}
      {deployModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setDeployModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full rounded-2xl bg-[#071226] border border-cyan-500/35 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-cyan-400" />
                Publish Portfolio on GitHub &amp; Vercel
              </h3>
              <button
                onClick={() => setDeployModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3 text-xs sm:text-sm text-slate-300 list-decimal list-inside">
              <li>
                <strong className="text-white">Initialize Vite + React project locally:</strong>
                <div className="mt-1.5 flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 font-mono text-xs text-cyan-300">
                  <span>npm create vite@latest tanya-portfolio -- --template react</span>
                  <button
                    onClick={() =>
                      copyCommand('npm create vite@latest tanya-portfolio -- --template react')
                    }
                    className="text-slate-400 hover:text-white ml-2"
                    title="Copy command"
                  >
                    {copiedCmd ===
                    'npm create vite@latest tanya-portfolio -- --template react' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </li>
              <li>
                <strong className="text-white">Install dependencies &amp; test production build:</strong>
                <div className="mt-1.5 flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 font-mono text-xs text-cyan-300">
                  <span>npm install three framer-motion lucide-react &amp;&amp; npm run build</span>
                  <button
                    onClick={() =>
                      copyCommand(
                        'npm install three framer-motion lucide-react && npm run build'
                      )
                    }
                    className="text-slate-400 hover:text-white ml-2"
                    title="Copy command"
                  >
                    {copiedCmd ===
                    'npm install three framer-motion lucide-react && npm run build' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </li>
              <li>
                <strong className="text-white">Push to GitHub (`github.com/tanyasync`):</strong> Create a new repository named <code className="text-cyan-300">portfolio</code>, commit <code className="text-cyan-300">src/App.jsx</code>, and push to <code className="text-cyan-300">main</code>.
              </li>
              <li>
                <strong className="text-white">Deploy on Vercel:</strong> Sign in at{' '}
                <span className="text-cyan-300">vercel.com</span> with GitHub, import your{' '}
                <code className="text-cyan-300">portfolio</code> repo (Framework: <strong>Vite</strong>), and click <strong>Deploy</strong>.
              </li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
