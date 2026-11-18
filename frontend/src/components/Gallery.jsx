import { galleryData } from '../data/siteData'
import { Reveal } from '../hooks/useReveal'

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="max-w-3xl mb-12">
          <Reveal>
            <span className="text-green text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase font-heading">
              {galleryData.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-2 text-3xl md:text-[2.5rem] font-medium text-navy leading-tight font-heading">
              {galleryData.sectionTitle}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-navy/60 text-[14px] md:text-[15px] leading-[1.7] max-w-xl font-body">
              {galleryData.sectionSubtitle}
            </p>
          </Reveal>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {galleryData.photos.map((photo, i) => (
            <Reveal key={photo.id} delay={100 + (i % 3) * 100}>
              <div className="break-inside-avoid overflow-hidden rounded-[20px] group relative shadow-sm hover:shadow-xl transition-all duration-500">
                <img
                  src={`${import.meta.env.BASE_URL}${photo.url}`}
                  alt={photo.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Overlay sutil */}
                <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <span className="text-white font-medium font-body translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {photo.alt}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
