import React from 'react'
import { ArrowRight } from 'lucide-react'

const Card = ({ image, name, items }) => {
  return (
    <article className="relative h-[330px] w-[250px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#e8e8e8] sm:h-[400px] sm:w-[300px]">
      <img src={image} alt={name} className="h-full w-full object-cover" />
      <div className="absolute right-3 bottom-3 left-3 flex h-[58px] items-center gap-3 rounded-[16px] border border-white/40 bg-white/45 px-3 backdrop-blur-md">
        <img
          src={image}
          alt=""
          className="h-9 w-9 shrink-0 rounded-full border border-white/70 object-cover"
        />
        <div className="min-w-0 flex-1 text-white drop-shadow-sm">
          <p className="truncate text-[13px] font-semibold leading-tight">{name}</p>
          <p className="mt-1 text-[11px] leading-none text-white/90">{items}</p>
        </div>
        <button
          type="button"
          aria-label={`View ${name}`}
          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-[#22232a]"
        >
          <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default Card