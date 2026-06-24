function About() {
  return (
    <section
      id="about"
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

      {/* Smooth top transition */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/40 to-transparent"></div>

      {/* Decorative blurred circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#d7ccc8]/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2d1b12]/30 rounded-full blur-3xl"></div>

      {/* Vintage grid overlay */}
      <div
        className="
        absolute
        inset-0
        opacity-10
        "
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Main Glass Card */}
      <div
        className="
        relative
        z-10
        max-w-8xl
        bg-[#f5e6dc]/75
        backdrop-blur-2xl
        border
        border-white/40
        rounded-[40px]
        p-10
        md:p-16
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
        "
      >

        {/* Small top label */}
        <p
          className="
          uppercase
          tracking-[6px]
          text-sm
          text-black/70
          mb-5
          "
        >
          Introduction
        </p>

        {/* Heading */}
        <h2
          className="
          text-5xl
          md:text-6xl
          font-bold
          mb-14
          text-[#3e2723]
          leading-tight
          "
        >
          About Me
        </h2>

        {/* Content */}
        <div
          className="
          space-y-8
          text-[#2d1b12]
          leading-9
          text-lg
          md:text-xl
          "
        >

          <p>
            I'm Josy Mol J, a B.Tech Computer Science &
            Engineering (Data Science) student passionate
            about Artificial Intelligence, Machine Learning,
            and intelligent software systems.
          </p>

          <p>
            My experience includes developing predictive
            maintenance systems, AI-powered quality inspection
            applications, and GNSS data analysis tools
            through internships and real-world technical projects.
          </p>

          <p>
            During my internship at Zaalima Development Pvt. Ltd.,
            I worked on FactoryGuard-AI,
            a predictive maintenance platform using LightGBM
            and industrial sensor streams to predict CNC machine failures.
          </p>

          <p>
            I also developed computer vision solutions using OpenCV,
            ResNet50, and deep learning models for automated defect detection,
            along with desktop applications for GNSS/NMEA data processing
            and positional accuracy analysis.
          </p>

          <p>
            My technical interests include Machine Learning,
            Computer Vision, Predictive Analytics,
            Industrial AI systems, Data Visualization,
            and modern full-stack development.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;