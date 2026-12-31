export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Service area */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">A DOMICILIO</h3>
            <div className="mt-6 space-y-2 text-sm leading-relaxed text-primary-foreground/80">
              <p>Claudia Miranda, estilista</p>
              <p>Santiago</p>
              <p>Viña del Mar y Concón</p>
              <p>San Vicente de Tagua Tagua</p>
            </div>
          </div>

          {/* Book */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">RESERVAS</h3>
            <div className="mt-6 space-y-2 text-sm leading-relaxed text-primary-foreground/80">
              <p>Horario flexible, coordinado según tu disponibilidad.</p>
              <a
                href="https://wa.me/56958306982"
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-2 hover:text-primary-foreground"
              >
                +56 9 5830 6982
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] tracking-[0.25em] text-primary-foreground/60">CONTACTO</h3>
            <div className="mt-6 space-y-2 text-sm leading-relaxed text-primary-foreground/80">
              <p>studioclaumiranda@gmail.com</p>
              <a
                href="https://www.instagram.com/studioclaumiranda/"
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-2 underline underline-offset-4 hover:text-primary-foreground"
              >
                Instagram
              </a>
            </div>
          </div>

        </div>

        {/* Site credit */}
        <div className="mt-16 flex justify-center">
          <a
            href="https://macno.cl"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 py-2 text-xs text-primary-foreground/60 transition-colors duration-300 hover:text-white focus-visible:text-white"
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

      <div className="bg-background pb-24 pt-6 text-center md:pb-6">
        <p className="text-[10px] tracking-[0.2em] text-foreground/70">
          © 2026 STUDIO CLAU MIRANDA — TODOS LOS DERECHOS RESERVADOS
        </p>
      </div>
    </footer>
  )
}
