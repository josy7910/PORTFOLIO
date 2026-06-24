function Experience() {

  const experiences = [
    {
      role: "Data Science & ML Intern",
      company: "Zaalima Development Pvt. Ltd.",
      duration: "2026",
      description:
        "Worked on predictive maintenance systems using LightGBM and industrial sensor streams.",
    },

    {
      role: "Software Developer Intern",
      company: "Elena Geo Tech",
      duration: "2025",
      description:
        "Developed GNSS data analysis applications and visualization tools.",
    },
  ]

  return (

    <section
      id="experience"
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

        {/* Small Label */}
        <p
          className="
          uppercase
          tracking-[8px]
          text-sm
          text-black/70
          mb-5
          hover:tracking-[12px]
          transition-all
          duration-500
          cursor-default
          "
        >
          Journey
        </p>

        {/* Interactive Heading */}
        <h2
          className="
          text-5xl
          md:text-7xl
          font-bold
          text-black
          mb-20
          inline-block
          cursor-default
          transition-all
          duration-500
          hover:translate-x-4
          hover:-translate-y-2
          hover:scale-105
          hover:rotate-1
          "
        >
          Experience
        </h2>

        {/* Experience Timeline */}
        <div className="space-y-10 relative">

          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-[2px] bg-black/20"></div>

          {experiences.map((exp, index) => (

            <div
              key={index}
              className="
              group
              relative
              ml-10
              bg-[#fff8f3]/50
              border
              border-white/20
              rounded-3xl
              p-8
              shadow-2xl
              backdrop-blur-xl
              hover:-translate-y-3
              hover:scale-[1.02]
              transition-all
              duration-500
              overflow-hidden
              "
            >

              {/* Timeline Dot */}
              <div
                className="
                absolute
                -left-[52px]
                top-10
                w-6
                h-6
                rounded-full
                bg-[#6d4c41]
                border-4
                border-white/40
                group-hover:scale-125
                transition-all
                duration-300
                "
              ></div>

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
                via-white/20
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
                bg-white/10
                rounded-full
                blur-2xl
                group-hover:scale-150
                transition-all
                duration-700
                "
              ></div>

              <div className="relative z-10">

                <div className="flex flex-col md:flex-row md:justify-between mb-4">

                  <div>

                    <h3
                      className="
                      text-2xl
                      font-bold
                      text-black
                      group-hover:tracking-[2px]
                      transition-all
                      duration-300
                      "
                    >
                      {exp.role}
                    </h3>

                    <p className="text-black/70 mt-2">
                      {exp.company}
                    </p>

                  </div>

                  <p className="text-black/70 mt-3 md:mt-0">
                    {exp.duration}
                  </p>

                </div>

                <p className="text-black/80 leading-8">
                  {exp.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default Experience