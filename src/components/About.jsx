import { Star, ChefHat, Home, Users } from "lucide-react"
import { images } from "../data/images"

const features = [
  { Icon: Star,    label: "Quality Ingredients", desc: "Only the freshest produce sourced locally" },
  { Icon: ChefHat, label: "Skilled Chefs",        desc: "Masters of culinary arts with decades of expertise" },
  { Icon: Home,    label: "Cozy Ambience",         desc: "Warm and inviting space for every occasion" },
]

export default function About() {
  return (
    <section
      id="about"
      className="bg-white"
      style={{ paddingTop: "64px", paddingBottom: "64px" }}
      aria-label="About Inquib"
    >
      <div className="container-site about-grid">

        {/* ── Left: restaurant photo ── */}
        <div style={{ position: "relative" }}>
          <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}>
            <img
              src={images.restaurantInterior}
              alt="Warm restaurant interior with ambient lighting and cozy seating"
              loading="lazy"
              style={{ width: "100%", height: "320px", objectFit: "cover", display: "block", transition: "transform 0.5s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            />
          </div>
          <div style={{ position: "absolute", bottom: "-20px", right: "16px", background: "#E8600A", color: "#fff", borderRadius: "10px", padding: "12px 20px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "22px", fontWeight: 700, lineHeight: 1 }}>10+</div>
              <div style={{ fontSize: "13px", fontWeight: 500, lineHeight: 1.3, marginTop: "2px" }}>Years of<br />Experience</div>
            </div>
          </div>
        </div>

        {/* ── Middle: text ── */}
        <div style={{ paddingTop: "8px" }}>
          <p style={{ color: "#E8600A", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "3px", marginBottom: "10px", margin: "0 0 10px" }}>
            Welcome to Inquib
          </p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "38px", fontWeight: 700, color: "#151515", lineHeight: 1.15, margin: "0 0 16px" }}>
            Good Food, Good{" "}
            <span style={{ fontFamily: "'Dancing Script',cursive", fontWeight: 700, color: "#E8600A" }}>Life</span>
          </h2>
          <p style={{ color: "#555555", fontSize: "15px", lineHeight: 1.75, margin: "0 0 20px" }}>
            At Inquib, we believe that great food brings people together. Our menu is inspired
            by global flavors and crafted with the freshest ingredients to create memorable
            dining experiences.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
            <span style={{ fontFamily: "'Dancing Script',cursive", fontWeight: 700, fontSize: "26px", color: "#151515" }}>Inquib</span>
            <span style={{ color: "#E8600A", fontSize: "20px" }}>♥</span>
          </div>
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#2F4A12", color: "#fff", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", padding: "12px 24px", borderRadius: "6px", border: "none", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = "#1f3309"}
            onMouseLeave={e => e.currentTarget.style.background = "#2F4A12"}
          >
            Learn More About Us <span style={{ fontSize: "16px", lineHeight: 1 }}>›</span>
          </button>
        </div>

        {/* ── Right: feature cards ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {features.map(({ Icon, label, desc }) => (
            <div key={label}
              style={{ display: "flex", alignItems: "center", gap: "16px", background: "#fff", borderRadius: "10px", border: "1px solid #EEEEEE", padding: "16px", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", transition: "box-shadow 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)"}
            >
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F7F3EA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color="#E8600A" />
              </div>
              <div>
                <div style={{ color: "#151515", fontSize: "15px", fontWeight: 600 }}>{label}</div>
                <div style={{ color: "#555555", fontSize: "13px", marginTop: "2px" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider — same container */}
      <div className="container-site" style={{ marginTop: "64px" }}>
        <div style={{ height: "1px", background: "#EEEEEE" }} />
      </div>
    </section>
  )
}
