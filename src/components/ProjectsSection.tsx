import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

type ProjectGroup = 'Applications' | 'Websites';

interface ProjectData {
  group: ProjectGroup;
  category: string;
  name: string;
  description: string;
  liveUrl: string;
  badge?: string;
  video?: string;
  col1Image1?: string;
  col1Image2?: string;
  col2Image?: string;
}

const PROJECTS: ProjectData[] = [
  // ── Applications ──────────────────────────────────────────────
  {
    group: 'Applications',
    category: 'React, Supabase, PostgreSQL',
    name: 'Yener Carpet Cleaning & Auto Detailing',
    description:
      'Full operations platform for a carpet cleaning business: order intake, customer records, job tracking and status updates. Currently in daily production use.',
    liveUrl: 'https://kalkanderehalıyıkama.com.tr',
    col1Image1: '/yener-hali-yikama.png',
    col1Image2: '/yener-hali-yikama.png',
    col2Image: '/yener-hali-yikama.png',
  },
  {
    group: 'Applications',
    category: 'Python, Gemini API, Speech Recognition',
    name: 'Ayora',
    description:
      'A personal AI voice assistant with a real-time interface — live system monitoring, weather, and natural spoken conversation in both English and Turkish. Built from scratch as a desktop voice core.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    video: '/projects/ayora.mp4',
  },
  {
    group: 'Applications',
    category: 'React, TypeScript, Supabase',
    name: 'AY Lingo',
    description:
      'Multilingual language-learning application designed to be simple enough for children while remaining useful for adult learners.',
    liveUrl: 'https://ay-lingo.vercel.app',
    col1Image1: '/ay-lingo.png',
    col1Image2: '/ay-lingo.png',
    col2Image: '/ay-lingo.png',
  },
  {
    group: 'Applications',
    category: 'Next.js 15, Prisma, Supabase, Inngest',
    name: 'Lead Hunter',
    description:
      'AI-powered lead intelligence platform. Discovers and scores potential business clients by sector and location, with automated qualification and outreach pipelines.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    col1Image1: '/lead-hunter.png',
    col1Image2: '/lead-hunter.png',
    col2Image: '/lead-hunter.png',
  },
  {
    group: 'Applications',
    category: 'Next.js, TypeScript, Tailwind, Three.js',
    name: 'AY Master Web OS',
    description:
      'Config-driven website framework that generates premium, sector-specific sites from a shared design engine — with live theme, typography, motion, and 3D scene builders.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    col1Image1: '/ay-master-web-os.png',
    col1Image2: '/ay-master-web-os.png',
    col2Image: '/ay-master-web-os.png',
  },
  {
    group: 'Applications',
    category: 'Next.js, TypeScript, Supabase',
    name: 'AY Content Director',
    description: 'Provider-independent AI content management application.',
    liveUrl: 'https://ay-content-director.vercel.app',
    col1Image1: '/ay-brand-director.jpg',
    col1Image2: '/ay-brand-director.jpg',
    col2Image: '/ay-brand-director.jpg',
  },

  // ── Websites ───────────────────────────────────────────────────
  {
    group: 'Websites',
    category: 'React, Cloudflare Workers, Supabase',
    name: 'Köşe Bucak',
    description:
      'Made-to-measure e-commerce platform. Customers order by entering custom dimensions with dynamic pricing, integrated payments, order and shipping tracking, plus an admin panel with built-in analytics.',
    liveUrl: 'https://minder-sitesi.kosebucak.workers.dev',
    col1Image1: '/kose-bucak.png',
    col1Image2: '/kose-bucak.png',
    col2Image: '/kose-bucak.png',
  },
  {
    group: 'Websites',
    category: 'React, Vite, TypeScript',
    name: 'Urban Bite',
    description:
      'Modern, city-style restaurant website with a clean, contemporary digital presence.',
    liveUrl: 'https://urban-bite-five.vercel.app',
    col1Image1: '/urban-bite.png',
    col1Image2: '/urban-bite.png',
    col2Image: '/urban-bite.png',
  },
  {
    group: 'Websites',
    category: 'React, WebP optimization',
    name: 'AY Coffee House',
    description:
      'Trilingual (English / Turkish / Arabic) five-page restaurant website with an optimized card-based menu system.',
    liveUrl: 'https://ay-coffee-house.vercel.app',
    col1Image1: '/ay-coffee-house.jpg',
    col1Image2: '/ay-coffee-house.jpg',
    col2Image: '/ay-coffee-house.jpg',
  },
  {
    group: 'Websites',
    category: 'React, Tailwind',
    name: 'AY Liman',
    description: 'Aegean coast restaurant portfolio — a fictional dining concept built as a creative showcase.',
    liveUrl: '#',
    col1Image1: '/ay-liman.jpg',
    col1Image2: '/ay-liman.jpg',
    col2Image: '/ay-liman.jpg',
  },
  {
    group: 'Websites',
    category: 'React, Tailwind, Framer Motion',
    name: 'AY Mobilya',
    description:
      'Luxury furniture showcase site with a refined editorial layout and AI-generated product imagery.',
    liveUrl: '#',
  },
  {
    group: 'Websites',
    category: 'Next.js, TypeScript, Tailwind',
    name: 'AY Eye Clinic — Clinic System',
    description:
      'Multi-sector clinic appointment booking system demo, with a live switchable sector engine.',
    liveUrl: 'https://ay-klinik-demo.vercel.app',
    col1Image1: '/ay-klinik-demo.jpg',
    col1Image2: '/ay-klinik-demo.jpg',
    col2Image: '/ay-klinik-demo.jpg',
  },
  {
    group: 'Websites',
    category: 'Next.js, TypeScript, Tailwind',
    name: 'AY Eye Clinic — Marketing Site',
    description:
      'Privacy-compliant clinic marketing and reservation template with patient consent flows.',
    liveUrl: 'https://vista-goz-web.vercel.app',
    col1Image1: '/ay-goz-sagligi.jpg',
    col1Image2: '/ay-goz-sagligi.jpg',
    col2Image: '/ay-goz-sagligi.jpg',
  },
  {
    group: 'Websites',
    category: 'React, SEO optimization',
    name: 'Öz İstanbul Pest Control',
    description:
      'Multi-page service website engineered for SEO performance and fast load times, built for lead generation.',
    liveUrl: '#',
  },
];

