import { useState } from 'react'
import { Heart } from 'lucide-react'

const Card = ({ image, avatar, name, price, liked = false }) => {
  const [isLiked, setIsLiked] = useState(liked)

  return (
    <article className="w-[190px] shrink-0 snap-start sm:w-[210px]">
      <div className="relative h-[190px] overflow-hidden rounded-[18px] bg-[#ececea] sm:h-[210px]">
        <img src={image} alt={name} className="h-full w-full object-cover" />
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? `Unlike ${name}` : `Like ${name}`}
          onClick={() => setIsLiked((current) => !current)}
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-black/5 bg-white/90 text-[#202127]"
        >
          <Heart
            size={15}
            strokeWidth={1.8}
            fill={isLiked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>
      <div className="flex h-[46px] items-center px-1">
        <img
          src={avatar}
          alt=""
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />
        <div className="ml-2 min-w-0">
          <p className="truncate text-[11px] font-semibold leading-none text-[#202127]">{name}</p>
          <p className="mt-1 text-[10px] leading-none text-[#77777e]">{price}</p>
        </div>
      </div>
    </article>
  )
}

export default Card
