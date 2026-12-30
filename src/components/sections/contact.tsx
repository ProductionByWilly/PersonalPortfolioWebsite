function Contact() {
  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: "Location",
      value: "San Diego, CA",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      label: "Email",
      value: "productionbywilly@gmail.com",
      href: "mailto:productionbywilly@gmail.com",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      label: "LinkedIn",
      value: "linkedin.com/in/william-dorry",
      href: "https://www.linkedin.com/in/william-dorry",
    },
  ]

  return (
    <section id="contact" className="text-white py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 text-center">
        {/* Title slides down when scrolled into view */}
        <h2 className="text-4xl lg:text-5xl font-extralight mb-8 text-white scroll-animate-down">Let&apos;s Connect</h2>

        <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto leading-relaxed scroll-animate-right">
          I&apos;m always interested in new opportunities and collaborations. Feel free to reach out if you&apos;d like to work
          together or just say hello!
        </p>

        <div className="flex flex-col md:flex-row md:justify-center gap-8 md:gap-12 text-left mb-12 scroll-animate-left">
          {contactInfo.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="text-sm text-gray-400">{item.label}</div>
                {item.href ? (
                  <a href={item.href} className="text-white break-words hover:text-emerald-400 transition-colors duration-200">
                    {item.value}
                  </a>
                ) : (
                  <div className="text-white">{item.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:productionbywilly@gmail.com"
            className="inline-block bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-xl font-medium transition-colors duration-200"
          >
            Email Me
          </a>
          <a
            href="/MiscFiles/William_Dorry_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-white/40 hover:border-white text-white px-8 py-4 rounded-xl font-medium transition-colors duration-200"
          >
            View Resume
          </a>
        </div>

        {/* Footer */}
        <div className="pt-8 mt-16 border-t border-white/10 scroll-animate-right">
          <p className="text-gray-400 text-sm">© 2026 William Dorry. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

export default Contact
