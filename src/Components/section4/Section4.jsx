import React from 'react'
import { ArrowRight } from 'lucide-react'
import communityBackground from '../../assets/ProjectImgs/avatars/community-bg.jpg'

const Section4 = () => {
  return (
    <section id="about" className="flex h-[300px] w-full items-center bg-white px-4 py-6 scroll-mt-20 sm:h-[280px] sm:px-7">
      <div className="relative h-[260px] w-full overflow-hidden rounded-[24px] sm:h-[220px]">
        <img
          src={communityBackground}
          alt="Digital artwork community"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050a24]/95 via-[#080d2d]/65 to-transparent" />

        <div className="absolute left-5 top-1/2 max-w-[280px] -translate-y-1/2 text-white sm:left-10 sm:max-w-none">
          <h2 className="m-0 text-[30px] leading-[1.05] font-medium tracking-[-0.045em] sm:text-[40px]">
            Be part
            <br />
            of the art community
          </h2>
          <p className="mt-3 text-[12px] leading-none text-white/85">
            Join creators and collectors from around the world.
          </p>
          <button
            type="button"
            className="mt-5 flex h-11 items-center gap-3 rounded-full bg-white pl-5 pr-1.5 text-[13px] font-semibold text-[#202127]"
          >
            Join now
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#dfdfe2]">
              <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Section4
