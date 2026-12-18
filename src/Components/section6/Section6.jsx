import React from 'react'
import { ArrowRight, AtSign, Camera, Flower2, Link } from 'lucide-react'

const Section6 = () => {
  return (
    <footer className="min-h-[190px] w-full overflow-hidden bg-[#17181f] px-4 py-5 text-white sm:min-h-[110px] sm:px-7 sm:py-0">
      <div className="flex min-h-[82px] flex-col gap-4 sm:h-[82px] sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <div aria-label="HueLab home" className="flex items-center gap-2 text-[20px] font-bold tracking-tight">
          <Flower2 className="fill-white text-white" size={25} strokeWidth={1.8} aria-hidden="true" />
          <span>HueLab</span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-white/70 sm:gap-5">
          <span>Follow us</span>
          <a href="#" aria-label="LinkedIn" className="hover:text-white">
            <Link size={14} aria-hidden="true" />
          </a>
          <a href="#" aria-label="Community" className="hover:text-white">
            <AtSign size={15} aria-hidden="true" />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-white">
            <Camera size={15} aria-hidden="true" />
          </a>
        </div>

        <form
          className="flex items-center gap-2 sm:gap-3"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="section6-email" className="text-[11px] text-white/70">
            Stay updated
          </label>
          <input
            id="section6-email"
            type="email"
            placeholder="Your email"
            className="h-10 w-[130px] rounded-full border-0 bg-[#292a31] px-4 text-[11px] text-white outline-none placeholder:text-white/55 sm:w-[150px]"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#202127]"
          >
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="flex h-[28px] items-center justify-center">
        <a
          href="https://github.com/thkatrak"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/15 bg-white px-3 py-1 text-[9px] font-medium text-black no-underline"
        >
          Developer : thkatrak
        </a>
      </div>
    </footer>
  )
}

export default Section6
