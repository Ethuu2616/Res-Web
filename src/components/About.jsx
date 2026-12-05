import { Star, ChefHat, Home, Users } from 'lucide-react'
import { images } from '../data/images'

const features = [
  { Icon: Star,    label: 'Quality Ingredients', desc: 'Only the freshest produce sourced locally' },
  { Icon: ChefHat, label: 'Skilled Chefs',        desc: 'Masters of culinary arts with decades of expertise' },
  { Icon: Home,    label: 'Cozy Ambience',         desc: 'Warm and inviting space for every occasion' },
]

export default function About() {
  return (
    <section id="about" className="py-10 bg-white" aria-label="About Inquib">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-3 gap-10 items-center">

        {/* Left – photo */}
        <div className="relative">
          <div className="relative rounded-[10px] overflow-hidden shadow-lg">
            <img src={images.restaurantInterior}
              alt="Warm restaurant interior with ambient lighting and cozy seating"
              className="w-full h-72 lg:h-80 object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy" />
          </div>
          <div className="absolute -bottom-5 right-4 bg-[#E8600A] text-white rounded-[10px] px-5 py-3 flex items-center gap-3 shadow-lg">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Users size={18} className="text-white" />
            </div>
            <div>
              <div className="text-[22px] font-bold leading-none">10+</div>
              <div className="text-[14px] font-medium leading-tight mt-0.5">Years of<br />Experience</div>
            </div>
          </div>
        </div>

        {/* Middle – text */}
        <div className="mt-8 lg:mt-0">
          <p className="text-[#E8600A] text-[14px] font-semibold uppercase tracking-widest mb-2">
            Welcome to Inquib
          </p>
          <h2 className="font-playfair text-[36px] sm:text-[42px] font-bold text-[#151515] leading-tight mb-4">
            Good Food, Good{' '}
            <span className="text-[#E8600A]"
              style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}>
              Life
            </span>
          </h2>
          <p className="text-[#555555] text-[16px] leading-relaxed mb-5">
            At Inquib, we believe that great food brings people together. Our menu is inspired
            by global flavors and crafted with the freshest ingredients to create memorable
            dining experiences.
          </p>
          <div className="flex items-center gap-2 mb-5">
            <span className="text-[#151515] text-[26px]"
              style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}>
              Inquib
            </span>
            <span className="text-[#E8600A] text-xl">♥</span>
          </div>
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 bg-[#2F4A12] text-white text-[14px] font-semibold uppercase tracking-wide px-6 py-3 rounded-[6px] hover:bg-[#1f3309] transition-colors">
            Learn More About Us <span className="text-base leading-none">›</span>
          </button>
        </div>

        {/* Right – feature cards */}
        <div className="flex flex-col gap-4">
          {features.map(({ Icon, label, desc }) => (
            <div key={label}
              className="flex items-center gap-4 bg-white rounded-[10px] border border-[#EEEEEE] p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                <Icon size={20} className="text-[#E8600A]" />
              </div>
              <div>
                <div className="text-[#151515] text-[16px] font-semibold">{label}</div>
                <div className="text-[#555555] text-[14px] mt-0.5">{desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
      <div className="max-w-[1280px] mx-auto px-6 mt-10 border-b border-[#EEEEEE]" />
    </section>
  )
}
