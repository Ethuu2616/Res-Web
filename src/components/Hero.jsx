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
      className="relative bg-white"
      style={{ minHeight: "560px", maxHeight: "660px", overflow: "hidden" }}
      aria-label="Hero section"
    >

      {/* ══════════════════════════════════════════
          DESKTOP  >=1024px
      ══════════════════════════════════════════ */}
      <div
        className="container-site hidden lg:grid"
        style={{
          gridTemplateColumns: "580px 1fr",
          gap: "0",
          alignItems: "center",
          minHeight: "560px",
          maxHeight: "660px",
          paddingTop: "64px",
          paddingBottom: "64px",
        }}
      >

        {/* ── Left column ── */}
        <div style={{ display: "flex", flexDirection: "column" }}>

          {/* Eyebrow */}
          <p style={{
            color: "#E8600A",
            fontSize: "12px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "3px",
            marginBottom: "16px",
          }}>
            Good Food | Good Mood
          </p>

          {/* Headline */}
          <h1 style={{ marginBottom: "20px", lineHeight: 1.1 }}>
            {/* Line 1 — never wraps */}
            <span style={{
              display: "block",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "56px",
              color: "#151515",
              whiteSpace: "nowrap",
              lineHeight: 1.1,
            }}>
              Delicious Food for
            </span>
            {/* Line 2 — orange script */}
            <span style={{
              display: "block",
              fontFamily: "'Dancing Script', cursive",
              fontWeight: 700,
              fontSize: "78px",
              color: "#E8600A",
              lineHeight: 1.05,
              marginTop: "2px",
            }}>
              Every Mood
            </span>
          </h1>

          {/* Paragraph */}
          <p style={{
            color: "#555555",
            fontSize: "15px",
            lineHeight: 1.75,
            maxWidth: "500px",
            marginBottom: "28px",
          }}>
            Experience a perfect blend of taste, quality, and ambience. Every dish is
            crafted with love and passion to bring joy to your table.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", marginBottom: "32px" }}>
            <button
              onClick={() => scrollTo("#menu")}
              style={{ fontSize: "12px", padding: "12px 20px", borderRadius: "6px", background: "#E8600A", color: "#fff", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
              onMouseEnter={e => e.currentTarget.style.background="#cf5509"}
              onMouseLeave={e => e.currentTarget.style.background="#E8600A"}
            >
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button
              onClick={() => scrollTo("#reservation")}
              style={{ fontSize: "12px", padding: "12px 20px", borderRadius: "6px", background: "transparent", color: "#E8600A", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "2px solid #E8600A", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
              onMouseEnter={e => { e.currentTarget.style.background="#E8600A"; e.currentTarget.style.color="#fff" }}
              onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#E8600A" }}
            >
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>

          {/* Features */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: "28px" }}>
            {features.map(({ Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#F7F3EA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={17} color="#E8600A" />
                </div>
                <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1.3, whiteSpace: "pre-line", color: "#151515" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column — image ── */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "flex-start", overflow: "visible", height: "100%", marginLeft: "-10px" }}>
          <img
            src={heroImg}
            alt="Delicious food spread with grilled salmon, vegetables and naan"
            style={{
              height: "520px",
              width: "auto",
              maxWidth: "none",
              objectFit: "contain",
              display: "block",
            }}
            loading="eager"
          />

          {/* Badge */}
          <div style={{
            position: "absolute",
            top: "1%",
            right: "8%",
            width: "104px",
            height: "104px",
            borderRadius: "50%",
            background: "#fff",
            border: "1.5px solid #E8600A",
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            zIndex: 10,
          }}>
            <span style={{ color: "#E8600A", fontWeight: 700, fontSize: "24px", lineHeight: 1 }}>30+</span>
            <span style={{ color: "#151515", fontWeight: 700, fontSize: "9px", lineHeight: 1.3, marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Signature<br />Dishes
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          TABLET  640–1023px
      ══════════════════════════════════════════ */}
      <div className="hidden sm:flex lg:hidden flex-col" style={{ paddingTop: "40px", paddingBottom: "32px" }}>
        <div className="container-site" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ color: "#E8600A", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "3px" }}>
            Good Food | Good Mood
          </p>
          <h1 style={{ lineHeight: 1.1, margin: 0 }}>
            <span style={{ display: "block", fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "44px", color: "#151515", lineHeight: 1.1 }}>
              Delicious Food for
            </span>
            <span style={{ display: "block", fontFamily: "'Dancing Script',cursive", fontWeight: 700, fontSize: "58px", color: "#E8600A", lineHeight: 1.05 }}>
              Every Mood
            </span>
          </h1>
          <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.7, maxWidth: "520px", margin: 0 }}>
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted with love and passion to bring joy to your table.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button onClick={() => scrollTo("#menu")} style={{ fontSize: "12px", padding: "11px 20px", borderRadius: "6px", background: "#E8600A", color: "#fff", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button onClick={() => scrollTo("#reservation")} style={{ fontSize: "12px", padding: "11px 20px", borderRadius: "6px", background: "transparent", color: "#E8600A", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "2px solid #E8600A", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {features.map(({ Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#F7F3EA", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={16} color="#E8600A" />
                </div>
                <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1.3, whiteSpace: "pre-line", color: "#151515" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative w-full" style={{ marginTop: "24px" }}>
          <img src={heroImg} alt="Delicious food spread" style={{ width: "100%", height: "300px", objectFit: "contain", objectPosition: "center" }} loading="eager" />
          <div style={{ position: "absolute", top: "12px", right: "16px", width: "84px", height: "84px", borderRadius: "50%", background: "#fff", border: "1.5px solid #E8600A", boxShadow: "0 4px 14px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <span style={{ color: "#E8600A", fontWeight: 700, fontSize: "19px", lineHeight: 1 }}>30+</span>
            <span style={{ color: "#151515", fontWeight: 700, fontSize: "8px", lineHeight: 1.3, marginTop: "3px", textTransform: "uppercase" }}>Signature<br />Dishes</span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE  <640px
      ══════════════════════════════════════════ */}
      <div className="flex flex-col sm:hidden" style={{ paddingTop: "32px" }}>
        <div className="container-site" style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "24px" }}>
          <p style={{ color: "#E8600A", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "3px", margin: 0 }}>
            Good Food | Good Mood
          </p>
          <h1 style={{ lineHeight: 1.15, margin: 0 }}>
            <span style={{ display: "block", fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "36px", color: "#151515", lineHeight: 1.15 }}>
              Delicious Food for
            </span>
            <span style={{ display: "block", fontFamily: "'Dancing Script',cursive", fontWeight: 700, fontSize: "48px", color: "#E8600A", lineHeight: 1.05 }}>
              Every Mood
            </span>
          </h1>
          <p style={{ color: "#555", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>
            Experience a perfect blend of taste, quality, and ambience. Every dish is crafted with love and passion to bring joy to your table.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <button onClick={() => scrollTo("#menu")} style={{ width: "100%", fontSize: "12px", padding: "12px", borderRadius: "6px", background: "#E8600A", color: "#fff", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <UtensilsCrossed size={14} /> Explore Menu
            </button>
            <button onClick={() => scrollTo("#reservation")} style={{ width: "100%", fontSize: "12px", padding: "12px", borderRadius: "6px", background: "transparent", color: "#E8600A", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border: "2px solid #E8600A", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <CalendarDays size={14} /> Book a Table
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {features.map(({ Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#F7F3EA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={15} color="#E8600A" />
                </div>
                <span style={{ fontSize: "10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", lineHeight: 1.3, whiteSpace: "pre-line", color: "#151515" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative w-full">
          <img src={heroImg} alt="Delicious food spread" style={{ width: "100%", height: "250px", objectFit: "contain", objectPosition: "center" }} loading="eager" />
          <div style={{ position: "absolute", top: "10px", right: "12px", width: "84px", height: "84px", borderRadius: "50%", background: "#fff", border: "1.5px solid #E8600A", boxShadow: "0 4px 14px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <span style={{ color: "#E8600A", fontWeight: 700, fontSize: "18px", lineHeight: 1 }}>30+</span>
            <span style={{ color: "#151515", fontWeight: 700, fontSize: "8px", lineHeight: 1.3, marginTop: "3px", textTransform: "uppercase" }}>Signature<br />Dishes</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#EEEEEE]" />
    </section>
  )
}

