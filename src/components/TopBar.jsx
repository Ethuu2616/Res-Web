import { MapPin, Clock, Phone } from "lucide-react"
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa"

export default function TopBar() {
  return (
    <div className="bg-[#151515] text-white" style={{height:"40px"}}>
      <div className="container-site h-full flex items-center justify-between gap-4">

        {/* Address */}
        <div className="flex items-center gap-1.5 shrink-0">
          <MapPin size={11} className="text-[#E8600A]" />
          <span className="text-[11px] text-white/80 hidden sm:inline">123 Food Street, Flavor Town, FT 56789</span>
          <span className="text-[11px] text-white/80 sm:hidden">Flavor Town, FT</span>
        </div>

        {/* Hours — center */}
        <div className="hidden md:flex items-center gap-1.5">
          <Clock size={11} className="text-[#E8600A]" />
          <span className="text-[11px] text-white/80">Mon - Sun: 10:00 AM - 11:00 PM</span>
        </div>

        {/* Phone + Social */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <Phone size={11} className="text-[#E8600A]" />
            <span className="text-[11px] text-white/80 hidden sm:inline">+1 234 567 8900</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { Icon: FaFacebookF, label: "Facebook" },
              { Icon: FaInstagram, label: "Instagram" },
              { Icon: FaTwitter,   label: "Twitter" },
              { Icon: FaPinterestP,label: "Pinterest" },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label}
                className="text-white/70 hover:text-[#E8600A] transition-colors">
                <Icon size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
