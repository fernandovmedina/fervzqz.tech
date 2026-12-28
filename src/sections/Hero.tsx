import LiquidButton from "@/components/LiquidButton";
import GlassFilter from "@/components/GlassFilter";
import { LarpTerminals, LarpTitle } from "@/components/HeroLarp";
import HeroPipeline from "@/components/HeroPipeline";
import Icon from "@/components/Icon";
import { site, socials } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden pb-16">
      <LarpTerminals />

      <div className="relative z-20 border border-[#27272a] p-2 w-[92%] mx-auto max-w-3xl mt-16" data-reveal="up">
        <div className="relative border border-[#27272a] py-10 overflow-hidden bg-black/70 backdrop-blur-[2px]">
          <p className="text-center text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-violet-300/80 mb-4 px-4">
            {site.role}
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            {site.learning}
          </p>
          <h1 className="mb-3 text-white text-center font-display font-extrabold tracking-tighter text-5xl md:text-[clamp(2rem,8vw,5.25rem)] leading-none">
            Fernando<br className="md:hidden" /> Vazquez
          </h1>
          <p className="text-white/60 px-6 text-center text-xs md:text-sm lg:text-lg max-w-xl mx-auto">
            Backend-focused fullstack developer crafting fast, scalable products with Go, TypeScript and the modern web.
          </p>
          <p className="mt-2 text-white/60 px-6 text-center text-xs md:text-sm max-w-xl mx-auto">
            <span className="text-violet-300">Self-taught</span> in programming, technology, math, physics and science in
            general.
          </p>

          <LarpTitle />

          <HeroPipeline />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
            <LiquidButton href="#contact">Let&apos;s Talk</LiquidButton>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-medium text-white/80 border border-white/15 hover:border-violet-400 hover:text-violet-300 transition-colors"
            >
              <Icon name="download-solid" className="w-4 h-4" />
              Download CV
            </a>
          </div>

          <div className="mt-5 flex items-center justify-center">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={social.name}
                className="p-3 text-white/50 hover:text-violet-300 transition-colors"
              >
                <Icon name={social.icon} className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-5 p-3 left-1/2 -translate-x-1/2 text-white/40 hover:text-violet-300 transition-colors animate-bounce"
      >
        <Icon name="down-solid" className="w-5 h-5" />
      </a>

      <GlassFilter />
    </section>
  );
}
