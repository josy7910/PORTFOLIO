function Navbar() {
  return (

    <nav
      className="
      flex
      items-center
      justify-between
      px-8
      py-5
      bg-[#d6c0b3]/80
      backdrop-blur-lg
      border-b
      border-[#bca89f]
      sticky
      top-0
      z-50
      "
    >

      <h1 className="text-2xl font-bold text-[#5d4037]">
        Josy Mol J
      </h1>

      <ul className="hidden md:flex gap-8 text-black font-medium">

        <li>
          <a
            href="#about"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#skills"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            Skills
          </a>
        </li>

        <li>
          <a
            href="#projects"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            Projects
          </a>
        </li>

        <li>
          <a
            href="#experience"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            Experience
          </a>
        </li>

        <li>
          <a
            href="#certifications"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            Certifications
          </a>
        </li>

        <li>
          <a
            href="#contact"
            className="
            hover:text-[#6d4c41]
            hover:tracking-wider
            transition-all
            duration-300
            "
          >
            Contact
          </a>
        </li>

      </ul>

    </nav>

  )
}

export default Navbar