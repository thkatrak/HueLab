import { ArrowRight, Flower2, Search } from 'lucide-react';
import { useState } from 'react';
import section1Background from '../../assets/ProjectImgs/avatars/hero-bg.jpg';
import avatar1 from '../../assets/ProjectImgs/avatars/avatar1.jpg';
import avatar2 from '../../assets/ProjectImgs/avatars/avatar2.jpg';
import avatar3 from '../../assets/ProjectImgs/avatars/avatar3.jpg';

const Section1 = () => {
  const [activeNav, setActiveNav] = useState('Explore')

  const scrollToSection = (label, sectionId) => {
    setActiveNav(label)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
    <header className="fixed inset-x-0 top-2 z-30 mx-3 h-[58px] flex items-center justify-between rounded-sm bg-white px-3 sm:mx-7 sm:h-16 sm:px-7 lg:mx-10" >
      <button
        type="button"
        aria-label="HueLab home"
        onClick={() => scrollToSection('Explore', 'explore')}
        className="flex items-center gap-[7px] border-0 bg-transparent p-0 text-[22px] font-bold tracking-tight text-[#16161d] sm:text-3xl"
      >
        <Flower2
          className="h-7 w-7 fill-[#b8a4dc] text-[#3d5361] sm:h-10 sm:w-10"
          size={40}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>HueLab</span>
      </button>

      <nav className="hidden md:flex items-center gap-[7px] h-full" aria-label="Main navigation">
        {[
          ['Explore', 'explore'],
          ['Artists', 'artists'],
          ['Collections', 'collections'],
          ['About', 'about'],
        ].map(([label, sectionId]) => (
          <button
            key={label}
            type="button"
            onClick={() => scrollToSection(label, sectionId)}
            className={`relative px-3 py-2 border-0 bg-transparent text-lg leading-none transition-colors ${activeNav === label ? 'text-[#1b1b22]' : 'text-[#77777e] hover:text-[#1b1b22]'}`}
          >
            {activeNav === label && (
              <span className="absolute left-[-2px] top-1/2 w-1 h-1 -translate-y-1/2 rounded-full bg-[#d8a2bd]" />
            )}
            {label}
          </button>
        ))}
      </nav>

      <nav className="fixed left-3 right-3 top-[72px] z-30 flex items-center justify-around rounded-full bg-white px-2 py-2 shadow-sm md:hidden" aria-label="Mobile navigation">
        {[
          ['Explore', 'explore'],
          ['Artists', 'artists'],
          ['Collections', 'collections'],
          ['About', 'about'],
        ].map(([label, sectionId]) => (
          <button
            key={label}
            type="button"
            onClick={() => scrollToSection(label, sectionId)}
            className={`rounded-full border-0 px-2 py-2 text-[11px] font-medium ${activeNav === label ? 'bg-[#202127] text-white' : 'bg-transparent text-[#77777e]'}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <button
          className="w-[42px] h-[42px] grid place-items-center border border-[#ececf0] rounded-full bg-white/20 text-[#17171d] cursor-pointer hover:brightness-95"
          type="button"
          aria-label="Search"
        >
          <Search size={20} strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          className="hidden h-[38px] px-5 pb-0.5 rounded-full border-0 bg-[#202127] text-white text-sm font-bold cursor-pointer shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:brightness-95 sm:block"
          type="button"
        >
          Connect wallet
        </button>
      </div>
    </header>

    <main id="explore" className="relative h-[680px] min-h-[680px] w-full overflow-hidden scroll-mt-20 sm:h-screen sm:min-h-[500px]">
      <img
        src={section1Background}
        alt="Background"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div className="relative z-10 flex h-full max-w-[82%] flex-col justify-center pl-5 sm:max-w-[56%] sm:pl-12 lg:pl-18">
        <h1 className="m-0 text-[48px] leading-[0.92] font-medium tracking-[-0.055em] text-[#1a1a22] sm:text-[68px] lg:text-[102px]">
          Discover
          <br />
          Digital Art
        </h1>

        <p className="mt-5 mb-6 text-lg sm:text-[21px] text-[#6f6e71]">
          Collect. Support. Be inspired.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection('Collections', 'collections')}
          className="flex h-12 w-[194px] items-center justify-between rounded-full bg-[#202127] pl-6 pr-2 text-sm font-medium text-white"
        >
          <span>Explore collection</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#202127]">
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </span>
        </button>
      </div>

      <div className="absolute right-[60px] bottom-[50px] z-10 hidden h-[96px] items-center rounded-[22px] bg-black/90 px-4 shadow-[0_12px_30px_rgba(30,30,30,0.08)] backdrop-blur-sm sm:flex">
        <div className="flex -space-x-3 pr-5">
          <img src={avatar1} alt="Avatar 1" className="h-12 w-12 rounded-full border-2 border-white object-cover" />
          <img src={avatar2} alt="Avatar 2" className="h-12 w-12 rounded-full border-2 border-white object-cover" />
          <img src={avatar3} alt="Avatar 3" className="h-12 w-12 rounded-full border-2 border-white object-cover" />
        </div>
        <div className="border-l border-white/30 pl-5">
          <p className="m-0 text-[26px] font-bold leading-none text-white">250k+</p>
          <p className="mt-1 mb-0 text-xs text-white/80">Active collections</p>
        </div>
      </div>
    </main>
    </>
  )
}

export default Section1