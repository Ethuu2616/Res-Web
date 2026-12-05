import { MapPin, Clock, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa'

export default function TopBar() {
  return (
    <div className="bg-[#151515] text-white text-xs py-2 border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 flex flex-wrap items-center justify-between gap-y-1">
        {/* Address */}
        <div className="flex items-center gap-1.5">
          <MapPin size={12} className="text-[#E8600A] shrink-0" />
          <span className="font-poppins text-[11px] text-white/80">
            123 Food Street, Flavor Town, FT 56789
          </span>
        </div>

        {/* Hours - hidden on mobile */}
        <div className="hidden sm:flex items-center gap-1.5">
          <Clock size={12} className="text-[#E8600A] shrink-0" />
          <span className="font-poppins text-[11px] text-white/80">
            Mon - Sun: 10:00 AM - 11:00 PM
          </span>
        </div>

        {/* Phone + Social */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Phone size={12} className="text-[#E8600A] shrink-0" />
            <span className="font-poppins text-[11px] text-white/80">+1 234 567 8900</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { Icon: FaFacebookF, label: 'Facebook' },
              { Icon: FaInstagram, label: 'Instagram' },
              { Icon: FaTwitter, label: 'Twitter' },
              { Icon: FaPinterestP, label: 'Pinterest' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="text-white/70 hover:text-[#E8600A] transition-colors"
              >
                <Icon size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
