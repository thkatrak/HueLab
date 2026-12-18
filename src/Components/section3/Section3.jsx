import React from 'react'
import { ArrowRight } from 'lucide-react'
import heroArt from '../../assets/ProjectImgs/avatars/aristotle.jpg'
import abstractArt from '../../assets/ProjectImgs/avatars/avatar1.jpg'
import sculptureArt from '../../assets/ProjectImgs/avatars/avatar7.jpg'
import minimalArt from '../../assets/ProjectImgs/avatars/avatar2.jpg'
import fantasyArt from '../../assets/ProjectImgs/avatars/avatar8.jpg'

const Section3 = () => {
  const collections = [
    { name: 'Abstract', items: '12.4k items', image: abstractArt },
    { name: '3D Art', items: '8.7k items', image: sculptureArt },
    { name: 'Minimalism', items: '9.8k items', image: minimalArt },
    { name: 'Fantasy', items: '14.3k items', image: fantasyArt },
  ]

  return (
    <section className="flex w-full items-center overflow-hidden bg-white px-4 py-8 sm:px-7 sm:py-5 lg:h-[330px] lg:py-0">
      <div className="flex w-full flex-col items-start gap-7 lg:h-[300px] lg:flex-row lg:items-center lg:gap-10">
        <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[24px] bg-[#dfe9a6] sm:h-[300px] lg:h-[300px] lg:w-[350px]">
          <img
            src={heroArt}
            alt="Featured classical style artwork"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="flex w-full min-w-0 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full shrink-0 sm:w-[280px]">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.28em] text-[#77777e]">
            Trending collections
          </p>
          <h2 className="text-[40px] leading-[0.96] font-medium tracking-[-0.045em] text-[#202127] sm:text-[48px]">
            Explore
            <br />
            popular styles
          </h2>
          <p className="mt-5 text-[17px] leading-[1.45] text-[#77777e]">
            From timeless classics
            <br />
            to cutting-edge creations.
          </p>
          <button
            type="button"
            className="mt-6 flex h-13 items-center gap-3 rounded-full bg-white px-5 text-[14px] font-semibold text-[#202127] shadow-[0_4px_18px_rgba(40,40,40,0.04)]"
          >
            Browse collections
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#dfdfe2]">
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </button>
          </div>

        <div className="w-full shrink-0 space-y-2.5 sm:w-[240px]">
          {collections.map((collection) => (
            <article
              key={collection.name}
              className="flex h-[68px] items-center rounded-full border border-white bg-[#ededed] px-2"
            >
              <img
                src={collection.image}
                alt=""
                className="h-[56px] w-[56px] shrink-0 rounded-full object-cover"
              />
              <div className="ml-3 min-w-0 flex-1">
                <p className="text-[16px] font-semibold leading-none text-[#202127]">
                  {collection.name}
                </p>
                <p className="mt-1.5 text-[12px] leading-none text-[#77777e]">
                  {collection.items}
                </p>
              </div>
              <button
                type="button"
                aria-label={`View ${collection.name}`}
                className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#dbdbde] bg-[#f8f8f7] text-[#202127]"
              >
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}

export default Section3
