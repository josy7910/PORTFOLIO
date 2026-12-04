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
            I'm Josy Mol J, a Computer Science & Engineering
            (Data Science) graduate from Garden City University,
            Bengaluru, passionate about data science, machine
            learning, and building AI-driven systems that turn
            data into decisions.
          </p>

          <p>
            During my Data Science & ML internship at Zaalima
            Development Pvt. Ltd., I built FactoryGuard-AI, a
            predictive maintenance system that uses a Random Forest
            model to predict CNC machine failures from sensor data,
            with SHAP explainability in a Streamlit dashboard. At
            Elena Geo Tech, I automated GNSS survey data processing
            in Python and built a PyQt5 analyzer for positioning metrics.
          </p>

          <p>
            Beyond internships, I've built SentimentEdge, a stock
            sentiment dashboard powered by FinBERT, a Market Basket
            Analysis app that mines association rules from 38,765
            grocery transactions, and VisionSpec QC, a computer
            vision system for automated defect detection using
            ResNet50 and MobileNetV2.
          </p>

          <p>
            I also designed and launched the official website for
            a precision CNC machining company in Bengaluru on a
            custom domain, so I'm comfortable taking work from idea
            to deployment.
          </p>

          <p>
            My interests include Machine Learning, NLP, Computer
            Vision, Predictive Analytics, Data Visualization, and
            automation. I'm open to Data Science and ML opportunities
            where I can keep learning and build things that people use.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;