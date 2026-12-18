import React from 'react'
import Section1 from './Components/section1/Section1'
import Section2 from './Components/section2/Section2'
import Section3 from './Components/section3/Section3'
import Section4 from './Components/section4/Section4'
import Section5 from './Components/section5/Section5'
import Section6 from './Components/section6/Section6'
import CustomCursor from './Components/CustomCursor'
const App = () => {
  return (
    <>
      <CustomCursor />
      <main className="flex flex-col gap-5 bg-white sm:gap-8 lg:gap-10">
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
      </main>
    </>
  )
}

export default App