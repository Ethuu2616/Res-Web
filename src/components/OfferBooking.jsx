import { useState } from 'react'
import { CalendarDays, Clock, Users, ChevronRight } from 'lucide-react'
import { images } from '../data/images'

export default function OfferBooking() {
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({ date: '', time: '', people: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.date) e.date = 'Please select a date'
    else if (form.date < today) e.date = 'Date cannot be in the past'
    if (!form.time) e.time = 'Please select a time'
    if (!form.people || form.people < 1) e.people = 'Enter number of guests'
    return e
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSuccess(true)
      setForm({ date: '', time: '', people: '' })
      setTimeout(() => setSuccess(false), 4000)
    }
  }

  return (
    <section id="reservation" className="py-10 bg-white" aria-label="Offer and table booking">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-[2fr_1fr_1.5fr] gap-6 items-stretch">

        {/* Olive banner */}
        <div className="relative bg-[#2F4A12] rounded-[10px] overflow-hidden flex items-center min-h-[220px]">
          <div className="relative z-10 p-7 flex-1">
            <p className="text-[#E8600A] text-[14px] font-semibold uppercase tracking-widest mb-2">Special Offer</p>
            <h3 className="text-white font-playfair text-[40px] font-bold leading-tight mb-1">Get 20% Off</h3>
            <p className="text-white/80 text-[16px] mb-5">On Your First Order</p>
            <button className="inline-flex items-center gap-1 bg-white text-[#2F4A12] text-[14px] font-bold uppercase tracking-wide px-5 py-2.5 rounded-[6px] hover:bg-[#F7F3EA] transition-colors">
              Order Now <ChevronRight size={15} />
            </button>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <img src={images.offerPizza} alt="Special offer pizza"
              className="w-full h-full object-cover opacity-60" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2F4A12] via-[#2F4A12]/40 to-transparent" />
          </div>
        </div>

        {/* Drink photo */}
        <div className="rounded-[10px] overflow-hidden min-h-[220px]">
          <img src={images.berryDrink} alt="Refreshing pink berry mint drink"
            className="w-full h-full object-cover" loading="lazy" />
        </div>

        {/* Booking form */}
        <div className="bg-white rounded-[10px] border border-[#EEEEEE] shadow-sm p-6 flex flex-col justify-center">
          <h3 className="font-playfair text-[26px] font-bold text-[#151515] mb-4">Book Your Table</h3>

          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-[6px] text-green-700 text-[15px]">
              🎉 Table booked! We'll confirm your reservation shortly.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label htmlFor="res-date" className="sr-only">Select Date</label>
                <div className="relative">
                  <CalendarDays size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                  <input id="res-date" type="date" min={today} value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={`w-full pl-9 pr-3 py-2.5 text-[14px] border rounded-[6px] text-[#555] outline-none focus:border-[#E8600A] transition-colors ${errors.date ? 'border-red-400' : 'border-[#EEEEEE]'}`} />
                </div>
                {errors.date && <p className="text-red-500 text-[12px] mt-1">{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="res-time" className="sr-only">Select Time</label>
                <div className="relative">
                  <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                  <input id="res-time" type="time" value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className={`w-full pl-9 pr-3 py-2.5 text-[14px] border rounded-[6px] text-[#555] outline-none focus:border-[#E8600A] transition-colors ${errors.time ? 'border-red-400' : 'border-[#EEEEEE]'}`} />
                </div>
                {errors.time && <p className="text-red-500 text-[12px] mt-1">{errors.time}</p>}
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="res-people" className="sr-only">Number of People</label>
              <div className="relative">
                <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                <input id="res-people" type="number" min="1" max="50" value={form.people}
                  onChange={(e) => setForm({ ...form, people: e.target.value })}
                  placeholder="Number of People"
                  className={`w-full pl-9 pr-3 py-2.5 text-[14px] border rounded-[6px] text-[#555] outline-none focus:border-[#E8600A] transition-colors ${errors.people ? 'border-red-400' : 'border-[#EEEEEE]'}`} />
              </div>
              {errors.people && <p className="text-red-500 text-[12px] mt-1">{errors.people}</p>}
            </div>
            <button type="submit"
              className="w-full bg-[#E8600A] text-white text-[14px] font-semibold uppercase tracking-widest py-3 rounded-[6px] hover:bg-[#cf5509] transition-colors">
              Find a Table
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-6 mt-10 border-b border-[#EEEEEE]" />
    </section>
  )
}
