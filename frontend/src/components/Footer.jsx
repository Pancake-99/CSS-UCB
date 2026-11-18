import { footerData, socialLinks } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'
import InstagramIcon from './InstagramIcon'

//footer con animaciones sutiles de scroll reveal
export default function Footer() {
  return (
    <footer className="bg-[#141B2A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/*fila principal de información y enlaces*/}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-16">
          
          {/*columna izquierda identidad y descripción*/}
          <Reveal>
            <div className="max-w-[400px]">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-white font-medium font-body text-[15px]">
                  {footerData.brandPrefix}
                  <span className="text-green font-bold">
                    {footerData.brandHighlight}{footerData.brandSuffix}
                  </span>
                </span>
              </div>
              <p className="text-white/40 text-[13px] leading-[1.8] font-body font-light">
                {footerData.description}
              </p>
              {/*instagram del capítulo*/}
              <a
                href={socialLinks.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${socialLinks.instagram.label} ${socialLinks.instagram.handle}`}
                className="group mt-6 inline-flex items-center gap-3 text-white/40 hover:text-green transition-colors duration-300"
              >
                <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-green group-hover:bg-green group-hover:text-navy">
                  <InstagramIcon size={16} />
                </span>
                <span className="text-[13px] font-body font-light">
                  {socialLinks.instagram.handle}
                </span>
              </a>
            </div>
          </Reveal>

          {/*columna derecha recursos ieee*/}
          <Reveal delay={150}>
            <div>
              <h4 className="text-white font-medium font-body text-[15px] mb-4">
                {footerData.resourcesTitle}
              </h4>
              <ul className="space-y-2.5">
                {footerData.links.map((link, i) => (
                  <li key={i}>
                    <a 
                      href={link.href} 
                      className="text-white/40 hover:text-green text-[13px] font-body font-light transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          
        </div>

        {/*separador horizontal*/}
        <div className="w-full h-px bg-white/5 mb-8" />

        {/*fila inferior de copyright y afiliación*/}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-[12px] font-body font-light">
            {footerData.copyright}
          </p>
          <p className="text-white/30 text-[12px] font-body font-light">
            {footerData.affiliationText}
            <span className="text-green font-medium">
              {footerData.affiliationHighlight}
            </span>
            {footerData.affiliationSuffix && (
              <>
                {footerData.affiliationSuffix}
                <a 
                  href={footerData.affiliationLinkHref} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green hover:text-green-light transition-colors font-medium"
                >
                  {footerData.affiliationLinkText}
                </a>
              </>
            )}
          </p>
        </div>

      </div>
    </footer>
  )
}
