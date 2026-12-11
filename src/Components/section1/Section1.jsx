import { ArrowRight, Flower2, Search } from 'lucide-react';
import section1Background from '../../assets/ProjectReference/bg-img.jpg';

const Section1 = () => {
  return (
    <>
    <header className="absolute inset-x-0 top-0 z-20 h-[58px] px-4 grid grid-cols-[1fr_auto] sm:h-16 sm:px-7 sm:grid-cols-[1fr_auto_1fr] items-center bg-transparent">
      <a className="justify-self-start inline-flex items-center gap-[7px] text-[#16161d] no-underline text-2xl font-bold tracking-tight" href="#" aria-label="Artify home">
        <Flower2
          className="text-[#3d5361] fill-[#b8a4dc]"
          size={17}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>HueLab</span>
      </a>

      <nav className="hidden sm:flex items-center gap-[7px] h-full" aria-label="Main navigation">
        <a className="relative px-3 py-2 text-[#1b1b22] no-underline text-base leading-none" href="#">
          <span className="absolute left-[-2px] top-1/2 w-1 h-1 -translate-y-1/2 rounded-full bg-[#d8a2bd]" />
          Explore
        </a>
        <a className="px-3 py-2 text-[#1b1b22] no-underline text-base leading-none" href="#">Artists</a>
        <a className="px-3 py-2 text-[#1b1b22] no-underline text-base leading-none" href="#">Collections</a>
        <a className="px-3 py-2 text-[#1b1b22] no-underline text-base leading-none" href="#">About</a>
      </nav>

      <div className="justify-self-end flex items-center gap-2">
        <button
          className="w-[42px] h-[42px] grid place-items-center border border-[#ececf0] rounded-full bg-white/20 text-[#17171d] cursor-pointer hover:brightness-95"
          type="button"
          aria-label="Search"
        >
          <Search size={20} strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          className="h-[38px] px-5 rounded-full border-0 bg-[#202127] text-white text-sm font-bold cursor-pointer shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:brightness-95"
          type="button"
        >
          Connect wallet
        </button>
      </div>
    </header>

    <main className="relative h-[100vh] min-h-[500px] overflow-hidden bg-[rgb(233,233,233)]">
      <img
        src={section1Background}
        alt="Background"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div className="relative z-10 flex h-full max-w-[56%] flex-col justify-center pl-[28px] sm:pl-[60px] lg:pl-[72px]">
        <h1 className="m-0 text-[46px] leading-[0.92] font-medium tracking-[-0.055em] text-[#1a1a22] sm:text-[58px] lg:text-[72px]">
          Discover
          <br />
          Digital Art
        </h1>

        <p className="mt-5 mb-6 text-[18px] sm:text-[21px] text-[#6f6e71]">
          Collect. Support. Be inspired.
        </p>

        <a
          className="flex h-[48px] w-[194px] items-center justify-between rounded-full bg-[#202127] pl-6 pr-2 text-sm font-medium text-white no-underline"
          href="#"
        >
          <span>Explore collection</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#202127]">
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className="absolute right-[80px] top-[200px] z-10 hidden h-[76px] items-center rounded-[18px] bg-white/80 px-3 shadow-[0_12px_30px_rgba(30,30,30,0.08)] backdrop-blur-sm sm:flex">
        <div className="flex -space-x-2 pr-4">
          <span className="h-10 w-10 rounded-full border-2 border-white bg-[#b9d6d2]" />
          <span className="h-10 w-10 rounded-full border-2 border-white bg-[#d7aeb5]" />
          <span className="h-10 w-10 rounded-full border-2 border-white bg-[#9fadb4]" />
        </div>
        <div className="border-l border-[#dedde0] pl-4">
          <p className="m-0 text-[20px] font-bold leading-none text-[#202127]">250k+</p>
          <p className="mt-1 mb-0 text-[10px] text-[#77777d]">Active collections</p>
        </div>
      </div>
    </main>
    </>
  )
}

export default Section1