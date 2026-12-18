import Image from 'next/image'
import {
  CarFront,
  Coffee,
  MapPin,
  Snowflake,
  Trees,
  Wifi,
  Wind,
} from 'lucide-react'

const whatsapp = 'https://wa.me/50600000000?text=Hola%2C%20quisiera%20consultar%20disponibilidad%20en%20Brisa%20del%20Valle'
const airbnb = 'https://www.airbnb.com/'
const mapLocation = 'Santa Elena, Monteverde, Puntarenas, Costa Rica'
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLocation)}`
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&t=&z=13&ie=UTF8&iwloc=&output=embed`

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.768.967-.941 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.884-.79-1.48-1.765-1.653-2.062-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.173.198-.297.298-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12.004 2a9.87 9.87 0 0 0-8.56 14.8L2 22l5.34-1.4A9.98 9.98 0 0 0 22 11.996 10 10 0 0 0 12.004 2zm0 18.167a8.2 8.2 0 0 1-4.177-1.14l-.3-.18-3.168.83.846-3.09-.196-.317A8.18 8.18 0 1 1 12.004 20.167z"/>
    </svg>
  )
}

const amenities = [
  { icon: Wifi, label: 'Wi-Fi de alta velocidad' },
  { icon: Trees, label: 'Jacuzzi entre jardines' },
  { icon: Coffee, label: 'Cocina equipada' },
  { icon: CarFront, label: 'Parqueo privado' },
  { icon: Snowflake, label: 'Ventilación natural' },
]

