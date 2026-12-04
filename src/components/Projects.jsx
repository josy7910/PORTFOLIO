import { motion } from "framer-motion";

function Projects() {

  const projects = [
    {
      title: "Divine Auto CNC Website",
      description:
        "Official website for a precision CNC machining company in Bengaluru, with animated UI and an enquiry form powered by Netlify Forms, deployed live on a custom GoDaddy domain.",
      tech: "Web Development • Netlify • Netlify Forms",
      live: "https://divineautocnc.com",
    },

    {
      title: "Market Basket Analysis",
      description:
        "End-to-end retail analytics project on 38,765 grocery transactions using the Apriori algorithm, uncovering 126 frequent itemsets and 19 association rules, presented through an interactive Streamlit dashboard.",
      tech: "Python • mlxtend • Streamlit",
      github: "https://github.com/josy7910/market-basket-analysis",
    },

    {
      title: "SentimentEdge",
      description:
        "Real-time stock sentiment vs price correlation dashboard that scores financial news with FinBERT and combines market data and headlines in an interactive Streamlit app.",
      tech: "Python • FinBERT • yfinance • NewsAPI • Streamlit",
      github: "https://github.com/josy7910/SentimentEdge",
    },

    {
      title: "VisionSpec QC",
      description:
        "Automated visual quality control for PCBs and magnetic tiles using ResNet50 and MobileNetV2 with Grad-CAM explainability, achieving over 10 FPS inference.",
      tech: "Python • OpenCV • ResNet50 • MobileNetV2 • Grad-CAM",
      github: "https://github.com/josy7910/visionspec-qc",
    },

    {
      title: "FactoryGuard-AI",
      description:
        "Predictive maintenance system using RandomForestClassifier for CNC machine failure prediction, achieving 98.3% accuracy with SHAP explainability.",
      tech: "Python • RandomForestClassifier • SHAP • Streamlit",
      github: "https://github.com/josy7910/FactoryGuard-AI-ML",
    },

    {
      title: "GNSS Data Analyzer",
      description:
        "Desktop application that calculates positioning metrics (CEP, HDOP, VDOP, PDOP) from raw NMEA data, with automatic CSV logging.",
      tech: "PyQt5 • NumPy • Python",
      github: "https://github.com/josy7910/GNSS-Data-Analyzer",
    },
  ]

  return (

    <section
      id="projects"
      className="
      relative
      min-h-screen
      px-8
      md:px-20
      py-24
      overflow-hidden
      bg-gradient-to-br
      from-[#8b5e3c]
      via-[#6d4c41]
      to-[#3e2723]
      "
    >

      {/* Top Fade */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/40 to-transparent"></div>

      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#d7ccc8]/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2d1b12]/30 rounded-full blur-3xl animate-pulse"></div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="relative z-10">

        {/* Label */}
        <p
          className="
          uppercase
          tracking-[8px]
          text-sm
          text-[#3e2723]
          mb-5
          "
        >
          Portfolio
        </p>

        {/* Heading */}
        <h2
          className="
          text-5xl
          md:text-7xl
          font-bold
          text-black
          mb-20
          "
        >
          Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}

              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.2,
              }}

              whileHover={{
                scale: 1.03,
                y: -10,
              }}

              className="
              group
              relative
              overflow-hidden
              bg-[#f5e6dc]/75
              border
              border-white/40
              rounded-3xl
              p-8
              shadow-[0_15px_40px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              transition-all
              duration-500
              "
            >

              {/* Shine Effect */}
              <div
                className="
                absolute
                top-0
                left-[-120%]
                w-full
                h-full
                bg-gradient-to-r
                from-transparent
                via-white/30
                to-transparent
                skew-x-12
                group-hover:left-[120%]
                transition-all
                duration-1000
                "
              ></div>

              <div className="relative z-10">

                <h3
                  className="
                  text-2xl
                  font-bold
                  mb-5
                  text-[#3e2723]
                  "
                >
                  {project.title}
                </h3>

                <p className="text-[#2d1b12] leading-8 mb-6">
                  {project.description}
                </p>

                <div className="text-[#6d4c41] text-sm mb-8">
                  {project.tech}
                </div>

                <div className="flex flex-wrap gap-4">

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                      inline-block
                      px-6
                      py-3
                      rounded-2xl
                      bg-[#3e2723]
                      hover:bg-[#2d1b12]
                      text-white
                      transition-all
                      duration-300
                      shadow-xl
                      hover:scale-105
                      "
                    >
                      Live Site
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                      inline-block
                      px-6
                      py-3
                      rounded-2xl
                      bg-[#3e2723]
                      hover:bg-[#2d1b12]
                      text-white
                      transition-all
                      duration-300
                      shadow-xl
                      hover:scale-105
                      "
                    >
                      View Project
                    </a>
                  )}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default Projects;