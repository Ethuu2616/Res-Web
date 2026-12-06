import { UtensilsCrossed, CalendarDays, Leaf, ChefHat, Heart } from "lucide-react"
import heroImg from "/hero-food-transparent.png"

const features = [
  { Icon: Leaf,    label: "Fresh Ingredients" },
  { Icon: ChefHat, label: "Expert Chefs" },
  { Icon: Heart,   label: "Made with Love" },
]

export default function Hero() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="home" className="relative bg-white overflow-hidden" aria-label="Hero section">

      {/* DESKTOP */}
      <div className="hidden lg:grid min-h-[520px]" style={{gridTemplateColumns:"45% 55%"}}>

        {/* Left — text flush to the left, vertically centered */}
        <div className="flex flex-col justify-center pl-8 xl:pl-16 pr-6 py-10">

          <p className="text-[#E8600A] text-[12px] font-semibold uppercase tracking-[3px] mb-3">
            Good Food | Good Mood
          </p>

          <h1 className="font-playfair text-[48px] xl:text-[54px] leading-[1.1] text-[#151515] font-bold mb-4">
            Delicious Food for{" "}
            <span
              className="text-[#E8600A] block"
              style={{ fontFamily: "Dancing Script, cursive", fontWeight: 700, fontSize: "1.08em" }}
            >
              Every Mood
            </span>
          </h1>

          <p className="text-[#555555] text-[15px] leading-[1.75] mb-6 max-w-[380px]">
            Experience a perfect blend of taste, quality, and ambience. Every dish is
            crafted with love and passion to bring joy to your table.
          </p>

          <div className="flex flex-wrap gap-3 mb-7">
            <button
              onClick={() => scrollTo("#menu")}
              className="flex items-center gap-2 bg-[#E8600A] text-white text-[12px] font-semibold uppercase tracking-wide px-5 py-3 rounded-[6px] hover:bg-[#cf5509] transition-colors"
            >
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button
              onClick={() => scrollTo("#reservation")}
              className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] text-[12px] font-semibold uppercase tracking-wide px-5 py-3 rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
            >
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#E8600A]" />
                </div>
                <span className="text-[#151515] text-[12px] font-semibold uppercase tracking-wide leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image fills full height, no border/shadow/radius */}
        <div className="relative overflow-hidden">
          <img
            src={heroImg}
            alt="Delicious food spread with grilled salmon, vegetables and naan"
            className="w-full h-full object-contain object-center"
            loading="eager"
          />
          {/* Badge */}
          <div className="absolute top-6 right-6 w-[80px] h-[80px] rounded-full bg-white shadow-xl flex flex-col items-center justify-center text-center border-2 border-[#E8600A]">
            <span className="text-[#E8600A] font-bold text-[20px] leading-none">30+</span>
            <span className="text-[#151515] text-[9px] font-bold uppercase leading-tight mt-1 tracking-wide">
              Signature<br />Dishes
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="lg:hidden flex flex-col">

        <div className="px-5 pt-8 pb-5">
          <p className="text-[#E8600A] text-[11px] font-semibold uppercase tracking-[3px] mb-3">
            Good Food | Good Mood
          </p>
          <h1 className="font-playfair text-[36px] leading-[1.15] text-[#151515] font-bold mb-4">
            Delicious Food for{" "}
            <span
              className="text-[#E8600A] block"
              style={{ fontFamily: "Dancing Script, cursive", fontWeight: 700, fontSize: "1.05em" }}
            >
              Every Mood
            </span>
          </h1>
          <p className="text-[#555555] text-[14px] leading-relaxed mb-5">
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted
            with love and passion to bring joy to your table.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <button
              onClick={() => scrollTo("#menu")}
              className="flex items-center gap-2 bg-[#E8600A] text-white text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-[6px]"
            >
              <UtensilsCrossed size={13} /> Explore Menu
            </button>
            <button
              onClick={() => scrollTo("#reservation")}
              className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-[6px]"
            >
              <CalendarDays size={13} /> Book a Table
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                  <Icon size={14} className="text-[#E8600A]" />
                </div>
                <span className="text-[#151515] text-[11px] font-semibold uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full">
          <img
            src={heroImg}
            alt="Delicious food spread"
            className="w-full h-[280px] sm:h-[360px] object-contain object-center"
            loading="eager"
          />
          <div className="absolute top-4 right-4 w-[66px] h-[66px] rounded-full bg-white shadow-lg flex flex-col items-center justify-center text-center border-2 border-[#E8600A]">
            <span className="text-[#E8600A] font-bold text-[16px] leading-none">30+</span>
            <span className="text-[#151515] text-[8px] font-bold uppercase leading-tight mt-0.5">Signature<br />Dishes</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#EEEEEE]" />
    </section>
  )
}