function BookingLink({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={airbnb} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Brisa del Valle, inicio">
          <span className="wordmark-mark"><Wind size={18} strokeWidth={1.4} /></span>
          <span>Brisa <i>del Valle</i></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#espacio">El Espacio</a>
          <a href="#unidades">Unidades y Amenidades</a>
          <a href="#ubicacion">Ubicación y Reglas</a>
        </nav>
        <a className="nav-book" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar</a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <Image className="hero-image" src="/brisa-hero.png" alt="Villa de madera rodeada por el bosque nuboso de Costa Rica" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-place"><MapPin size={15} /> Monteverde · Costa Rica</p>
          <h1 id="hero-title">Un lugar para<br />volver a <i>respirar.</i></h1>
          <p className="hero-copy">Entre la niebla del bosque y el murmullo de las hojas, el tiempo encuentra otro ritmo.</p>
          <div className="hero-actions">
            <BookingLink className="button button-light">Reservar en Airbnb / Booking</BookingLink>
            <a className="button button-glass" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> Consultar por WhatsApp</a>
          </div>
        </div>
        <div className="hero-caption"><span>Refugio &amp; Villas</span><span>10°18&apos;N · 84°49&apos;W</span></div>
        <a className="scroll-cue" href="#espacio" aria-label="Desplazarse a El Espacio"><span>El Espacio</span></a>
      </section>

      <section className="space-section section-wrap" id="espacio">
        <div className="space-copy">
          <p className="eyebrow">La vida, sin prisa</p>
          <h2>El bosque marca<br />el <i>ritmo.</i></h2>
          <p className="body-copy">Refugio &amp; Villas Brisa del Valle nació de una idea sencilla: abrir una ventana al paisaje y dejar que lo demás ocurra. Aquí, cada mañana llega con neblina, café recién hecho y el canto lejano de las aves.</p>
          <p className="body-copy">Dos espacios íntimos, materiales nobles y una vista que cambia con la luz. Un punto de partida para explorar Monteverde; y un buen motivo para quedarse un poco más.</p>
          <a className="text-link" href="#unidades">Conoce nuestros espacios </a>
        </div>
        <div className="gallery" aria-label="Galería de espacios de Brisa del Valle">
          <figure className="gallery-main">
            <Image src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1100&q=85" alt="Cabaña de madera rodeada de árboles" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>Una pausa entre árboles</figcaption>
          </figure>
          <figure className="gallery-small gallery-top">
            <Image src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=700&q=85" alt="Interior acogedor de una habitación de montaña" fill sizes="(max-width: 760px) 48vw, 25vw" />
          </figure>
          <figure className="gallery-small gallery-bottom">
            <Image src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=85" alt="Terraza de cabaña con vista a la naturaleza" fill sizes="(max-width: 760px) 48vw, 25vw" />
          </figure>
          <p className="demo-note">Imágenes y datos con fines demostrativos.</p>
        </div>
      </section>

      <section className="stays-section" id="unidades">
        <div className="section-wrap stays-inner">
          <div className="section-heading">
            <div><p className="eyebrow">Descansa a tu manera</p><h2>Dos formas de<br /><i>sentirse lejos.</i></h2></div>
            <p className="heading-note">Espacios privados, pensados para bajar el volumen y volver a lo esencial.</p>
          </div>
          <div className="stay-grid">
            <article className="stay-card">
              <div className="stay-photo"><Image src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1100&q=85" alt="Villa de madera en un claro del bosque" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
              <div className="stay-info"><div><p className="stay-type">Villa privada · 2–4 huéspedes</p><h3>Villa Mirador</h3></div><p className="stay-description">Ventanas abiertas al valle, terraza amplia y una bañera exterior para mirar cómo cae la tarde.</p>
                <div className="stay-bottom"><span className="price">Desde <strong>$140</strong> / noche</span><BookingLink className="text-link">Ver en Airbnb</BookingLink></div>
              </div>
            </article>
            <article className="stay-card">
              <div className="stay-photo"><Image src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1100&q=85" alt="Cabaña íntima de madera entre el follaje" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
              <div className="stay-info"><div><p className="stay-type">Cabaña privada · 1–2 huéspedes</p><h3>Cabaña del Bosque</h3></div><p className="stay-description">Un refugio sereno, cálido y sencillo. El rincón perfecto para dos y para no mirar el reloj.</p>
                <div className="stay-bottom"><span className="price">Desde <strong>$140</strong> / noche</span><BookingLink className="text-link">Ver en Booking</BookingLink></div>
              </div>
            </article>
          </div>
          <div className="amenities-row"><p className="amenities-title">Lo esencial, bien pensado</p><div className="amenities-list">{amenities.map(({ icon: Icon, label }) => <span className="amenity" key={label}><Icon size={17} strokeWidth={1.6} />{label}</span>)}</div></div>
        </div>
      </section>

      <section className="visit-section section-wrap" id="ubicacion">
        <div className="visit-intro"><p className="eyebrow">Un rincón de Monteverde</p><h2>Donde el camino<br />se vuelve <i>verde.</i></h2><p className="body-copy">Santa Elena, Monteverde, Puntarenas, Costa Rica. En las montañas, cerca de senderos, reservas naturales y pequeños cafés de la zona.</p><a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a></div>
        <div className="map-card">
          <iframe
            className="w-full"
            title="Mapa de Santa Elena, Monteverde, Puntarenas, Costa Rica"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="visit-details">
          <div className="detail-block"><p className="eyebrow">Horarios</p><p><strong>Check-in</strong><span>3:00 p. m.</span></p><p><strong>Check-out</strong><span>11:00 a. m.</span></p></div>
          <div className="detail-block"><p className="eyebrow">Para cuidar el lugar</p><p><strong>No fumar</strong><span>En espacios interiores</span></p><p><strong>Mascotas</strong><span>Consultar antes de reservar</span></p><p><strong>Descanso</strong><span>Silencio de 10 p. m. a 7 a. m.</span></p></div>
          <div className="contact-block"><p className="eyebrow">Hablemos</p><p>¿Tienes una pregunta antes de venir?</p><a className="text-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a></div>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#inicio"><span className="wordmark-mark"><Wind size={18} strokeWidth={1.4} /></span><span>Brisa <i>del Valle</i></span></a><p>Una estancia para volver a lo esencial.</p><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={17} /></a></div><small>Demo ilustrativa de diseño web one-page · 2026</small></footer>
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Consultar por WhatsApp"><WhatsAppIcon size={25} /></a>
    </main>
  )
}
