import React from 'react'
import { ArrowRight } from 'lucide-react'
import Card from './Card'
import s1 from '../../assets/ProjectImgs/trending/trending-1.jpg'
import s2 from '../../assets/ProjectImgs/trending/trending-2.jpg'
import s3 from '../../assets/ProjectImgs/trending/trending-3.jpg'
import s4 from '../../assets/ProjectImgs/trending/trending-4.jpg'
import s5 from '../../assets/ProjectImgs/trending/trending-5.jpg'
import s6 from '../../assets/ProjectImgs/trending/trending-6.jpg'
import s7 from '../../assets/ProjectImgs/trending/trending-7.jpg'
import s8 from '../../assets/ProjectImgs/trending/trending-8.jpg'
import av1 from '../../assets/ProjectImgs/avatars/avatar1.jpg'
import av2 from '../../assets/ProjectImgs/avatars/avatar2.jpg'
import av3 from '../../assets/ProjectImgs/avatars/avatar3.jpg'
import av4 from '../../assets/ProjectImgs/avatars/avatar4.jpg'

const Section5 = () => {
  const cards = [
    { image: s1, avatar: av1, name: 'Chloe Bloom', price: '3.5 ETH', liked: true },
    { image: s2, avatar: av2, name: 'Modern Muse', price: '3.2 ETH' },
    { image: s3, avatar: av3, name: 'Liquid Form', price: '1.8 ETH' },
    { image: s4, avatar: av4, name: 'Nature’s Ode', price: '2.1 ETH' },
    { image: s5, avatar: av1, name: 'Blue Memory', price: '2.8 ETH' },
    { image: s6, avatar: av2, name: 'Silent Era', price: '1.9 ETH' },
    { image: s7, avatar: av3, name: 'Golden Muse', price: '4.1 ETH' },
    { image: s8, avatar: av4, name: 'Chrome Light', price: '2.4 ETH' },
  ]
  const loopCards = [...cards, ...cards]

  return (
    <section id="collections" className="min-h-[330px] w-full bg-white px-4 py-6 scroll-mt-20 sm:px-7">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#77777e]">
            Trending items
          </p>
          <h2 className="text-[30px] leading-none font-medium tracking-[-0.04em] text-[#202127] sm:text-[38px]">
            Hot right now
          </h2>
        </div>
        <button type="button" className="mb-1 flex items-center gap-2 text-[11px] font-semibold text-[#202127]">
          See all items
          <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-hidden">
        <div className="section5-marquee flex w-max gap-4">
          {loopCards.map((card, index) => (
            <Card key={`${card.name}-${index}`} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Section5
