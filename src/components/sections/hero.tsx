import Image from "next/image"
import ContactButtons from "@/components/contact-buttons"

export default function Hero() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-[72.5rem] items-center gap-9 px-5 pb-16 pt-9 sm:px-10 md:grid-cols-[1fr_minmax(16rem,25rem)] md:gap-12 md:pb-24 md:pt-14 lg:gap-18"
    >
      <div>
        <h1 className="text-[clamp(3.1rem,6.6vw,5.25rem)] font-bold leading-none tracking-[-0.04em]">William Dorry</h1>
        <p className="mb-5 mt-3 text-xl font-semibold leading-snug text-blue sm:mb-7 sm:text-2xl">
          AI Evaluation Specialist &amp; Developer in San Diego
        </p>
        <p className="max-w-[38rem] text-lg leading-relaxed sm:text-[1.4rem] sm:leading-[1.55]">
          I use AI to turn messy data and manual steps into <mark className="marker whitespace-nowrap font-bold">simple tools</mark>. At
          Handshake, I&apos;ve completed <strong>8,763 AI training tasks</strong>. I also build with JavaScript, SQL, and AI
          coding tools, and I&apos;m available on-site.
        </p>
        <div id="hero-buttons" className="mt-7 flex gap-2 sm:mt-9 sm:gap-3">
          <ContactButtons />
        </div>
      </div>
      <Image
        src="/images/william-dorry.jpg"
        alt="William Dorry smiling outdoors in a cream sweater"
        width={1200}
        height={1556}
        priority
        sizes="(min-width: 768px) 400px, 100vw"
        className="aspect-square w-full rounded-[10px] object-cover object-[50%_22%] md:aspect-[4/5]"
      />
    </section>
  )
}
