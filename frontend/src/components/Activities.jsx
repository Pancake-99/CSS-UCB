import { activitiesData } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'

//sección de actividades con cards superpuestas y animaciones reveal
export default function Activities() {
  return (
    <section id="actividades" className="py-20 md:py-28 bg-[#eff3f6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/*encabezado alineado a la izquierda*/}
        <div className="max-w-3xl mb-12">
          <Reveal>
            <span className="text-green text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase font-heading">
              {activitiesData.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-2 text-3xl md:text-[2.5rem] font-medium text-navy leading-tight font-heading">
              {activitiesData.sectionTitle}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-navy/60 text-[14px] md:text-[15px] leading-[1.7] max-w-xl font-body">
              {activitiesData.sectionSubtitle}
            </p>
          </Reveal>
        </div>

        {/*grid de 2 columnas para las actividades*/}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {activitiesData.activities.map((activity, i) => (
            <Reveal key={i} delay={100 + i * 150}>
              <ActivityCard {...activity} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ActivityCard({ title, description, tag, image }) {
  return (
    <div className="group relative rounded-[24px] md:rounded-[32px] overflow-hidden bg-white shadow-[0_4px_24px_rgba(31,42,68,0.04)] flex h-[220px] sm:h-[240px]">
      
      {/*imagen a la derecha*/}
      <div className="absolute right-0 top-0 w-[50%] sm:w-[55%] h-full">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/*pequeña superposición oscura*/}
        <div className="absolute inset-0 bg-navy/5 mix-blend-multiply transition-opacity group-hover:opacity-0" />
      </div>

      {/*tarjeta de contenido en la izquierda*/}
      <div className="relative w-[65%] sm:w-[60%] h-full bg-white rounded-r-[24px] md:rounded-r-[32px] flex flex-col p-6 sm:p-8 z-10 shadow-[8px_0_30px_rgba(0,0,0,0.06)]">
        
        <h3 className="text-navy font-semibold font-heading text-[13px] sm:text-[14px] tracking-[0.15em] uppercase mb-4 mt-2">
          {title}
        </h3>
        
        <p className="text-navy/50 text-[11px] sm:text-[12px] leading-[1.8] font-body mb-6 max-w-[95%]">
          {description}
        </p>
        
        <div className="mt-auto mb-2">
          <span className="inline-block px-5 py-2 rounded-full bg-[#edf1f5] text-navy/70 text-[10px] sm:text-[11px] font-bold font-heading tracking-widest uppercase">
            {tag}
          </span>
        </div>
        
      </div>
    </div>
  )
}
