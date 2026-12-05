import { useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa'
import { footerQuickLinks, footerMenuLinks, contactInfo } from '../data/siteData'
import Logo from './Logo'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) { setEmailError('Please enter your email'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError('Please enter a valid email'); return }
    setEmailError('')
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer className="bg-white border-t border-[#EEEEEE]" aria-label="Site footer">
      <div className="max-w-[1280px] mx-auto px-6 py-9">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Col 1 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <Logo size={42} />
              <div className="leading-none">
                <div className="text-[24px] text-[#151515] leading-none" style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}>Inquib</div>
                <div className="text-[9px] tracking-[3px] text-[#555] uppercase font-semibold mt-0.5">Restaurant</div>
              </div>
            </div>
            <p className="text-[#555555] text-[14px] leading-relaxed mb-4">
              Good food, good mood! Visit us and enjoy an unforgettable dining experience.
            </p>
            <div className="flex gap-2">
              {[{ Icon: FaFacebookF, label: 'Facebook' }, { Icon: FaInstagram, label: 'Instagram' },
                { Icon: FaTwitter, label: 'Twitter' }, { Icon: FaPinterestP, label: 'Pinterest' }].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 rounded-full border border-[#EEEEEE] flex items-center justify-center text-[#555] hover:bg-[#E8600A] hover:text-white hover:border-[#E8600A] transition-colors">
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-playfair text-[18px] font-bold text-[#151515] mb-3">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              {footerQuickLinks.map((link) => (
                <li key={link}><a href="#" className="text-[#555555] text-[14px] hover:text-[#E8600A] transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-playfair text-[18px] font-bold text-[#151515] mb-3">Our Menu</h4>
            <ul className="flex flex-col gap-2">
              {footerMenuLinks.map((item) => (
                <li key={item}><a href="#" className="text-[#555555] text-[14px] hover:text-[#E8600A] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-playfair text-[18px] font-bold text-[#151515] mb-3">Contact Info</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-[14px] text-[#555555]">
                <MapPin size={15} className="text-[#E8600A] mt-0.5 shrink-0" />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-2 text-[14px] text-[#555555]">
                <Phone size={15} className="text-[#E8600A] shrink-0" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-[#E8600A] transition-colors">{contactInfo.phone}</a>
              </li>
              <li className="flex items-center gap-2 text-[14px] text-[#555555]">
                <Mail size={15} className="text-[#E8600A] shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#E8600A] transition-colors">{contactInfo.email}</a>
              </li>
            </ul>
          </div>

          {/* Col 5 */}
          <div>
            <h4 className="font-playfair text-[18px] font-bold text-[#151515] mb-2">Newsletter</h4>
            <p className="text-[#555555] text-[14px] leading-relaxed mb-3">Subscribe to get the latest updates and offers.</p>
            {subscribed && (
              <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded-[6px] text-green-700 text-[14px]">✓ You're subscribed!</div>
            )}
            <form onSubmit={handleSubscribe} noValidate>
              <input type="email" placeholder="Enter your email" value={email}
                onChange={(e) => setEmail(e.target.value)} aria-label="Email for newsletter"
                className={`w-full px-3 py-2.5 text-[14px] border rounded-[6px] text-[#555] outline-none focus:border-[#E8600A] transition-colors mb-2 ${emailError ? 'border-red-400' : 'border-[#EEEEEE]'}`} />
              {emailError && <p className="text-red-500 text-[12px] mb-2">{emailError}</p>}
              <button type="submit"
                className="w-full bg-[#E8600A] text-white text-[14px] font-semibold uppercase tracking-widest py-2.5 rounded-[6px] hover:bg-[#cf5509] transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>

      <div className="border-t border-[#EEEEEE]">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[#555555] text-[14px]">© 2026 Inquib Restaurant. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-[#555555] text-[14px] hover:text-[#E8600A] transition-colors">Privacy Policy</a>
            <span className="text-[#CCCCCC] text-[14px]">|</span>
            <a href="#" className="text-[#555555] text-[14px] hover:text-[#E8600A] transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
