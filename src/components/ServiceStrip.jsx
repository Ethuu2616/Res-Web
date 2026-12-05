import { Truck, CreditCard, Tag, Headphones } from 'lucide-react'
import { services } from '../data/siteData'

const iconMap = { truck: Truck, 'credit-card': CreditCard, tag: Tag, headphones: Headphones }

export default function ServiceStrip() {
  return (
    <section className="py-7 bg-white" aria-label="Services">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EEEEEE] border border-[#EEEEEE] rounded-[10px] overflow-hidden">
          {services.map(({ icon, title, desc }, i) => {
            const Icon = iconMap[icon]
            return (
              <div key={title}
                className={`flex items-center gap-4 px-6 py-5 ${i % 2 === 0 && i !== 0 ? 'sm:border-l sm:border-[#EEEEEE]' : ''}`}>
                <div className="w-12 h-12 rounded-full bg-[#F7F3EA] flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-[#E8600A]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[#151515] text-[16px] font-semibold">{title}</div>
                  <div className="text-[#555555] text-[14px] mt-0.5">{desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-6 mt-7 border-b border-[#EEEEEE]" />
    </section>
  )
}
