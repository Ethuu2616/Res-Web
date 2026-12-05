import { UtensilsCrossed, CalendarDays, Leaf, ChefHat, Heart } from 'lucide-react'
import heroImg from '/hero-food-transparent.png'

const features = [
  { Icon: Leaf,    label: 'Fresh Ingredients' },
  { Icon: ChefHat, label: 'Expert Chefs' },
  { Icon: Heart,   label: 'Made with Love' },
]

export default function Hero() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative bg-white overflow-hidden" aria-label="Hero section">

      {/* ════════════════ DESKTOP ════════════════ */}
      <div className="hidden lg:flex">

        {/* ── Left: white text column — text flush to the right near the image ── */}
        <div className="flex items-center justify-end w-[46%] bg-white pl-8 pr-10 xl:pr-14 py-10">
          <div className="w-full max-w-[440px]">

            <p className="text-[#E8600A] text-[13px] font-semibold uppercase tracking-[3px] mb-4">
              Good Food | Good Mood
            </p>

            <h1 className="font-playfair text-[50px] xl:text-[56px] leading-[1.1] text-[#151515] font-bold mb-5">
              Delicious Food for{' '}
              <span
                className="text-[#E8600A] block"
                style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: '1.08em' }}
              >
                Every Mood
              </span>
            </h1>

            <p className="text-[#555555] text-[16px] leading-[1.75] mb-7 max-w-[400px]">
              Experience a perfect blend of taste, quality, and ambience. Every dish is
              crafted with love and passion to bring joy to your table.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={() => scrollTo('#menu')}
                className="flex items-center gap-2 bg-[#E8600A] text-white text-[13px] font-semibold uppercase tracking-wide px-6 py-3 rounded-[6px] hover:bg-[#cf5509] transition-colors"
              >
                <UtensilsCrossed size={15} /> Explore Menu
              </button>
              <button
                onClick={() => scrollTo('#reservation')}
                className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] text-[13px] font-semibold uppercase tracking-wide px-6 py-3 rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
              >
                <CalendarDays size={15} /> Book a Table
              </button>
            </div>

            <div className="flex items-center gap-7 flex-wrap">
              {features.map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#E8600A]" />
                  </div>
                  <span className="text-[#151515] text-[13px] font-semibold uppercase tracking-wide leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: image — full image visible, no crop, no border/shadow/radius ── */}
        <div className="relative flex-1 self-stretch overflow-hidden bg-white">
          <img
            src={heroImg}
            alt="Delicious food spread with baked paneer, vegetables, pasta and naan"
            className="absolute inset-0 w-full h-full object-contain object-center"
            loading="eager"
          />
          {/* 30+ badge */}
          <div className="absolute top-8 right-8 w-[88px] h-[88px] rounded-full bg-white shadow-xl flex flex-col items-center justify-center text-center border-2 border-[#E8600A]">
            <span className="text-[#E8600A] font-bold text-[22px] leading-none">30+</span>
            <span className="text-[#151515] text-[9px] font-bold uppercase leading-tight mt-1 tracking-wide">
              Signature<br />Dishes
            </span>
          </div>
        </div>
      </div>

      {/* ════════════════ MOBILE ════════════════ */}
      <div className="lg:hidden flex flex-col">

        {/* Text first */}
        <div className="px-5 pt-8 pb-6 bg-white">
          <p className="text-[#E8600A] text-[12px] font-semibold uppercase tracking-[3px] mb-3">
            Good Food | Good Mood
          </p>
          <h1 className="font-playfair text-[36px] leading-[1.15] text-[#151515] font-bold mb-4">
            Delicious Food for{' '}
            <span
              className="text-[#E8600A] block"
              style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: '1.05em' }}
            >
              Every Mood
            </span>
          </h1>
          <p className="text-[#555555] text-[15px] leading-relaxed mb-5">
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted
            with love and passion to bring joy to your table.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <button
              onClick={() => scrollTo('#menu')}
              className="flex items-center gap-2 bg-[#E8600A] text-white text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-[6px] hover:bg-[#cf5509] transition-colors"
            >
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button
              onClick={() => scrollTo('#reservation')}
              className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
            >
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-[#E8600A]" />
                </div>
                <span className="text-[#151515] text-[12px] font-semibold uppercase tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image below — no border, no radius, no shadow */}
        <div className="relative w-full">
          <img
            src={heroImg}
            alt="Delicious food spread with baked paneer, vegetables and naan"
            className="w-full h-[280px] sm:h-[380px] object-cover object-top"
            loading="eager"
          />
          <div className="absolute top-4 right-4 w-[70px] h-[70px] rounded-full bg-white shadow-lg flex flex-col items-center justify-center text-center border-2 border-[#E8600A]">
            <span className="text-[#E8600A] font-bold text-[17px] leading-none">30+</span>
            <span className="text-[#151515] text-[8px] font-bold uppercase leading-tight mt-0.5">
              Signature<br />Dishes
            </span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#EEEEEE]" />
    </section>
  )
}
