import Tilt from "react-parallax-tilt"

function FloatingCard() {
  return (
    <Tilt
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      scale={1.05}
      transitionSpeed={1500}
      gyroscope={true}
      className="w-[320px] h-[220px]"
    >
      <div className="w-full h-full rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl flex flex-col justify-center items-center">

        <h2 className="text-2xl font-bold text-[#bca89f]">
          AI Developer
        </h2>

        <p className="text-zinc-300 mt-4 text-center px-6">
          Building intelligent systems with Machine Learning & modern technologies.
        </p>

      </div>
    </Tilt>
  )
}

export default FloatingCard