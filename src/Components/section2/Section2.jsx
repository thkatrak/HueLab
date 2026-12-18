import React from 'react'
import Card from './Card'
import av1 from '../../assets/ProjectImgs/avatars/avatar1.jpg'
import av2 from '../../assets/ProjectImgs/avatars/avatar2.jpg'
import av3 from '../../assets/ProjectImgs/avatars/avatar3.jpg'
import av4 from '../../assets/ProjectImgs/avatars/avatar4.jpg'
import av5 from '../../assets/ProjectImgs/avatars/avatar5.jpg'
import av6 from '../../assets/ProjectImgs/avatars/avatar6.jpg'
import { ArrowRight } from 'lucide-react'

const Section2 = () => {
  const cards = [
    { image: av1, name: 'Aris Nova', items: '3k items' },
    { image: av2, name: 'Mira Stone', items: '5k items' },
    { image: av3, name: 'Liam Cole', items: '2k items' },
    { image: av4, name: 'Nora Vale', items: '4k items' },
    { image: av5, name: 'Theo Lane', items: '6k items' },
    { image: av6, name: 'Ella Rose', items: '7k items' },
  ]
  const loopCards = [...cards, ...cards]

  return (
    <section id="artists" className="flex min-h-[560px] w-full items-center overflow-hidden bg-white px-4 py-8 scroll-mt-20 sm:min-h-[360px] sm:px-7 sm:py-5">
      <div className="flex w-full flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
        <div className="w-full shrink-0 sm:w-[230px]">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#77777e]">
            Featured artists
          </p>
          <h2 className="text-[34px] leading-[0.95] font-medium tracking-[-0.045em] text-[#202127] sm:text-[36px]">
            Creators
            <br />
            shaping the
            <br />
            future of art
          </h2>
          <button
            type="button"
            className="mt-8 flex items-center gap-2 text-[12px] font-medium text-[#202127]"
          >
            See all artists
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="section2-marquee flex w-max gap-4">
            {loopCards.map((card, index) => (
              <Card key={`${card.name}-${index}`} image={card.image} name={card.name} items={card.items} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section2
