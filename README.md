# Ayşenur Yener — AY AI Creative Studio Portfolyo

Ayşenur Yener'in kişisel portfolyo sitesi — web tasarım, yapay zeka entegrasyonu ve marka görseli/video üretimi.

**React + TypeScript + Vite + Tailwind CSS + Framer Motion** ile geliştirildi, **Vercel**'de yayında.

## Stack

- React 18 / TypeScript
- Vite (build tool)
- Tailwind CSS
- Framer Motion (animasyonlar + scroll efektleri)
- Lucide React (ikonlar)
- Kanit font (Google Fonts, 300–900)

## Bölümler

1. **Hero** — isim, slogan, hero video
2. **Hakkımda** — bio + yetenekler + sertifika
3. **Hizmetler** — hizmet listesi + süreç adımları
4. **Projeler** — sticky-stacking proje kartları
5. **İletişim** — E-posta, WhatsApp, Instagram

## Yerel çalıştırma

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → /dist
npm run preview  # /dist önizleme
```

## Vercel'e deploy

```bash
vercel --prod --yes
```

## Proje yapısı

```
src/
├── App.tsx                    # tüm bölümleri birleştirir
├── main.tsx                   # React giriş noktası
├── index.css                  # global stiller
└── components/
    ├── HeroSection.tsx        # navbar, hero video, isim
    ├── AboutSection.tsx       # bio, yetenekler, sertifika
    ├── ServicesSection.tsx    # hizmetler + süreç
    ├── ProjectsSection.tsx    # proje kartları
    ├── ContactSection.tsx     # iletişim yöntemleri
    │
    ├── ContactButton.tsx
    ├── LiveProjectButton.tsx
    ├── FadeIn.tsx
    ├── Magnet.tsx
    └── AnimatedText.tsx
```
