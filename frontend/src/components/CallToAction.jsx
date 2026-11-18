import { ctaData, socialLinks } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'
import InstagramIcon from './InstagramIcon'

//sección join/cta con animaciones reveal y gradiente radial
export default function CallToAction() {
  return (
    <section
      id="contacto"
      className="py-24 md:py-32 relative overflow-hidden bg-navy"
    >
      {/*gradiente radial inyectado desde la izquierda*/}
      <div 
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none opacity-80"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(62,106,140, 0.45), transparent 60%)'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/*columna izquierda (textos descriptivos)*/}
          <div className="text-left max-w-xl">
            <Reveal>
              <span className="text-green text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase font-heading mb-5 block">
                {ctaData.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={150}>
              <h2 className="text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] font-light text-white leading-[1.1] font-heading drop-shadow-sm mb-6 tracking-tight">
                {ctaData.title}
              </h2>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-white/50 text-[14px] md:text-[15px] leading-[1.8] font-body font-light max-w-[90%]">
                {ctaData.description}
              </p>
            </Reveal>
          </div>

          {/*columna derecha (botón y subtexto)*/}
          <Reveal delay={400}>
            <div className="flex flex-col items-center lg:items-end w-full">
              <div className="flex flex-col items-center w-full max-w-[360px] lg:mr-10">
                <a
                  href={ctaData.buttonLink}
                  id="cta-join"
                  className="w-full flex items-center justify-center px-10 py-4 rounded-full bg-green hover:bg-[#7FC4A0] text-navy text-[14px] md:text-[15px] font-medium font-body transition-all duration-300 shadow-[0_4px_24px_rgba(111,175,143,0.15)] hover:shadow-[0_8px_32px_rgba(111,175,143,0.3)] hover:-translate-y-0.5"
                >
                  {ctaData.buttonText}
                </a>
                <a
                  href={socialLinks.instagram.href}
                  id="cta-instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full flex items-center justify-center gap-2.5 px-10 py-4 rounded-full border border-white/15 text-white/90 text-[14px] md:text-[15px] font-medium font-body transition-all duration-300 hover:border-green hover:text-green hover:-translate-y-0.5"
                >
                  <InstagramIcon size={18} />
                  {ctaData.instagramText}
                </a>
                <p className="mt-5 text-[#8A9DB0] text-[12px] md:text-[13px] text-center font-body font-light leading-[1.7] max-w-[85%]">
                  {ctaData.buttonSubtext}
                </p>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
