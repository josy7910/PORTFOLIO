import { motion } from "framer-motion"
import Background3D from "./Background3D"
import FloatingCard from "./FloatingCard"
import bgImage from "../assets/Background.jpeg"

function Hero() {
  return (
<section
  className="relative min-h-screen flex items-center px-8 md:px-20 overflow-hidden text-white bg-cover bg-center"
  style={{
    backgroundImage: `url(${bgImage})`,
  }}
>
      <Background3D />

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="max-w-2xl z-10">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl text-[#bca89f] mt-6"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-6xl md:text-8xl font-black text-[#bca89f] mt-6"
        >
          Josy Mol J
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
         className="text-3xl md:text-5xl font-semibold text-[#bca89f] mt-6"
        >
          AI & Data Science Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="max-w-2xl text-[#d7ccc8] mt-8 text-lg leading-9"
        >
          Building intelligent systems using Machine Learning,
          Computer Vision, GNSS Processing,
          and modern web technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3 }}
          className="flex flex-wrap gap-5 mt-10"
        >

          <a
  href="#projects"
  className="bg-[#8d6e63] hover:bg-[#6d4c41] transition px-7 py-3 rounded-2xl font-medium text-white shadow-lg shadow-[#8d6e63]/40 inline-block"
>
  View Projects
</a>

          <a
  href="/resume.pdf"
  download
  className="border border-[#bca89f] bg-[#8d6e63] hover:bg-[#6d4c41] text-white transition px-7 py-3 rounded-2xl font-medium shadow-lg inline-block"
>
  Download Resume
</a>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex gap-4 flex-wrap mt-12"
        >

        

        </motion.div>

      </div>

      <div className="absolute right-20 top-1/2 -translate-y-1/2 hidden lg:block">
  <FloatingCard />
</div>

    </section>
  )
}

export default Hero