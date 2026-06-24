import { useState } from "react";

import cyberCert from "../assets/certifications/cyber.jpg";
import networkingCert from "../assets/certifications/net.jpg";
import hadoopCert from "../assets/certifications/hado.jpg";
import pythonCert from "../assets/certifications/python.jpg";
import linuxCert from "../assets/certifications/linux.jpg";

function Certifications() {

  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      title: "Cyber Security",
      issuer: "Cisco Networking Academy",
      year: "2024",
      desc: "Learned cybersecurity fundamentals, online safety, threats, and network protection concepts.",
      link: cyberCert,
    },

    {
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      year: "2024",
      desc: "Learned networking fundamentals including IP addressing, routing, switching, and protocols.",
      link: networkingCert,
    },

    {
      title: "Hadoop Architecture & HDFS",
      issuer: "Infosys Springboard",
      year: "2024",
      desc: "Studied Hadoop ecosystem, HDFS architecture, and distributed storage concepts.",
      link: hadoopCert,
    },

    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      year: "2025",
      desc: "Learned Python fundamentals, programming logic, functions, and problem-solving techniques.",
      link: pythonCert,
    },

    {
      title: "NDG Linux Essentials",
      issuer: "Cisco Networking Academy",
      year: "2024",
      desc: "Covered Linux operating system basics, terminal commands, file systems, and shell usage.",
      link: linuxCert,
    },
  ];

  return (

    <section
      id="certifications"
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
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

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
          Achievements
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
          Certifications
        </h2>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {certificates.map((cert, index) => (

            <div
              key={index}
              className="
              group
              relative
              bg-[#f5e6dc]/75
              border
              border-white/20
              rounded-[35px]
              p-8
              shadow-2xl
              backdrop-blur-xl
              overflow-hidden
              hover:-translate-y-4
              hover:rotate-1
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
                w-28
                h-28
                bg-white/10
                rounded-full
                blur-3xl
                group-hover:scale-150
                transition-all
                duration-700
                "
              ></div>

              <div className="relative z-10">

                <h3
                  className="
                  text-2xl
                  font-bold
                  mb-4
                  text-black
                  group-hover:tracking-[2px]
                  transition-all
                  duration-300
                  "
                >
                  {cert.title}
                </h3>

                <p className="text-black/80 text-lg font-medium mb-2">
                  {cert.issuer}
                </p>

                <p className="text-black/60 mb-5">
                  {cert.year}
                </p>

                <p className="text-black/75 leading-8 mb-8">
                  {cert.desc}
                </p>

                <button
                  onClick={() => setSelectedCert(cert.link)}
                  className="
                  inline-block
                  px-6
                  py-3
                  rounded-2xl
                  bg-[#3e2723]
                  hover:bg-[#3e2723]
                  text-white
                  transition-all
                  duration-300
                  shadow-xl
                  hover:scale-105
                  "
                >
                  View Certificate
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Certificate Popup */}
{selectedCert && (

  <div
    className="
    fixed
    inset-0
    bg-black/80
    flex
    items-center
    justify-center
    z-50
    p-6
    "
  >

    {/* Close Background */}
    <div
      className="absolute inset-0"
      onClick={() => setSelectedCert(null)}
    ></div>

    {/* Popup Image */}
    <div
      className="
      relative
      max-w-5xl
      w-full
      "
    >

      {/* Close Button */}
      <button
        onClick={() => setSelectedCert(null)}
        className="
        absolute
        -top-5
        -right-5
        bg-white
        text-black
        w-12
        h-12
        rounded-full
        text-xl
        font-bold
        shadow-xl
        hover:scale-110
        transition-all
        duration-300
        z-10
        "
      >
        ✕
      </button>

      {/* Certificate Image */}
      <img
        src={selectedCert}
        alt="Certificate"
        className="
        w-full
        rounded-3xl
        shadow-2xl
        border-4
        border-white
        "
      />

    </div>

  </div>

)}

    </section>

  );
}

export default Certifications;