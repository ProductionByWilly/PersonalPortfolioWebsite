function Hero() {
  return (
    <section className="text-white relative overflow-hidden overflow-x-hidden">
      {/* Subtle top glow */}
      <div
        className="absolute inset-x-0 top-0 h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(255,255,255,0.05), transparent)" }}
      ></div>

      {/* Navigation */}
      <nav className="relative z-10 flex flex-wrap justify-between items-center gap-y-4 p-6 lg:p-8">
        <div className="text-2xl font-light text-white">WD</div>
        <div className="order-3 sm:order-none w-full sm:w-auto flex justify-between sm:gap-8 text-sm text-gray-300">
          {["About", "Skills", "Experience", "Projects", "Contact"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} className="py-2 hover:text-white transition-colors duration-200">
              {label}
            </a>
          ))}
        </div>
        <div className="flex space-x-3">
          <a
            href="https://www.linkedin.com/in/william-dorry"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-label="LinkedIn">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="https://github.com/ProductionByWilly"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-label="GitHub">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>
      </nav>

      {/* Hero + About Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-x-hidden max-w-screen-xl mx-auto">
        {/* Left Side - Text Content */}
        <div className="flex-1 lg:pr-8">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl lg:text-8xl font-extralight mb-10 leading-tight text-white tracking-tight">
              William Dorry
            </h1>
          </div>

          <div className="animate-fade-in-up animation-delay-200">
            <h2 className="text-xl lg:text-2xl text-emerald-400 font-medium mb-2">
              AI Evaluation Specialist &amp; Developer
            </h2>
            <p className="text-sm lg:text-base text-emerald-400/70 font-light mb-6">
              Magna Cum Laude · GPA 3.8 · Graduated May 2026
            </p>
          </div>

          <div className="animate-fade-in-up animation-delay-400">
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mb-10">
              I like turning messy data and manual steps into simple tools. I evaluate AI output professionally and build with
              JavaScript, SQL, and AI coding tools. I&apos;m based in San Diego and available on-site.
            </p>
          </div>

          <div className="animate-fade-in-up animation-delay-600 mb-24">
            <a
              href="/MiscFiles/William_Dorry_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            >
              View Resume
            </a>
          </div>

          <div className="scroll-animate-down">
            <h2 id="about" className="text-3xl lg:text-4xl font-extralight mb-8 text-white scroll-mt-8">About Me</h2>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              I graduated from Cal State San Marcos with a degree in Computer Information Systems. At Handshake, I&apos;ve
              completed 8,763 AI training tasks, scoring output and explaining where and why a model failed. Before that,
              I worked at The Home Depot, where I turned customer needs into accurate flooring estimates and custom
              orders.
            </p>
          </div>
        </div>

        {/* Right Side - Landscape Image */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-up animation-delay-800">
          <div className="w-full max-w-lg aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="/images/WebsiteHero.jpg"
              alt="William Dorry outdoors in a cream sweater"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
