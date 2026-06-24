function Skills() {

  const skills = [
    "Python",
    "Machine Learning",
    "OpenCV",
    "LightGBM",
    "React",
    "Streamlit",
    "SQL",
    "Pandas",
    "NumPy",
    "JavaScript",
    "Computer Vision",
    "Data Analysis",
  ]

  return (

    <section
      id="skills"
      className="
      relative
      min-h-screen
      px-8
      md:px-20
      py-24
      overflow-hidden
      flex
      items-center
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

      <div className="relative z-10 w-full">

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
          Expertise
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
          Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill) => (

            <div
              key={skill}
              className="
              group
              relative
              bg-[#f5e6dc]/75
              backdrop-blur-2xl
              border
              border-white/40
              rounded-3xl
              p-8
              text-center
              shadow-[0_15px_40px_rgba(0,0,0,0.35)]
              overflow-hidden
              hover:-translate-y-4
              hover:scale-105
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

              {/* Floating Glow */}
              <div
                className="
                absolute
                -top-10
                -right-10
                w-24
                h-24
                bg-[#8d6e63]/20
                rounded-full
                blur-2xl
                "
              ></div>

              {/* Skill Text */}
              <h3
                className="
                relative
                z-10
                text-xl
                font-semibold
                text-[#3e2723]
                tracking-wide
                "
              >
                {skill}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default Skills