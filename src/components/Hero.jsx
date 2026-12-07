import { UtensilsCrossed, CalendarDays, Leaf, ChefHat, Heart } from "lucide-react"
import heroImg from "/hero-food-transparent.png"

const features = [
  { Icon: Leaf,    label: "Fresh\nIngredients" },
  { Icon: ChefHat, label: "Expert\nChefs" },
  { Icon: Heart,   label: "Made with\nLove" },
]

export default function Hero() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden"
      style={{ minHeight: "560px", maxHeight: "680px" }}
      aria-label="Hero section"
    >
      {/* ════ DESKTOP (1024px+) ════ */}
      <div
        className="container-site hidden lg:grid h-full"
        style={{
          gridTemplateColumns: "45% 55%",
          gap: "32px",
          alignItems: "center",
          paddingTop: "48px",
          paddingBottom: "48px",
          minHeight: "560px",
          maxHeight: "680px",
        }}
      >
        {/* Left column */}
        <div className="flex flex-col">

          {/* Eyebrow */}
          <p className="text-[#E8600A] text-[12px] font-semibold uppercase tracking-[3px]"
            style={{marginBottom:"16px"}}>
            Good Food | Good Mood
          </p>

          {/* Headline — exactly 2 lines */}
          <h1
            className="font-playfair font-bold text-[#151515]"
            style={{ fontSize:"56px", lineHeight:1.1, marginBottom:"20px" }}
          >
            Delicious Food<br />
            for{" "}
            <span style={{ fontFamily:"'Dancing Script',cursive", fontWeight:700, color:"#E8600A", fontSize:"1.0em" }}>
              Every Mood
            </span>
          </h1>

          {/* Paragraph */}
          <p
            className="text-[#555555]"
            style={{ fontSize:"15px", lineHeight:1.75, maxWidth:"420px", marginBottom:"28px" }}
          >
            Experience a perfect blend of taste, quality, and ambience. Every dish is
            crafted with love and passion to bring joy to your table.
          </p>

          {/* Buttons */}
          <div className="flex items-center flex-wrap" style={{gap:"16px", marginBottom:"32px"}}>
            <button
              onClick={() => scrollTo("#menu")}
              className="flex items-center gap-2 bg-[#E8600A] text-white font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#cf5509] transition-colors"
              style={{fontSize:"12px", padding:"12px 20px"}}
            >
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button
              onClick={() => scrollTo("#reservation")}
              className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
              style={{fontSize:"12px", padding:"12px 20px"}}
            >
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>

          {/* Features row */}
          <div className="flex items-start" style={{gap:"28px"}}>
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div
                  className="rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0"
                  style={{width:"44px", height:"44px"}}
                >
                  <Icon size={17} className="text-[#E8600A]" />
                </div>
                <span
                  className="text-[#151515] font-semibold uppercase"
                  style={{fontSize:"11px", lineHeight:1.3, whiteSpace:"pre-line", letterSpacing:"0.05em"}}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — image reaches right edge of viewport */}
        <div
          className="relative flex items-center justify-end"
          style={{
            marginRight: "calc(-32px)",
            height: "100%",
            minHeight: "464px",
          }}
        >
          <img
            src={heroImg}
            alt="Delicious food spread with grilled salmon, vegetables and naan"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "560px",
              objectFit: "contain",
              objectPosition: "right center",
              display: "block",
            }}
            loading="eager"
          />

          {/* Badge — 110px, top 8%, right 6% of wrapper */}
          <div
            className="absolute bg-white flex flex-col items-center justify-center text-center rounded-full border border-[#E8600A]"
            style={{
              width: "110px",
              height: "110px",
              top: "8%",
              right: "6%",
              boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
              zIndex: 10,
            }}
          >
            <span className="text-[#E8600A] font-bold" style={{fontSize:"24px",lineHeight:1}}>30+</span>
            <span className="text-[#151515] font-bold uppercase" style={{fontSize:"9px",lineHeight:1.3,marginTop:"4px",letterSpacing:"0.05em"}}>
              Signature<br />Dishes
            </span>
          </div>
        </div>
      </div>

      {/* ════ TABLET (640–1023px) ════ */}
      <div className="hidden sm:flex lg:hidden flex-col" style={{paddingTop:"40px", paddingBottom:"32px"}}>
        <div className="container-site flex flex-col" style={{gap:"24px"}}>

          <p className="text-[#E8600A] text-[12px] font-semibold uppercase tracking-[3px]">
            Good Food | Good Mood
          </p>
          <h1 className="font-playfair font-bold text-[#151515]"
            style={{fontSize:"44px", lineHeight:1.1}}>
            Delicious Food<br />
            for{" "}
            <span style={{fontFamily:"'Dancing Script',cursive", fontWeight:700, color:"#E8600A"}}>
              Every Mood
            </span>
          </h1>
          <p className="text-[#555555]" style={{fontSize:"15px", lineHeight:1.7, maxWidth:"520px"}}>
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted
            with love and passion to bring joy to your table.
          </p>
          <div className="flex flex-wrap" style={{gap:"12px"}}>
            <button onClick={() => scrollTo("#menu")}
              className="flex items-center gap-2 bg-[#E8600A] text-white font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#cf5509] transition-colors"
              style={{fontSize:"12px", padding:"11px 20px"}}>
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button onClick={() => scrollTo("#reservation")}
              className="flex items-center gap-2 border-2 border-[#E8600A] text-[#E8600A] font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
              style={{fontSize:"12px", padding:"11px 20px"}}>
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>
          <div className="flex flex-wrap" style={{gap:"20px"}}>
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="rounded-full bg-[#F7F3EA] flex items-center justify-center"
                  style={{width:"40px",height:"40px"}}>
                  <Icon size={16} className="text-[#E8600A]" />
                </div>
                <span className="text-[#151515] font-semibold uppercase"
                  style={{fontSize:"11px",lineHeight:1.3,whiteSpace:"pre-line",letterSpacing:"0.05em"}}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Full-width image */}
        <div className="relative w-full" style={{marginTop:"24px"}}>
          <img src={heroImg} alt="Delicious food spread"
            style={{width:"100%",height:"320px",objectFit:"contain",objectPosition:"center"}}
            loading="eager" />
          <div className="absolute rounded-full bg-white border border-[#E8600A] flex flex-col items-center justify-center text-center"
            style={{width:"84px",height:"84px",top:"12px",right:"16px",boxShadow:"0 4px 16px rgba(0,0,0,0.1)"}}>
            <span className="text-[#E8600A] font-bold" style={{fontSize:"19px",lineHeight:1}}>30+</span>
            <span className="text-[#151515] font-bold uppercase" style={{fontSize:"8px",lineHeight:1.3,marginTop:"3px",letterSpacing:"0.05em"}}>Signature<br />Dishes</span>
          </div>
        </div>
      </div>

      {/* ════ MOBILE (< 640px) ════ */}
      <div className="flex flex-col sm:hidden" style={{paddingTop:"32px"}}>
        <div className="container-site flex flex-col" style={{gap:"16px", paddingBottom:"24px"}}>

          <p className="text-[#E8600A] text-[11px] font-semibold uppercase tracking-[3px]">
            Good Food | Good Mood
          </p>
          <h1 className="font-playfair font-bold text-[#151515]"
            style={{fontSize:"38px", lineHeight:1.15}}>
            Delicious Food<br />
            for{" "}
            <span style={{fontFamily:"'Dancing Script',cursive", fontWeight:700, color:"#E8600A"}}>
              Every Mood
            </span>
          </h1>
          <p className="text-[#555555]" style={{fontSize:"14px", lineHeight:1.7}}>
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted
            with love and passion to bring joy to your table.
          </p>
          <div className="flex flex-col w-full" style={{gap:"10px"}}>
            <button onClick={() => scrollTo("#menu")}
              className="w-full flex items-center justify-center gap-2 bg-[#E8600A] text-white font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#cf5509] transition-colors"
              style={{fontSize:"12px", padding:"12px"}}>
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button onClick={() => scrollTo("#reservation")}
              className="w-full flex items-center justify-center gap-2 border-2 border-[#E8600A] text-[#E8600A] font-semibold uppercase tracking-wide rounded-[6px] hover:bg-[#E8600A] hover:text-white transition-colors"
              style={{fontSize:"12px", padding:"12px"}}>
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>
          <div className="grid grid-cols-2" style={{gap:"12px"}}>
            {features.map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0"
                  style={{width:"38px",height:"38px"}}>
                  <Icon size={15} className="text-[#E8600A]" />
                </div>
                <span className="text-[#151515] font-semibold uppercase"
                  style={{fontSize:"10px",lineHeight:1.3,whiteSpace:"pre-line",letterSpacing:"0.04em"}}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full">
          <img src={heroImg} alt="Delicious food spread"
            style={{width:"100%",height:"260px",objectFit:"contain",objectPosition:"center"}}
            loading="eager" />
          <div className="absolute rounded-full bg-white border border-[#E8600A] flex flex-col items-center justify-center text-center"
            style={{width:"84px",height:"84px",top:"10px",right:"12px",boxShadow:"0 4px 14px rgba(0,0,0,0.1)"}}>
            <span className="text-[#E8600A] font-bold" style={{fontSize:"18px",lineHeight:1}}>30+</span>
            <span className="text-[#151515] font-bold uppercase" style={{fontSize:"8px",lineHeight:1.3,marginTop:"3px",letterSpacing:"0.04em"}}>Signature<br />Dishes</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#EEEEEE]" />
    </section>
  )
}
