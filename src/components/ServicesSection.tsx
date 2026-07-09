import FadeIn from './FadeIn';


const SERVICES = [
  {
    number: '01',
    title: 'Web Tasarım',
    description:
      'Kullanıcı akışını, hiyerarşiyi ve görsel netliği önceliklendiren sade, etkileyici arayüzler tasarlıyorum — fikirleri insanların kullanmaktan keyif aldığı deneyimlere dönüştürüyorum.',
  },
  {
    number: '02',
    title: 'Randevu & Rezervasyon Sistemleri',
    description:
      'Klinik, restoran ve hizmet sektörleri için uçtan uca randevu/rezervasyon sistemleri kuruyorum — React, Next.js ve Tailwind ile her ekranda kusursuz, Vercel üzerinde sorunsuz yayında.',
  },
  {
    number: '03',
    title: 'Yapay Zeka Entegrasyonu',
    description:
      'Gemini, Claude ve OpenAI API\'lerini gerçek ürünlere bağlıyorum — içerik üretim araçlarından müşteri destek sistemlerine kadar.',
  },
  {
    number: '04',
    title: 'Ürün Görselleştirme',
    description:
      'Fiziksel çekim gerektirmeden premium kalitede, sonsuz varyasyonlu ürün görselleri üretiyorum.',
  },
  {
    number: '05',
    title: 'Kampanya Tasarımı',
    description:
      'Uçtan uca kreatif konsept ve görsel kampanya üretimi — markanız için bütünlüklü bir görsel dil kuruyorum.',
  },
  {
    number: '06',
    title: 'Marka Hikayesi Anlatımı',
    description:
      'Markanızın duygusal dilini görsel anlatıya, sosyal medya ve reklam içeriklerine dönüştürüyorum.',
  },
  {
    number: '07',
    title: 'Sektöre Özel Site Geliştirme',
    description:
      'Her sektörün kendi diline ve ihtiyacına uygun, özelleştirilebilir web sistemleri geliştiriyorum — sıfırdan tasarım yerine hızlı, sağlam ve ölçeklenebilir bir temel sunuyorum.',
  },
];

const SUREC = ['Keşif', 'Konsept', 'Üretim', 'Revizyon', 'Teslimat'];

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
          Hizmetler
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
          <p className="text-xs uppercase tracking-widest text-[#0C0C0C]/40 mb-8">Süreç</p>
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
