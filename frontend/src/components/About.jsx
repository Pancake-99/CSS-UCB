import { Globe } from 'lucide-react'
import { aboutData } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'

//sección "sobre nosotros" con animaciones de scroll reveal
export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-white relative overflow-hidden">
      
      {/*brillo suave de fondo para acentuar el diseño del bloque derecho*/}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] bg-ice/60 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/*encabezado con reveal escalonado*/}
        <div className="max-w-3xl mb-12">
          <Reveal>
            <span className="text-green text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase font-heading">
              {aboutData.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-2 text-3xl md:text-[2.5rem] font-medium text-navy leading-tight font-heading">
              {aboutData.sectionTitle}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-navy/60 text-[14px] md:text-[15px] leading-[1.8] max-w-[85%] font-body font-light">
              {aboutData.description}
            </p>
          </Reveal>
        </div>

        {/*columnas principales*/}
        <div className="mt-16 grid lg:grid-cols-[1fr_420px] gap-14 lg:gap-20 items-center">
          
          {/*columna izquierda lista de características con cascada*/}
          <div className="space-y-10">
            {aboutData.features.map((feature, i) => (
              <Reveal key={i} delay={100 + i * 150}>
                <FeatureItem
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                />
              </Reveal>
            ))}
          </div>

          {/*columna derecha tarjeta global*/}
          <Reveal delay={200}>
            <div className="bg-[#f6f9fc] rounded-[32px] p-8 md:p-10 shadow-[0_8px_32px_rgba(31,42,68,0.05)] self-center transition-all duration-300 hover:shadow-[0_12px_45px_rgba(31,42,68,0.08)]">
              
              {/*ícono contenedor verde*/}
              <div className="w-11 h-11 rounded-[14px] bg-green flex items-center justify-center mb-6 shadow-sm">
                <Globe size={22} className="text-navy" strokeWidth={2} />
              </div>

              <h3 className="font-heading font-extrabold text-navy text-[15px] md:text-[16px] mb-3 leading-tight tracking-wide">
                {aboutData.globalCard.title}
              </h3>

              <p className="text-navy/55 text-[12px] md:text-[13px] leading-[1.75] font-body font-light">
                {aboutData.globalCard.descriptionParts.before}
                <span className="text-green font-semibold">
                   {aboutData.globalCard.descriptionParts.highlight}
                </span>
                {aboutData.globalCard.descriptionParts.after}
              </p>

              {/*separador de datos*/}
              <div className="flex gap-10 mt-8 pt-6 border-t border-navy/5">
                
                {/*stat 1 10k+*/}
                <div className="flex-1">
                  <p className="text-[1.85rem] font-bold text-blue leading-none font-heading drop-shadow-sm">
                    {aboutData.globalCard.stats[0].value}
                  </p>
                  <p className="text-navy/40 text-[10px] md:text-[11px] font-bold font-heading uppercase tracking-widest mt-2 px-0.5">
                    {aboutData.globalCard.stats[0].label}
                  </p>
                </div>

                {/*stat 2 100+*/}
                <div className="flex-1">
                  <p className="text-[1.85rem] font-bold text-blue leading-none font-heading drop-shadow-sm">
                    {aboutData.globalCard.stats[1].value}
                  </p>
                  <p className="text-navy/40 text-[10px] md:text-[11px] font-bold font-heading uppercase tracking-widest mt-2 px-0.5">
                    {aboutData.globalCard.stats[1].label}
                  </p>
                </div>

              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

//subcomponente de característica perfeccionado visualmente
function FeatureItem({ title, description, color }) {
  return (
    <div className="flex gap-5 group cursor-pointer">
      {/*círculo luminoso ledlike*/}
      <div className="mt-1.5 shrink-0 flex items-start justify-center">
        <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_12px_rgba(111,175,143,0.7)] group-hover:shadow-[0_0_18px_rgba(111,175,143,0.95)] group-hover:scale-110 transition-all duration-300 relative`}>
        </div>
      </div>
      <div>
        <h4 className="font-heading font-bold text-navy text-[12px] md:text-[13px] tracking-[0.2em] uppercase mb-1.5 group-hover:text-blue transition-colors">
          {title}
        </h4>
        <p className="text-navy/50 text-[12px] md:text-[13px] leading-[1.8] font-body max-w-[400px] font-light">
          {description}
        </p>
      </div>
    </div>
  )
}
