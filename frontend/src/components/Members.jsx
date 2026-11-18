import { Mail, Phone } from 'lucide-react'
import { membersData } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'

//sección de miembros con animaciones de scroll reveal
export default function Members() {
  return (
    <section id="miembros" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/*encabezado con cascada*/}
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-green text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase font-heading">
              {membersData.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-2 text-3xl md:text-[2.5rem] font-medium text-navy leading-tight font-heading">
              {membersData.sectionTitle}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-navy/60 text-[14px] md:text-[15px] leading-[1.8] max-w-[85%] font-body font-light">
              {membersData.sectionSubtitle}
            </p>
          </Reveal>
        </div>

        {/*grupos de miembros*/}
        <div className="space-y-20">
          {membersData.groups.map((group, index) => {
            const isSpecialLayout = group.members.length === 5

            return (
              <div key={index} className="w-full">
                
                {/*título de grupo*/}
                <Reveal>
                  <h3 className="text-[22px] md:text-[26px] font-normal text-navy font-heading">
                    {group.groupName}
                  </h3>
                  <div className="w-full h-px bg-green/40 mt-3 mb-10" />
                </Reveal>

                {/*grid dinámico de miembros*/}
                {isSpecialLayout ? (
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {group.members.slice(0, 2).map((member, i) => (
                        <Reveal key={`top-${i}`} delay={100 + i * 120}>
                          <MemberCard {...member} />
                        </Reveal>
                      ))}
                    </div>
                    <div className="w-full border-t border-dashed border-green/30 my-10" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {group.members.slice(2, 5).map((member, i) => (
                        <Reveal key={`bot-${i}`} delay={100 + i * 120}>
                          <MemberCard {...member} />
                        </Reveal>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {group.members.map((member, i) => (
                      <Reveal key={i} delay={100 + i * 120}>
                        <MemberCard {...member} />
                      </Reveal>
                    ))}
                  </div>
                )}
                
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

function MemberCard({ name, role, description, image, socials }) {
  return (
    <div className="group relative rounded-[32px] overflow-hidden bg-navy aspect-[4/5] md:aspect-[3/4] max-h-[460px] shadow-[0_8px_30px_rgba(31,42,68,0.06)] flex flex-col justify-end transform transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(31,42,68,0.12)]">
      
      {/*background image*/}
      <img 
        src={image?.startsWith('http') ? image : `${import.meta.env.BASE_URL}${image?.startsWith('/') ? image.slice(1) : image}`} 
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      
      {/*dark overlay gradient (from bottom)*/}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black via-black/80 to-transparent transition-all duration-300 group-hover:h-[75%]" />
      
      {/*card content*/}
      <div className="relative p-7 md:p-8 z-10 flex flex-col mt-auto">
        <h4 className="text-white font-heading font-normal tracking-[0.1em] text-[15px] md:text-[17px] uppercase mb-1.5 drop-shadow-md">
          {name}
        </h4>
        
        <p className="text-green text-[12px] md:text-[13px] font-heading font-medium tracking-wide mb-4 drop-shadow-sm">
          {role}
        </p>
        
        <p className="text-white/70 font-body text-[11px] leading-[1.7] font-light max-w-[90%] mb-4">
          {description}
        </p>
        
        {/*social icons (footer right)*/}
        <div className="flex justify-end gap-2.5">
          {socials?.email && socials.email !== '#' && (
            <a 
              href={`mailto:${socials.email}`} 
              className="w-8 h-8 rounded-full bg-green flex items-center justify-center text-navy transition-transform duration-300 hover:scale-110 hover:bg-green-light shadow-[0_4px_12px_rgba(111,175,143,0.3)]"
              aria-label={`Email ${name}`}
            >
              <Mail size={15} strokeWidth={2.5} />
            </a>
          )}
          {socials?.phone && socials.phone !== '#' && (
            <a 
              href={`https://api.whatsapp.com/send?phone=${socials.phone.replace(/\+/g, '').replace(/\s/g, '')}`} 
              className="w-8 h-8 rounded-full bg-green flex items-center justify-center text-navy transition-transform duration-300 hover:scale-110 hover:bg-green-light shadow-[0_4px_12px_rgba(111,175,143,0.3)]"
              aria-label={`Teléfono de ${name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={15} strokeWidth={2.5} />
            </a>
          )}
        </div>
      </div>

    </div>
  )
}
