import { useEffect, useState } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY })
      setVisible(true)
    }
    const handleLeave = () => setVisible(false)
    const handleOver = (event) => {
      setActive(Boolean(event.target.closest('button, a, [role="button"]')))
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.documentElement.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] rounded-full bg-white mix-blend-difference transition-[width,height,opacity] duration-150 ${active ? 'h-11 w-11' : 'h-5 w-5'} ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        transform: `translate3d(${position.x - (active ? 22 : 10)}px, ${position.y - (active ? 22 : 10)}px, 0)`,
      }}
    />
  )
}

export default CustomCursor
