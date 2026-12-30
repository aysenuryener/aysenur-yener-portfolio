import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

type ProjectGroup = 'Applications' | 'Websites' | 'Games';

interface ProjectData {
  group: ProjectGroup;
  name: string;
  description: string;
  liveUrl: string;
  badge?: string;
  buttonLabel?: string;
  imageFocus?: string;
  video?: string;
  poster?: string;
  col1Image1?: string;
  col1Image2?: string;
  col2Image?: string;
}

const PROJECTS: ProjectData[] = [
  // ── Applications ────────────────────────────────────────────────
  {
    group: 'Applications',
    name: 'Ayora',
    description:
      'A personal voice assistant with a live interface. Understands and answers naturally in both English and Turkish, alongside real-time system and environment readouts.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    video: '/projects/ayora.mp4',
    poster: '/projects/ayora-poster.webp',
  },
  {
    group: 'Applications',
    name: 'AY Lingo',
    description:
      'A language-learning app simple enough for children — audio flashcards, quizzes, daily targets and progress tracking.',
    liveUrl: 'https://ay-lingo.vercel.app',
    col1Image1: '/ay-lingo.webp',
    col1Image2: '/ay-lingo.webp',
    col2Image: '/ay-lingo.webp',
  },
  {
    group: 'Applications',
    name: 'Lead Hunter',
    description:
      'Finds and prioritises potential clients. Every business is scored on two independent axes — spending capacity and what is missing from their current presence — so outreach starts with the companies most likely to say yes. Includes pipeline tracking and export.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    col1Image1: '/lead-hunter.webp',
    col1Image2: '/lead-hunter.webp',
    col2Image: '/lead-hunter.webp',
  },
  {
    group: 'Applications',
    name: 'AY Master Web OS',
    description:
      'Produces complete, industry-specific websites across thirteen sectors. Choose an industry and a look; the site assembles itself, and everything is managed from a single panel afterwards.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    col1Image1: '/ay-master-web-os.webp',
    col1Image2: '/ay-master-web-os.webp',
    col2Image: '/ay-master-web-os.webp',
  },
  {
    group: 'Applications',
    name: 'AY Content Director',
    description:
      'An AI content tool for brands — generates on-brand marketing and social copy, remembers what has already been produced to avoid repeats, and keeps a searchable archive of everything created.',
    liveUrl: '#',
    badge: 'Internal tool — not publicly accessible',
    col1Image1: '/ay-brand-director.webp',
    col1Image2: '/ay-brand-director.webp',
    col2Image: '/ay-brand-director.webp',
  },

  // ── Websites ────────────────────────────────────────────────────
  {
    group: 'Websites',
    name: 'KYNEE',
    description:
      'Bilingual online store for a cap brand inspired by symbols. Collection, product pages and admin panel in one place.',
    liveUrl: 'https://kynee.com.tr/tr/urunler',
    col1Image1: '/projects/kynee-1.webp',
    col1Image2: '/projects/kynee-2.webp',
    col2Image: '/projects/kynee-3.webp',
    imageFocus: '78% 50%',
  },
  {
    group: 'Websites',
    name: 'Rabbit Heart',
    description:
      'Brand website for a Turkish olive and olive oil producer, with products, brand story and WhatsApp ordering.',
    liveUrl: 'https://rabbitheartoliveoil.com',
    col1Image1: '/projects/rabbit-heart-1.webp',
    col1Image2: '/projects/rabbit-heart-2.webp',
    col2Image: '/projects/rabbit-heart-3.webp',
  },
  {
    group: 'Websites',
    name: 'Yener Halı Yıkama ve Oto Kuaför',
    description:
      'Service website covering nine cleaning categories, designed to turn local searches into phone calls and WhatsApp messages.',
    liveUrl: 'https://kalkanderehalıyıkama.com.tr',
    col1Image1: '/yener-hali-yikama.webp',
    col1Image2: '/yener-hali-yikama.webp',
    col2Image: '/yener-hali-yikama.webp',
  },
  {
    group: 'Websites',
    name: 'Köşe Bucak',
    description:
      'Made-to-measure e-commerce for floor seating. Customers enter their own dimensions and watch the price update instantly, then order, pay and follow delivery. Products, pricing and sales are managed from an admin panel.',
    liveUrl: 'https://minder-sitesi.kosebucak.workers.dev',
    col1Image1: '/kose-bucak.webp',
    col1Image2: '/kose-bucak.webp',
    col2Image: '/kose-bucak.webp',
  },
  {
    group: 'Websites',
    name: 'Öz İstanbul Pest Control',
    description:
      'Multi-page service website for a pest control company, built for fast loading and local visibility, with call and WhatsApp always in reach.',
    liveUrl: '#',
    col1Image1: '/oz-istanbul-ilaclama.webp',
    col1Image2: '/oz-istanbul-ilaclama.webp',
    col2Image: '/oz-istanbul-ilaclama.webp',
  },
  {
    group: 'Websites',
    name: 'Ayşenur Yener — Brand Site',
    description:
      "The studio's own brand site, built in three languages — English, Turkish and Arabic. Presents premium product visuals, campaign work and brand storytelling, with an introduction video and a direct project enquiry flow.",
    liveUrl: 'https://www.aysenuryener.com.tr',
    col1Image1: '/projects/ay-studio-2027-1.webp',
    col1Image2: '/projects/ay-studio-2027-2.webp',
    col2Image: '/projects/ay-studio-2027-3.webp',
    imageFocus: '42% 50%',
  },
  {
    group: 'Websites',
    name: 'AY Rezidans',
    description:
      'Explorable digital model of a housing project: turn the building, pick an apartment, walk through the rooms. Sample project, in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/ay-rezidans/',
    col1Image1: '/projects/ay-rezidans-1.webp',
    col1Image2: '/projects/ay-rezidans-2.webp',
    col2Image: '/projects/ay-rezidans-3.webp',
  },
  {
    group: 'Websites',
    name: 'Virtual Fitting Room',
    description:
      'A fitting room for fashion, modest wear, bag and jewellery stores that sits on the product page. Drag an item onto the person and compare before and after. Sample project, in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/sanal-kabin/',
    col1Image1: '/projects/sanal-kabin-1.webp',
    col1Image2: '/projects/sanal-kabin-2.webp',
    col2Image: '/projects/sanal-kabin-3.webp',
  },
  {
    group: 'Websites',
    name: 'Mavikıyı Hotel',
    description:
      'Walk-in hotel tour: turn the building, choose a room, step inside and see its balcony view, then check availability. Sample project, in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/otel-turu/',
    col1Image1: '/projects/mavikiyi-1.webp',
    col1Image2: '/projects/mavikiyi-2.webp',
    col2Image: '/projects/mavikiyi-3.webp',
  },
  {
    group: 'Websites',
    name: 'Bungalow Village',
    description:
      'Walk-in tour for a cabin village: four cabins, each with its own deck and view, and a breakfast terrace. Sample project, in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/bungalov-turu/',
    col1Image1: '/projects/bungalov-1.webp',
    col1Image2: '/projects/bungalov-2.webp',
    col2Image: '/projects/bungalov-3.webp',
  },
  {
    group: 'Websites',
    name: 'Kandil Sofra',
    description:
      'Walk-in restaurant tour: enter the dining room, sit at a table, see its view and book it. Sample project, in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/restoran-turu/',
    col1Image1: '/projects/kandil-1.webp',
    col1Image2: '/projects/kandil-2.webp',
    col2Image: '/projects/kandil-3.webp',
  },
  {
    group: 'Websites',
    name: 'Dent',
    description:
      'Dental clinic website with a 3D tooth and implant you can turn by hand. Sample project.',
    liveUrl: 'https://www.aysenuryener.com.tr/oyun/dent.html',
    col1Image1: '/projects/dent-1.webp',
    col1Image2: '/projects/dent-2.webp',
    col2Image: '/projects/dent-3.webp',
  },
  {
    group: 'Websites',
    name: 'Urban Bite',
    description:
      'Restaurant website with a full menu, reservation flow and customer accounts, built around a dark editorial identity.',
    liveUrl: 'https://urban-bite-five.vercel.app',
    col1Image1: '/urban-bite.webp',
    col1Image2: '/urban-bite.webp',
    col2Image: '/urban-bite.webp',
  },
  {
    group: 'Websites',
    name: 'AY Coffee House',
    description:
      'Trilingual (English / Turkish / Arabic) five-page restaurant website with an optimized card-based menu system. Sample project.',
    liveUrl: 'https://ay-coffee-house.vercel.app',
    col1Image1: '/ay-coffee-house.webp',
    col1Image2: '/ay-coffee-house.webp',
    col2Image: '/ay-coffee-house.webp',
  },
  {
    group: 'Websites',
    name: 'AY Liman',
    description: 'Aegean coast restaurant portfolio — a fictional dining concept built as a creative showcase.',
    liveUrl: 'https://ay-liman.vercel.app',
    col1Image1: '/ay-liman.webp',
    col1Image2: '/ay-liman.webp',
    col2Image: '/ay-liman.webp',
  },
  {
    group: 'Websites',
    name: 'AY Eye Clinic — Clinic System',
    description:
      'Multi-sector clinic appointment booking system demo, with a live switchable sector engine. Sample project.',
    liveUrl: 'https://ay-klinik-demo.vercel.app',
    col1Image1: '/ay-klinik-demo.webp',
    col1Image2: '/ay-klinik-demo.webp',
    col2Image: '/ay-klinik-demo.webp',
  },
  {
    group: 'Websites',
    name: 'AY Eye Clinic — Marketing Site',
    description:
      'Privacy-compliant clinic marketing and reservation template with patient consent flows. Sample project.',
    liveUrl: 'https://vista-goz-web.vercel.app',
    col1Image1: '/ay-goz-sagligi.webp',
    col1Image2: '/ay-goz-sagligi.webp',
    col2Image: '/ay-goz-sagligi.webp',
  },

  // ── Games ───────────────────────────────────────────────────────
  {
    group: 'Games',
    name: 'Minik Kaşif',
    description:
      'Voiced 3D game for preschoolers: letters, lines, numbers, adding and subtracting. Playable in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/oyun/minik-kasif.html',
    buttonLabel: 'Play Now',
    col1Image1: '/projects/minik-kasif-1.webp',
    col1Image2: '/projects/minik-kasif-2.webp',
    col2Image: '/projects/minik-kasif-3.webp',
  },
  {
    group: 'Games',
    name: 'Sayı Adaları',
    description:
      'A maths adventure for grades 5 to 8, solved island by island. Playable in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/oyun/sayi-adalari.html',
    buttonLabel: 'Play Now',
    col1Image1: '/projects/sayi-adalari-1.webp',
    col1Image2: '/projects/sayi-adalari-2.webp',
    col2Image: '/projects/sayi-adalari-3.webp',
    imageFocus: '74% 50%',
  },
  {
    group: 'Games',
    name: 'Düğüm',
    description:
      'A maths card game for middle school: find the link between numbers and weave your kilim. Playable in Turkish.',
    liveUrl: 'https://www.aysenuryener.com.tr/oyun/dugum.html',
    buttonLabel: 'Play Now',
    col1Image1: '/projects/dugum-1.webp',
    col1Image2: '/projects/dugum-2.webp',
    col2Image: '/projects/dugum-3.webp',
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
  focus?: string;
}

const ImageSlot = ({ src, alt, name, className, style, focus }: ImageSlotProps) => (
  <div className={className} style={style}>
    {src ? (
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={focus ? { objectPosition: focus } : undefined}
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
  const [videoStarted, setVideoStarted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Long groups use smaller steps so front cards stay large and later cards stay on screen
  const steps = Math.max(total - 1, 1);
  const targetScale = 1 - (total - 1 - index) * Math.min(0.03, 0.12 / steps);
  const stackOffset = index * Math.min(28, 112 / steps);
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const toggleVideoMute = () => {
    const v = videoRef.current;
    if (v && !videoStarted) {
      setVideoStarted(true);
      v.play().catch(() => {});
    }
    setVideoMuted((m) => !m);
  };

  return (
    <div
      ref={cardRef}
      className="sticky top-24 md:top-32 h-[85vh] w-full"
      style={{ top: `${96 + stackOffset}px` }}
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
              <h3
                className="notranslate font-medium uppercase text-[#D7E2EA] leading-tight"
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
              <LiveProjectButton label={project.buttonLabel} href={project.liveUrl} className="w-full sm:w-auto" />
            </div>
          ) : project.badge ? (
            <div className="shrink-0 self-start sm:self-auto pt-1 sm:pt-2 md:pt-3 w-full sm:w-auto">
              <span className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA]/25 px-4 py-3 sm:px-10 sm:py-3.5 text-[0.65rem] sm:text-base text-center font-medium uppercase tracking-wide sm:tracking-widest text-[#D7E2EA]/40 sm:whitespace-nowrap w-full sm:w-auto">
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
              poster={project.poster}
              muted={videoMuted}
              loop
              playsInline
              preload="none"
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
              focus={project.imageFocus}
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
  const games = PROJECTS.filter((p) => p.group === 'Games');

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
            return (
              <ProjectCard
                key={project.name}
                project={project}
                displayNumber={String(applications.indexOf(project) + 1).padStart(2, '0')}
                index={applications.indexOf(project)}
                total={applications.length}
              />
            );
          })}
        </div>

        <GroupHeading label="Websites" />
        <div className="mb-16 sm:mb-20 md:mb-24">
          {websites.map((project) => {
            return (
              <ProjectCard
                key={project.name}
                project={project}
                displayNumber={String(websites.indexOf(project) + 1).padStart(2, '0')}
                index={websites.indexOf(project)}
                total={websites.length}
              />
            );
          })}
        </div>

        <GroupHeading label="Games" />
        <div>
          {games.map((project) => {
            return (
              <ProjectCard
                key={project.name}
                project={project}
                displayNumber={String(games.indexOf(project) + 1).padStart(2, '0')}
                index={games.indexOf(project)}
                total={games.length}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
