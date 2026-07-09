import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import AnimatedText from './AnimatedText';

const ABOUT_TEXT =
  "AI-native bir yaratıcı üretim yaklaşımıyla çalışıyorum: her marka için butik stüdyo hassasiyetinde, kişiye özel görsel dünyalar kuruyorum. Sektöre özel, yapay zeka destekli web siteleri ve dijital sistemler de tasarlıyorum — randevu sistemlerinden marka görseline kadar. Yapay Zeka Kullanımı ve Prompt Uzmanlığı sertifikalıyım. Süreç boyunca tek muhatabınız benim — ajans kalabalığı olmadan, doğrudan iletişim ve hızlı teslimat.";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 sm:px-8 md:px-10 py-20"
    >
      {/* Corner decorative 3D images */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[60px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[55px] sm:w-[140px] md:w-[180px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[60px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[65px] sm:w-[170px] md:w-[220px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16 text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Hakkımda
          </h2>
        </FadeIn>

          <div className="flex flex-col items-center gap-12 sm:gap-16 md:gap-20">
                    <AnimatedText
                      text={ABOUT_TEXT}
                      className="font-medium leading-relaxed text-[#D7E2EA] max-w-[560px]"
                      style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
                    />

                    {/* Skills */}
                    <FadeIn delay={0.15} className="w-full max-w-3xl">
                      <div className="flex flex-col gap-5 sm:gap-6">
                        {[
                          {
                            label: 'Uzmanlık Alanları',
                            items: ['Moda', 'Aksesuar', 'Güzellik', 'İç Mekan', 'Gastronomi', 'Otomotiv', 'Yaşam'],
                          },
                          {
                            label: 'Hizmetler',
                            items: ['Web Tasarım', 'Randevu & Rezervasyon Sistemleri', 'Yapay Zeka Entegrasyonu', 'Marka Görseli & Video Üretimi'],
                          },
                          {
                            label: 'Teknolojiler',
                            items: ['React', 'Next.js', 'Tailwind', 'Supabase'],
                          },
                          {
                            label: 'Araçlar & Platformlar',
                            items: ['Figma', 'Vercel', 'Git', 'GitHub', 'Canva'],
                          },
                          {
                            label: 'Yapay Zeka',
                            items: ['Claude', 'Gemini', 'OpenAI', 'Prompt Mühendisliği'],
                          },
                        ].map((group) => (
                          <div
                            key={group.label}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5"
                          >
                            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 sm:w-44 sm:shrink-0 sm:text-right">
                              {group.label}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/[0.03] px-3 py-1 text-sm text-[#D7E2EA]/80 hover:border-[#D7E2EA]/40 hover:text-[#D7E2EA] transition-colors"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </FadeIn>

                    <FadeIn delay={0.2} className="w-full max-w-3xl">
                      <div className="flex flex-col items-center gap-4">
                        <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40">
                          Sertifika
                        </span>
                        <a
                          href="/certificate.jpg"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full max-w-md overflow-hidden rounded-2xl border border-[#D7E2EA]/15 transition-colors hover:border-[#D7E2EA]/40"
                        >
                          <img
                            src="/certificate.jpg"
                            alt="Yapay Zeka Kullanımı ve Prompt Uzmanlığı Sertifikası"
                            className="w-full h-auto"
                            loading="lazy"
                            draggable={false}
                          />
                        </a>
                        <p className="text-center text-sm text-[#D7E2EA]/60 max-w-md">
                          Yapay Zeka Kullanımı ve Prompt Uzmanlığı Eğitimi — Ataşehir Adıgüzel MYO, 2026
                        </p>
                      </div>
                    </FadeIn>

                    <FadeIn delay={0.25}>
                      <ContactButton />
                    </FadeIn>
                  </div>      </div>
    </section>
  );
};

export default AboutSection;
