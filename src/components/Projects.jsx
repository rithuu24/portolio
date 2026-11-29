import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Authentic Project Data aligned with Haritha S.'s Resume & 2027 AI Engineering Roadmap
const projectsData = [
  {
    title: 'Automated Software QA & Neural Repair',
    category: 'Local LLM Inference & Code Healing',
    description:
      'Full-stack software maintenance framework orchestrating local GPU-accelerated LLM inference with 100% data sovereignty, sub-second repair latency, and 99.2% schema validation.',
    highlights: [
      'Engineered autonomous Neural Code Healing and Polyglot Logic Synthesis modules with React + FastAPI.',
      'Achieved 99.2% structured schema validation accuracy and sub-second automated repair latency.',
      'Published & presented as a peer-reviewed research paper at the ICSTEM 2026 conference.'
    ],
    tags: ['React', 'FastAPI', 'Python', 'Local LLMs'],
    match: '99%',
    episode: 'S01 E01',
    year: '2026',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'ICSTEM 2026 PAPER'
  },
  {
    title: 'DocuFlow-RAG: Multimodal VLM Document-to-CRM',
    category: 'Vision-Language Document AI & Agentic RAG',
    description:
      'Sovereign multimodal Document-to-CRM pipeline combining VLM layout parsing, Pydantic v2 provenance extraction, Hybrid BM25+Dense RRF retrieval, and a built-in RAG evaluation harness.',
    highlights: [
      'Upgrades legacy OCR with layout-aware VLM parsing (Ollama Qwen2.5-VL / Vision API) and normalized bounding-box provenance.',
      'Implements Hybrid BM25 + Dense Reciprocal Rank Fusion (RRF) with an Agentic Self-Correction loop and groundedness gate.',
      'Includes a Human-in-the-Loop CRM review queue, automated RAGAS-style eval benchmark, React 19 studio UI, and Docker Compose stack.'
    ],
    tags: ['Python', 'FastAPI', 'VLM / RAG', 'React', 'Docker'],
    match: '99%',
    episode: 'S01 E02',
    year: '2027',
    githubUrl: 'https://github.com/rithuu24/docuflow-agentic-rag',
    badge: '2027 FLAGSHIP'
  },
  {
    title: 'AI-Driven Solar Energy Optimization',
    category: 'Deep Learning & Smart Grid (MNRE)',
    description:
      'Hybrid AI research comparing LSTM, CNN, and Hybrid architectures on solar irradiance, temperature, and humidity metrics for the Ministry of New and Renewable Energy.',
    highlights: [
      'Developed and deployed solar predictive models for MNRE / National Informatics Centre Division.',
      'Benchmarked LSTM, CNN, and Hybrid deep learning architectures to maximize forecasting accuracy.',
      'Received a formal commendation from Senior Scientists for technical impact and web dashboard UX.'
    ],
    tags: ['TensorFlow', 'PyTorch', 'LSTM / CNN', 'Python'],
    match: '99%',
    episode: 'S01 E03',
    year: '2025',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'MNRE COMMENDED'
  },
  {
    title: 'Zoho CRM OCR & LLM Resume Parser',
    category: 'Enterprise Document AI (Zoho Intern)',
    description:
      'Automated physical-to-digital CRM data entry and LLM-driven resume parsing system built during AI & ML Internship at Zoho Corporation.',
    highlights: [
      'Applied Large Language Models to extract structured candidate profiles with higher extraction accuracy.',
      'Integrated Tesseract OCR directly into Zoho CRM data entry workflows to eliminate manual input.',
      'Designed AI/ML testing and validation strategies for Zoho CRM Recommendation Systems.'
    ],
    tags: ['Python', 'LLMs', 'Tesseract OCR', 'RecSys QA'],
    match: '98%',
    episode: 'S01 E04',
    year: '2025',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'ZOHO CORP'
  },
  {
    title: 'Polyglot Code Optimization Engine',
    category: 'Algorithmic Complexity Refactoring',
    description:
      'Autonomous refactoring engine that detects computational bottlenecks and rewrites inefficient algorithmic loops into high-performance data structures.',
    highlights: [
      'Analyzes time and space complexity across Python, Java, and TypeScript codebases.',
      'Synthesizes drop-in optimized implementations verified against automated unit tests.',
      'Integrated as a core module inside the Automated Software QA & Repair platform.'
    ],
    tags: ['Python', 'Algorithms', 'AST Analysis', 'FastAPI'],
    match: '98%',
    episode: 'S01 E05',
    year: '2026',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'CORE ENGINE'
  },
  {
    title: 'Smart Grid Interactive Analytics Hub',
    category: 'Energy Forecasting & Visualization',
    description:
      'Interactive web dashboard visualizing multi-model solar generation comparisons, weather telemetry, and smart-grid demand planning metrics.',
    highlights: [
      'Visualizes real-time model error curves across LSTM, CNN, and Hybrid AI predictions.',
      'Surfaces solar irradiance, temperature, and humidity correlations for energy planners.',
      'Presented directly to MNRE Senior Scientists via a streamlined browser interface.'
    ],
    tags: ['React', 'Python', 'Power BI', 'Scikit-Learn'],
    match: '97%',
    episode: 'S01 E06',
    year: '2025',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'LIVE ANALYTICS'
  },
  {
    title: 'CRM Recommendation QA Framework',
    category: 'Enterprise ML Testing & Validation',
    description:
      'Systematic AI/ML evaluation strategy testing ranking quality, regression stability, and edge-case behavior across enterprise CRM recommendation models.',
    highlights: [
      'Built automated test suites validating recommendation accuracy and precision metrics.',
      'Established reproducible evaluation baselines to prevent silent model drift before rollout.',
      'Delivered during the AI & ML Internship at Zoho Corporation, Chennai.'
    ],
    tags: ['Python', 'Scikit-Learn', 'ML Testing', 'SQL'],
    match: '97%',
    episode: 'S01 E07',
    year: '2025',
    githubUrl: 'https://github.com/rithuu24',
    badge: 'ML QA SUITE'
  },
  {
    title: 'Netflix-Style Developer Portfolio',
    category: 'Interactive UI/UX & GSAP Motion',
    description:
      'High-performance dark-themed studio portfolio featuring custom GSAP 3D scroll physics, Web Audio API Ta-Dum synthesizer, and holographic poster tilt effects.',
    highlights: [
      'Built with React 19, Vite, Tailwind CSS v4, GSAP ScrollTrigger, and Framer Motion.',
      'Features custom Web Audio API intro synthesis, 3D arc skill cards, and folder-fan animations.',
      'Automated CI/CD deployment pipeline to GitHub Pages via GitHub Actions.'
    ],
    tags: ['React', 'GSAP', 'Tailwind CSS', 'Vite'],
    match: '100%',
    episode: 'S01 E08',
    year: '2026',
    githubUrl: 'https://github.com/rithuu24/portolio',
    liveUrl: 'https://rithuu24.github.io/portolio/',
    badge: 'LIVE SITE'
  }
];

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([folderBackRef.current, folderFrontRef.current], {
        xPercent: -50,
        yPercent: -50
      });
      gsap.set(folderFrontRef.current, { transformOrigin: 'bottom center' });

      const getGridPos = (index) => {
        let row, col;
        if (index < 3) {
          row = 0;
          col = index;
        } else if (index === 3) {
          row = 1;
          col = 0;
        } else if (index === 4) {
          row = 1;
          col = 2;
        } else {
          row = 2;
          col = index - 5;
        }
        return { row, col };
      };

      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0
        });
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)'
        },
        (context) => {
          const { isDesktop, isMobile } = context.conditions;

          if (isDesktop) {
            let floatTween;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 50%',
                end: 'bottom 50%',
                toggleActions: 'play reverse play reverse',
                onEnter: () => {
                  if (floatTween) floatTween.kill();
                },
                onEnterBack: () => {
                  if (floatTween) floatTween.kill();
                },
                onLeave: () => {
                  if (floatTween) floatTween.kill();
                },
                onLeaveBack: () => {
                  if (floatTween) floatTween.kill();
                }
              },
              onComplete: () => {
                floatTween = gsap.to(cardsRef.current, {
                  y: '+=12',
                  rotation: '+=1',
                  duration: 3.5,
                  yoyo: true,
                  repeat: -1,
                  ease: 'sine.inOut',
                  stagger: { amount: 1.5, from: 'random' }
                });
              }
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 1.2,
              ease: 'power3.inOut'
            });

            tl.to(
              cardsRef.current,
              {
                y: -140,
                scale: 0.9,
                zIndex: 70,
                duration: 0.6,
                stagger: 0.04,
                ease: 'back.out(1.2)'
              },
              '-=0.6'
            );

            tl.to(
              cardsRef.current,
              {
                x: (i) => {
                  const w = Math.max(...cardsRef.current.map((c) => c?.offsetWidth || 0)) || 360;
                  const gap = 40;
                  const { col } = getGridPos(i);
                  return (col - 1) * (w + gap);
                },
                y: (i) => {
                  const h = Math.max(...cardsRef.current.map((c) => c?.offsetHeight || 0)) || 240;
                  const gap = 40;
                  const { row } = getGridPos(i);
                  return (row - 1) * (h + gap);
                },
                rotation: () => gsap.utils.random(-3, 3),
                scale: 1,
                duration: 1.4,
                stagger: { amount: 0.4, from: 'center' },
                ease: 'expo.out'
              },
              '-=0.2'
            );
          }

          if (isMobile) {
            const cardW = window.innerWidth * 0.8;
            const gap = 20;

            mobileCardsRef.current.forEach((card, i) => {
              if (!card) return;
              gsap.set(card, {
                x: -(i * (cardW + gap)),
                y: 0,
                scale: 0.4,
                opacity: 0,
                rotation: gsap.utils.random(-15, 15)
              });
            });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%'
              }
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 0.8,
              ease: 'power3.inOut'
            });

            tl.to(
              mobileCardsRef.current,
              {
                y: -100,
                opacity: 1,
                scale: 0.85,
                duration: 0.6,
                stagger: 0.05,
                ease: 'back.out(1.2)'
              },
              '-=0.4'
            );

            tl.to(
              mobileCardsRef.current,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: (i) => (i === 0 ? 1 : 0.92),
                opacity: (i) => (i === 0 ? 1 : 0.7),
                duration: 0.8,
                stagger: 0.08,
                ease: 'expo.out',
                onComplete: () => {
                  if (mobileCarouselRef.current) {
                    mobileCarouselRef.current.style.overflowX = 'auto';
                    mobileCarouselRef.current.style.pointerEvents = 'auto';
                  }
                }
              },
              '-=0.2'
            );
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#0b0b0b] min-h-[100svh] md:min-h-[170vh] relative font-sans overflow-x-clip text-white w-full flex items-center justify-center py-24 md:py-40 select-none"
    >
      {/* Top Episode Indicator */}
      <div className="absolute top-8 left-6 md:left-12 z-30 inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
        <span className="text-red-500 font-bold">EPISODE 04</span>
        <span className="text-white/40">|</span>
        <span>CLICK ANY CARD FOR DETAILS</span>
      </div>

      {/* Background Netflix Cinematic Title Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0">
        <h1 className="text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-white/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          ORIGINALS
        </h1>
      </div>

      {/* Ambient Crimson Glow behind folder */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Main Perspective Container */}
      <div className="mt-12 relative w-full max-w-7xl h-full flex items-center justify-center perspective-[2000px] z-10">
        <div className="relative w-0 h-0 transform-style-3d">
          {/* Folder Back */}
          <div
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#141414] rounded-[24px] border border-red-600/40 shadow-[0_20px_50px_rgba(229,9,20,0.25)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#1f1f1f] rounded-t-xl border-t border-red-600/30" />
            <div className="relative z-10 text-red-600 font-mono font-black text-2xl tracking-widest uppercase opacity-60">
              ARCHIVE_SLOTS
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projectsData.map((project, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="hidden md:block absolute w-[80vw] md:w-[33vw] max-w-[380px] aspect-[16/10] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <div className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:scale-[1.04] hover:border-red-600 hover:shadow-[0_35px_80px_rgba(229,9,20,0.35)] hover:-translate-y-2 cursor-pointer relative z-10 p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-2.5 py-1 rounded border border-red-600/20">
                    {project.episode}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-red-400 font-bold">
                      {project.match} Match
                    </span>
                    <span className="text-[9px] font-mono border border-white/30 px-1.5 py-0.5 text-white/70 rounded">
                      {project.badge}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 my-auto">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono text-white/70 bg-white/5 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-red-400 uppercase tracking-wider shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#1c1c1c] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex flex-col justify-end p-6 border-t border-red-600/40">
              <div className="w-20 h-1.5 bg-white/20 rounded-full mx-auto mb-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div
        ref={mobileCarouselRef}
        className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-auto py-12 flex items-center gap-6 px-[12.5vw] pointer-events-none z-[100] snap-x snap-mandatory overflow-x-hidden hide-scrollbar"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        {projectsData.map((project, i) => (
          <div
            key={`mob-${i}`}
            ref={(el) => (mobileCardsRef.current[i] = el)}
            onClick={() => setSelectedProject(project)}
            className="shrink-0 w-[78vw] aspect-[16/11] snap-center will-change-transform relative z-10 cursor-pointer"
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414] p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 bg-red-600/10 px-2 py-0.5 rounded">
                  {project.episode}
                </span>
                <span className="text-xs font-mono text-red-400 font-bold">
                  {project.match} Match
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white">{project.title}</h3>
                <p className="text-xs text-white/70 font-light line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-mono text-red-400">Open &rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Netflix Episode Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 select-text cursor-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#141414] border border-red-600/40 rounded-3xl p-6 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.95)] space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-red-600 text-white font-bold tracking-widest">
                    {selectedProject.episode}
                  </span>
                  <span className="text-emerald-400 font-bold">{selectedProject.match} Match</span>
                  <span className="text-white/40">&bull;</span>
                  <span className="text-white/60">{selectedProject.year}</span>
                  <span className="px-2 py-0.5 rounded border border-white/20 text-[10px] text-white/80">
                    {selectedProject.badge}
                  </span>
                </div>
                <p className="text-xs font-mono uppercase tracking-widest text-red-400">
                  {selectedProject.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-600 text-white flex items-center justify-center transition-colors shrink-0"
              >
                &times;
              </button>
            </div>

            <p className="text-sm md:text-base text-white/80 font-light leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2 text-sm text-white/80 font-light">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold">&#8250;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  View GitHub &rarr;
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded bg-white text-black hover:bg-white/90 font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  Live Demo
                </a>
              )}
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded bg-white/5 border border-white/15 hover:border-red-500/60 text-white font-bold text-xs uppercase tracking-widest transition-colors"
              >
                Discuss Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
