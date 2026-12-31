import { CalendarDays, Mail, MapPin, Smartphone, User } from 'lucide-react'

// lucide-react no longer ships brand icons
function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}

// Text row with a leading icon; renders a link when href is given
function Item({ icon: Icon, href, children }) {
  const content = (
    <>
      <Icon className="mt-[3px] size-4 shrink-0 text-primary-foreground/60" strokeWidth={1.5} aria-hidden="true" />
      <span className="min-w-0 break-words">{children}</span>
    </>
  )
  if (!href) return <p className="flex items-start gap-3">{content}</p>
  const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a href={href} {...external} className="flex w-fit items-start gap-3 transition-colors hover:text-primary-foreground">
      {content}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Service area */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">A DOMICILIO</h3>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-primary-foreground/80">
              <Item icon={User}>Claudia Miranda, estilista</Item>
              <Item icon={MapPin}>Santiago</Item>
              <Item icon={MapPin}>Viña del Mar y Concón</Item>
              <Item icon={MapPin}>San Vicente de Tagua Tagua</Item>
            </div>
          </div>

          {/* Book */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">RESERVAS</h3>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-primary-foreground/80">
              <Item icon={CalendarDays}>Horario flexible, coordinado según tu disponibilidad.</Item>
              <Item icon={Smartphone} href="https://wa.me/56958306982">+56 9 5830 6982</Item>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">CONTACTO</h3>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-primary-foreground/80">
              <Item icon={Mail} href="mailto:studioclaumiranda@gmail.com">studioclaumiranda@gmail.com</Item>
              <Item icon={InstagramIcon} href="https://www.instagram.com/studioclaumiranda/">Instagram</Item>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright + site credit */}
      <div className="border-t border-primary-foreground/10 pb-24 pt-6 md:pb-6">
        <div className="flex flex-col items-center justify-center gap-3 px-6 text-center md:flex-row md:gap-6">
          <p className="text-[10px] tracking-[0.2em] text-primary-foreground/60">
            © 2026 STUDIO CLAU MIRANDA — TODOS LOS DERECHOS RESERVADOS
          </p>
          <span aria-hidden="true" className="hidden h-3 w-px bg-primary-foreground/20 md:block" />
          <a
            href="https://macno.cl"
            target="_blank"
            rel="noopener"
            className="inline-flex shrink-0 items-center gap-2 py-2 text-xs text-primary-foreground/60 transition-colors duration-300 hover:text-white focus-visible:text-white"
          >
            <svg viewBox="0 0 118.98 88.98" fill="currentColor" aria-hidden="true" className="h-3 w-auto">
              <path
                transform="translate(-90.456 -107.832)"
                d="M93.56 182.044v-14.767h29.346v29.534H93.56zM180.092 151.945V107.832h29.346v88.226h-29.346zM123.752 162.385 90.456 129.089l20.786-20.786 66.686 66.686-20.786 20.693z"
              />
            </svg>
            <span>Macno · Web y Google Maps</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
