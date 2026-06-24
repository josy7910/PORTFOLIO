import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID  = "service_5engvxx";
const TEMPLATE_ID = "template_9ecb8fk";
const PUBLIC_KEY  = "lQ5vR4-Z1S49-WCcu";

function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch(() => {
        setStatus("error");
      });
  };

  return (
    <section
      id="contact"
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
        text-black
      "
    >

      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2d1b12]/30 blur-3xl rounded-full"></div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Vintage Border */}
      <div className="absolute inset-6 border border-white/20 rounded-[40px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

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
          Let's Connect
        </p>

        {/* Heading */}
        <h2
          className="
            text-6xl
            md:text-8xl
            font-extrabold
            tracking-wide
            mb-16
            inline-block
            hover:translate-x-3
            hover:-translate-y-2
            hover:rotate-1
            transition-all
            duration-500
            cursor-default
          "
        >
          CONTACT ME
        </h2>

        {/* Main Layout */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side Form */}
          <div
            className="
              group
              bg-[#f5e6dc]/75
              border
              border-white/20
              backdrop-blur-xl
              rounded-[35px]
              p-8
              shadow-2xl
              hover:-translate-y-3
              transition-all
              duration-500
              relative
              overflow-hidden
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

            {/* Contact Form */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative z-10 space-y-6"
            >

              <input
                type="text"
                name="Name"
                placeholder="Your Name"
                required
                className="
                  w-full
                  bg-white/70
                  text-black
                  px-5
                  py-4
                  rounded-2xl
                  outline-none
                  border-2
                  border-transparent
                  focus:border-black/40
                  transition-all
                  duration-300
                "
              />

              <input
                type="email"
                name="Email"
                placeholder="Your Email"
                required
                className="
                  w-full
                  bg-white/70
                  text-black
                  px-5
                  py-4
                  rounded-2xl
                  outline-none
                  border-2
                  border-transparent
                  focus:border-black/40
                  transition-all
                  duration-300
                "
              />

              <textarea
                rows="8"
                name="Message"
                placeholder="Type your message here..."
                required
                className="
                  w-full
                  bg-white/70
                  text-black
                  px-5
                  py-4
                  rounded-2xl
                  outline-none
                  resize-none
                  border-2
                  border-transparent
                  focus:border-black/40
                  transition-all
                  duration-300
                "
              ></textarea>

              {/* Success Message */}
              {status === "success" && (
                <div className="bg-green-100 border border-green-400 text-green-800 px-5 py-3 rounded-2xl font-semibold text-sm">
                  ✅ Message sent! I'll get back to you soon.
                </div>
              )}

              {/* Error Message */}
              {status === "error" && (
                <div className="bg-red-100 border border-red-400 text-red-800 px-5 py-3 rounded-2xl font-semibold text-sm">
                  ❌ Something went wrong. Please try again or email me directly.
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-[#3e2723]
                  hover:bg-[#3e2723]
                  text-white
                  font-bold
                  tracking-[2px]
                  shadow-xl
                  hover:scale-105
                  transition-all
                  duration-300
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  disabled:hover:scale-100
                "
              >
                {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
              </button>

            </form>

          </div>

          {/* Right Side Contact Info */}
          <div className="space-y-8">

            {/* Email Card */}
            <div
              className="
                group
                bg-white/15
                border
                border-white/20
                backdrop-blur-xl
                rounded-[35px]
                p-8
                shadow-2xl
                hover:-translate-y-3
                hover:scale-[1.02]
                transition-all
                duration-500
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
                  mb-4
                  group-hover:tracking-[2px]
                  transition-all
                  duration-300
                "
              >
                Email
              </h3>
              <p className="text-lg text-black/80">
                joshyjosymol@gmail.com
              </p>
            </div>

            {/* Phone Card */}
            <div
              className="group bg-white/15 border border-white/20 backdrop-blur-xl rounded-[35px] p-8 shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500"
            >
              <h3
                className="text-2xl font-bold mb-4 group-hover:tracking-[2px] transition-all duration-300 "
              >
                Phone
              </h3>
              <p className="text-lg text-black/80">
                +91 9110663033
              </p>
            </div>

            {/* Socials */}
            <div className="flex gap-5 pt-4">
              {[
                {
                  name: "GitHub",
                  link: "https://github.com/josy7910",
                },
                {
                  name: "LinkedIn",
                  link: "https://linkedin.com/in/YOUR-LINKEDIN-USERNAME", // 🔁 Replace this
                },
                {
                  name: "Mail",
                  link: "mailto:joshyjosymol@gmail.com",
                },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" w-16 h-16 rounded-full bg-white/20 border  border-white/20  flex  items-center justify-center text-sm backdrop-blur-md hover:bg-black hover:text-white hover:scale-110 hover:-translate-y-2 transition-all duration-300 cursor-pointer shadow-xl"
                >
                  {item.name}
                </a>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;