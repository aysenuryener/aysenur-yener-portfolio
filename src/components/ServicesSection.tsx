import FadeIn from './FadeIn';


const SERVICES = [
  {
    number: '01',
    title: 'Web Design',
    description:
      'I design clean, compelling interfaces that prioritize user flow, hierarchy, and visual clarity — turning ideas into experiences people enjoy using.',
  },
  {
    number: '02',
    title: 'Booking & Reservation Systems',
    description:
      'I build end-to-end booking/reservation systems for clinics, restaurants, and service businesses — flawless on every screen with React, Next.js, and Tailwind, running smoothly on Vercel.',
  },
  {
    number: '03',
    title: 'AI Integration',
    description:
      'I connect Gemini, Claude, and OpenAI APIs to real products — from content generation tools to customer support systems.',
  },
  {
    number: '04',
    title: 'Product Visualization',
    description:
      'I produce premium-quality product imagery with endless variations, with no physical photoshoot required.',
  },
  {
    number: '05',
    title: 'Campaign Design',
    description:
      'End-to-end creative concept and visual campaign production — building a cohesive visual language for your brand.',
  },
  {
    number: '06',
    title: 'Brand Storytelling',
    description:
      'I translate your brand\'s emotional language into visual narrative, social media, and ad content.',
  },
  {
    number: '07',
    title: 'Industry-Specific Site Development',
    description:
      'I develop customizable web systems tailored to each industry\'s language and needs — a fast, solid, scalable foundation instead of starting from scratch.',
  },
  {
    number: '08',
    title: 'Automation',
    description:
      'I automate repetitive business workflows — from lead follow-ups to content and reporting pipelines — so tasks run on their own instead of eating up your day.',
  },
];

const SUREC = ['Discovery', 'Concept', 'Production', 'Revision', 'Delivery'];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="mx-auto max-w-5xl mt-16 sm:mt-20 md:mt-24">
        <FadeIn y={30}>
          <p className="text-xs uppercase tracking-widest text-[#0C0C0C]/40 mb-8">Process</p>
        </FadeIn>
        <div className="flex flex-wrap gap-y-6">
          {SUREC.map((adim, i) => (
            <FadeIn key={adim} delay={i * 0.08} className="flex items-center">
              <div className="flex items-center gap-3 pr-6">
                <span className="font-black text-[#0C0C0C]/30 text-lg">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[#0C0C0C]/70 uppercase tracking-wide text-sm">{adim}</span>
              </div>
              {i < SUREC.length - 1 && <span className="hidden sm:block h-px w-8 bg-[#0C0C0C]/20 mr-6" />}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
