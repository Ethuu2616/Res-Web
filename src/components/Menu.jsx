import { useState } from 'react'
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { menuItems } from '../data/siteData'

const CARDS_PER_PAGE = 4

export default function Menu({ onAddToCart }) {
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(menuItems.length / CARDS_PER_PAGE)
  const visible = menuItems.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE)

  return (
    <section id="menu" className="py-10 bg-white" aria-label="Popular dishes menu">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-3">
          <p className="text-[#E8600A] text-[14px] font-semibold uppercase tracking-widest mb-2">
            Chef's Special
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="block w-8 h-px bg-[#CCCCCC]" />
            <span className="text-[#CCCCCC]">✦</span>
            <h2 className="font-playfair text-[36px] sm:text-[42px] font-bold text-[#151515]">
              Our Popular Dishes
            </h2>
            <span className="text-[#CCCCCC]">✦</span>
            <span className="block w-8 h-px bg-[#CCCCCC]" />
          </div>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between mb-5">
          <button className="text-[#E8600A] text-[14px] font-semibold uppercase tracking-wide hover:underline">
            View Full Menu ›
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[#555555] text-[14px] mr-1">{page + 1} / {totalPages}</span>
            <button onClick={() => setPage((p) => Math.max(p - 1, 0))}
              disabled={page === 0} aria-label="Previous dishes"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                page === 0 ? 'border-[#EEEEEE] text-[#CCCCCC] cursor-not-allowed'
                           : 'border-[#E8600A] text-[#E8600A] hover:bg-[#E8600A] hover:text-white'}`}>
              <ChevronLeft size={17} />
            </button>
            <button onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
              disabled={page === totalPages - 1} aria-label="Next dishes"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                page === totalPages - 1 ? 'border-[#EEEEEE] text-[#CCCCCC] cursor-not-allowed'
                                        : 'border-[#E8600A] text-[#E8600A] hover:bg-[#E8600A] hover:text-white'}`}>
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((item) => (
            <article key={item.id}
              className="bg-white rounded-[10px] border border-[#EEEEEE] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="overflow-hidden h-48">
                <img src={item.image} alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy" />
              </div>
              <div className="p-4">
                <h3 className="font-playfair text-[19px] font-bold text-[#151515] mb-1">{item.name}</h3>
                <p className="text-[#555555] text-[14px] leading-relaxed mb-3 line-clamp-2">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#E8600A] font-bold text-[19px]">{item.price}</span>
                  <button onClick={() => onAddToCart(item)}
                    aria-label={`Add ${item.name} to cart`}
                    className="w-9 h-9 rounded-full bg-[#2F4A12] text-white flex items-center justify-center hover:bg-[#1f3309] active:scale-95 transition-all">
                    <Plus size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i)} aria-label={`Page ${i + 1}`}
              className={`rounded-full transition-all ${i === page ? 'w-6 h-2.5 bg-[#E8600A]' : 'w-2.5 h-2.5 bg-[#DDDDDD] hover:bg-[#E8600A]/50'}`} />
          ))}
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-6 mt-8 border-b border-[#EEEEEE]" />
    </section>
  )
}
