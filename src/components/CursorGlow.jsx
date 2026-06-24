import { useEffect, useState } from "react"

function CursorGlow() {

  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {

    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    document.body.style.cursor = "none"

    window.addEventListener("mousemove", moveCursor)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      document.body.style.cursor = "default"
    }

  }, [])

  return (
    <>
      {/* Main Cursor */}
      <div
        className="fixed top-0 left-0 w-4 h-4 bg-black rounded-full pointer-events-none z-[9999] shadow-[0_0_15px_rgba(0,0,0,0.9)]"
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
        }}
      />

      {/* Medium Glow */}
      <div
        className="fixed top-0 left-0 w-16 h-16 bg-black/30 rounded-full blur-2xl pointer-events-none z-[9998]"
        style={{
          transform: `translate(${position.x - 32}px, ${position.y - 32}px)`,
          transition: "transform 0.08s linear",
        }}
      />

      {/* Outer Soft Glow */}
      <div
        className="fixed top-0 left-0 w-32 h-32 bg-black/20 rounded-full blur-3xl pointer-events-none z-[9997]"
        style={{
          transform: `translate(${position.x - 64}px, ${position.y - 64}px)`,
          transition: "transform 0.12s linear",
        }}
      />
    </>
  )
}

export default CursorGlow