const initials = (name: string) =>
  name
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

interface ImageSlotProps {
  src?: string;
  alt: string;
  name: string;
  className: string;
  style: React.CSSProperties;
}

const ImageSlot = ({ src, alt, name, className, style }: ImageSlotProps) => (
  <div className={className} style={style}>
    {src ? (
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ) : (
      <div className="flex h-full w-full items-center justify-center bg-[#D7E2EA]/[0.04] text-[#D7E2EA]/25">
        <span className="font-black" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>
          {initials(name)}
        </span>
      </div>
    )}
  </div>
);

interface ProjectCardProps {
  project: ProjectData;
  displayNumber: string;
  index: number;
  total: number;
}

const ProjectCard = ({ project, displayNumber, index, total }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoMuted, setVideoMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const toggleVideoMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setVideoMuted(v.muted);
  };

  return (
    <div
      ref={cardRef}
      className="sticky top-24 md:top-32 h-[85vh] w-full"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.article
        style={{ scale }}
        className="origin-top mx-auto h-full w-full flex flex-col gap-4 sm:gap-6 md:gap-8 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top row: number + meta + button/badge */}
        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-4 sm:gap-6">
          <div className="flex flex-row items-start gap-3 sm:gap-6 md:gap-10 min-w-0 w-full">
            <div
              className="shrink-0 font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
            >
              {displayNumber}
            </div>

            <div className="flex flex-col gap-1 sm:gap-3 pt-1 sm:pt-3 md:pt-4 min-w-0 flex-1">
              <span
                className="font-light uppercase tracking-widest text-[#D7E2EA]/60"
                style={{ fontSize: 'clamp(0.65rem, 1.2vw, 1rem)' }}
              >
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="font-light normal-case text-[#D7E2EA]/50 leading-snug max-w-md"
                style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1rem)' }}
              >
                {project.description}
              </p>
            </div>
          </div>

          {project.liveUrl !== '#' ? (
            <div className="shrink-0 self-start sm:self-auto pt-1 sm:pt-2 md:pt-3 w-full sm:w-auto">
              <LiveProjectButton href={project.liveUrl} className="w-full sm:w-auto" />
            </div>
          ) : project.badge ? (
            <div className="shrink-0 self-start sm:self-auto pt-1 sm:pt-2 md:pt-3 w-full sm:w-auto">
              <span className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA]/25 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA]/40 whitespace-nowrap w-full sm:w-auto">
                {project.badge}
              </span>
            </div>
          ) : null}
        </div>

        {/* Bottom row: video OR two-column image grid */}
        {project.video ? (
          <div
            className="relative flex-1 min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-black"
            onClick={toggleVideoMute}
          >
            <video
              ref={videoRef}
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full cursor-pointer object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleVideoMute();
              }}
              aria-label={videoMuted ? 'Unmute video' : 'Mute video'}
              className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 hover:scale-110"
            >
              {videoMuted ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[40%_60%] gap-3 sm:gap-4 md:gap-5 flex-1 min-h-0">
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 min-h-0">
              <ImageSlot
                src={project.col1Image1}
                alt={`${project.name} preview 1`}
                name={project.name}
                className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <ImageSlot
                src={project.col1Image2}
                alt={`${project.name} preview 2`}
                name={project.name}
                className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>

            <ImageSlot
              src={project.col2Image}
              alt={`${project.name} preview 3`}
              name={project.name}
              className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] min-h-0"
              style={{}}
            />
          </div>
        )}
      </motion.article>
    </div>
  );
};

const GroupHeading = ({ label }: { label: ProjectGroup }) => (
  <FadeIn y={20}>
    <div className="mb-8 sm:mb-10 flex items-center gap-4 sm:gap-6 px-2 sm:px-4">
      <span
        className="shrink-0 font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/70"
        style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.1rem)' }}
      >
        {label}
      </span>
      <span className="h-px flex-1 bg-[#D7E2EA]/15" />
    </div>
  </FadeIn>
);

const ProjectsSection = () => {
  const applications = PROJECTS.filter((p) => p.group === 'Applications');
  const websites = PROJECTS.filter((p) => p.group === 'Websites');

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-7xl">
        <GroupHeading label="Applications" />
        <div className="mb-16 sm:mb-20 md:mb-24">
          {applications.map((project) => {
            const index = PROJECTS.indexOf(project);
            return (
              <ProjectCard
                key={project.name}
                project={project}
                displayNumber={String(applications.indexOf(project) + 1).padStart(2, '0')}
                index={index}
                total={PROJECTS.length}
              />
            );
          })}
        </div>

        <GroupHeading label="Websites" />
        <div>
          {websites.map((project) => {
            const index = PROJECTS.indexOf(project);
            return (
              <ProjectCard
                key={project.name}
                project={project}
                displayNumber={String(websites.indexOf(project) + 1).padStart(2, '0')}
                index={index}
                total={PROJECTS.length}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
