import { ArrowRight, Flower2, Search } from 'lucide-react';
import section1Background from '../../assets/ProjectReference/bg.jpg';
import avatar1 from '../../assets/ProjectReference/av1.jpg';
import avatar2 from '../../assets/ProjectReference/av2.jpg';
import avatar3 from '../../assets/ProjectReference/av3.jpg';

const Section1 = () => {
  return (
    <>
    <header className="fixed inset-x-0 top-2 z-20 h-[58px] px-4 flex items-center justify-between bg-white sm:h-16 sm:px-7 mx-10 rounded-sm" >
      <div aria-label="Artify home" className="flex items-center gap-[7px] text-[#16161d] text-3xl font-bold tracking-tight">
        <Flower2
          className="text-[#3d5361] fill-[#b8a4dc]"
          size={40}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>HueLab</span>
      </div>

      <nav className="hidden sm:flex items-center gap-[7px] h-full" aria-label="Main navigation">
        <div className="relative px-3 py-2 text-[#1b1b22] text-lg leading-none">
          <span className="absolute left-[-2px] top-1/2 w-1 h-1 -translate-y-1/2 rounded-full bg-[#d8a2bd]" />
          Explore
        </div>
        <div className="px-3 py-2 text-[#1b1b22] text-lg leading-none">Artists</div>
        <div className="px-3 py-2 text-[#1b1b22] text-lg leading-none">Collections</div>
        <div className="px-3 py-2 text-[#1b1b22] text-lg leading-none">About</div>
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
          className="h-[38px] px-5 pb-0.5 rounded-full border-0 bg-[#202127] text-white text-sm font-bold cursor-pointer shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:brightness-95"
          type="button"
        >
          Connect wallet
        </button>
      </div>
    </header>

    <main className="relative h-screen min-h-[500px] overflow-hidden">
      <img
        src={section1Background}
        alt="Background"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div className="relative z-10 flex h-full max-w-[56%] flex-col justify-center pl-7 sm:pl-15 lg:pl-18">
        <h1 className="m-0 text-[46px] leading-[0.92] font-medium tracking-[-0.055em] text-[#1a1a22] sm:text-[68px] lg:text-[102px]">
          Discover
          <br />
          Digital Art
        </h1>

        <p className="mt-5 mb-6 text-lg sm:text-[21px] text-[#6f6e71]">
          Collect. Support. Be inspired.
        </p>

        <div className="flex h-12 w-[194px] items-center justify-between rounded-full bg-[#202127] pl-6 pr-2 text-sm font-medium text-white">
          <span>Explore collection</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#202127]">
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </span>
        </div>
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