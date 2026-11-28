import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Stethoscope, Syringe, Bug, Scissors, HeartPulse, Bone, BedDouble, ClipboardCheck,
  Star, MapPin, Clock, Phone, Menu, X, PawPrint, Heart,
} from "lucide-react";
import heroAsset from "@/assets/hero-veterinaria.png.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veterinaria El Paraíso | La Unión del Cuatro, Jalisco" },
      { name: "description", content: "Consulta, vacunación, desparasitación, estética, cirugía, alimento y hospitalización para tu mascota en La Unión del Cuatro, Jalisco." },
      { property: "og:title", content: "Veterinaria El Paraíso" },
      { property: "og:description", content: "Cuidamos a tu mejor amigo como parte de la familia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "+523334938733";
const PHONE_LABEL = "33 3493 8733";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

const servicios = [
  { icon: Stethoscope, title: "Consulta veterinaria", desc: "Revisión completa y diagnóstico con atención cercana." },
  { icon: Syringe, title: "Vacunación", desc: "Esquemas de vacunas para cachorros, gatitos y adultos." },
  { icon: Bug, title: "Desparasitación", desc: "Protección interna y externa contra parásitos." },
  { icon: Scissors, title: "Estética", desc: "Baño y corte de pelo para que luzca y se sienta bien." },
  { icon: HeartPulse, title: "Cirugía", desc: "Esterilizaciones y cirugías con cuidado y seguridad." },
  { icon: Bone, title: "Alimento", desc: "Alimento de calidad para cada etapa de su vida." },
  { icon: BedDouble, title: "Hospitalización", desc: "Vigilancia y cuidados cuando más lo necesita." },
  { icon: ClipboardCheck, title: "Seguimiento", desc: "Acompañamos su recuperación paso a paso." },
];

const resenas = [
  {
    name: "Denisse Figueroa",
    text: "¡Un doctor y un equipo genial! Cuidaron de mi perrito toda su vida hasta el último suspiro, un placer haber podido coincidir con ellos! 🤎🧸",
  },
  {
    name: "Susana Guerrero",
    text: "Es mi veterinario de confianza. Ha hecho curaciones, cirugías, esterilizaciones hasta cortes de pelo. Todo el personal es muy amable, a pesar de las jornadas tan pesadas que tienen, las veces que he ido a tratamiento siempre recuerdan a su paciente y preguntan por él contestando todas tus dudas. Hace poco tuve la experiencia de que esterilizaron a mi conejo, incluso ellos me recomendaban que por lo riesgoso de la cirugía no lo hiciera y aún así, confié en ellos. Calabacita salió exitosamente bien y su recuperación fue inmediata, el costo ($450) de la esterilización también era parte de su tratamiento. Él está sano y ya puede convivir con su hermana otra vez.",
  },
];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={i < n ? "size-5 fill-accent text-accent" : "size-5 text-border"} aria-hidden="true" />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-2 font-semibold uppercase tracking-widest text-secondary">{kicker}</p>
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#inicio" className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
          <span className="grid size-9 place-items-center rounded-full bg-secondary text-secondary-foreground">
            <PawPrint className="size-5" />
          </span>
          El Paraíso
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-semibold text-foreground/80 transition-colors hover:text-secondary">{l.label}</a>
            </li>
          ))}
        </ul>
        <button
          className="grid size-10 place-items-center rounded-full md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="grid gap-1 border-t border-border bg-background px-4 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 font-semibold hover:bg-muted">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      <section id="inicio" className="relative flex min-h-svh items-center overflow-hidden">
        <img src={heroAsset.url} alt="Fachada de Veterinaria El Paraíso en C. Aldama 27" fetchPriority="high" decoding="async" width={560} height={411} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-16">
          <div className="max-w-xl text-primary-foreground">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-background/20 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
              <Star className="size-4 fill-accent text-accent" /> 4.8 en Google Maps
            </span>
            <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl">Veterinaria El Paraíso</h1>
            <p className="mt-4 text-xl opacity-90 sm:text-2xl">Cuidamos a tu mejor amigo como parte de la familia</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90">
                <a href="#contacto">Agenda tu cita</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-primary-foreground/60 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <a href={`tel:${PHONE}`}><Phone /> Llámanos</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Servicios" title="Todo lo que tu mascota necesita" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicios.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 80}>
                <article className="h-full rounded-3xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-sky text-secondary">
                    <s.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="bg-muted px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="mb-2 font-semibold uppercase tracking-widest text-secondary">Nosotros</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Un equipo que cuida con el corazón</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              En Veterinaria El Paraíso creemos que cada mascota es parte de la familia. Por eso te atendemos con paciencia,
              te explicamos cada paso y recordamos a cada uno de nuestros pacientes por su nombre.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Desde la primera vacuna hasta los cuidados de su vejez, acompañamos a perros, gatos y otras especies con
              atención honesta y cercana aquí en La Unión del Cuatro.
            </p>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            {[
              { k: "4.8★", v: "en Google Maps" },
              { k: "7 días", v: "a la semana" },
              { k: "8", v: "servicios integrales" },
              { k: "100%", v: "cariño y compromiso" },
            ].map((x) => (
              <div key={x.v} className="rounded-3xl bg-card p-6 text-center shadow-soft">
                <p className="font-display text-3xl font-bold text-primary">{x.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{x.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="resenas" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <SectionTitle kicker="Reseñas" title="Lo que dicen las familias" />
          <Reveal className="mb-10 flex items-center justify-center gap-3">
            <Stars />
            <span className="font-display text-2xl font-semibold">4.8 / 5</span>
            <span className="text-muted-foreground">en Google Maps</span>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {resenas.map((r, i) => (
              <Reveal key={r.name} delay={i * 120}>
                <figure className="h-full rounded-3xl border border-border bg-card p-7 shadow-soft">
                  <Stars />
                  <blockquote className="mt-4 leading-relaxed text-foreground/85">“{r.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 font-semibold">
                    <span className="grid size-10 place-items-center rounded-full bg-primary font-display text-primary-foreground">{r.name.charAt(0)}</span>
                    {r.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="ubicacion" className="bg-sky px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Ubicación" title="Visítanos" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <Reveal className="grid gap-4">
              <div className="flex gap-4 rounded-3xl bg-card p-6">
                <MapPin className="size-6 shrink-0 text-secondary" />
                <div className="min-w-0"><h3 className="font-display font-semibold">Dirección</h3><p className="text-muted-foreground">C. Aldama 27, 45654 La Unión del Cuatro, Jalisco, México</p></div>
              </div>
              <div className="flex gap-4 rounded-3xl bg-card p-6">
                <Clock className="size-6 shrink-0 text-secondary" />
                <div className="min-w-0">
                  <h3 className="font-display font-semibold">Horario</h3>
                  <p className="text-muted-foreground">Lunes a sábado: 10:00 am – 9:00 pm</p>
                  <p className="text-muted-foreground">Domingo: 10:00 am – 2:00 pm</p>
                </div>
              </div>
              <a href={`tel:${PHONE}`} className="flex gap-4 rounded-3xl bg-card p-6 transition-colors hover:bg-card/80">
                <Phone className="size-6 shrink-0 text-secondary" />
                <div className="min-w-0"><h3 className="font-display font-semibold">Teléfono</h3><p className="text-muted-foreground">{PHONE_LABEL}</p></div>
              </a>
            </Reveal>
            <Reveal delay={120}>
              <iframe
                title="Mapa de Veterinaria El Paraíso"
                src="https://www.google.com/maps?q=C.+Aldama+27,+45654+La+Uni%C3%B3n+del+Cuatro,+Jalisco,+M%C3%A9xico&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-3xl border-0 shadow-soft lg:h-full lg:min-h-96"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contacto" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionTitle kicker="Contacto" title="Agenda tu cita" />
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>

<footer>
  <div className="bg-primary px-4 py-10 text-primary-foreground">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
      <p className="flex items-center gap-2 font-display text-lg font-semibold"><PawPrint className="size-5" /> Veterinaria El Paraíso</p>
      <p className="text-sm opacity-80">C. Aldama 27, La Unión del Cuatro, Jalisco · {PHONE_LABEL}</p>
      <p className="flex items-center gap-1 text-sm opacity-80">Hecho con <Heart className="size-4 fill-current" /> © {new Date().getFullYear()}</p>
    </div>
  </div>

  <div className="bg-gray-900 px-4 py-8 text-white">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right">
      <img
        src="/cucei-logo.webp"
        alt="Logo CUCEI"
        className="h-20 w-auto rounded-md bg-white p-1"
      />
      <div className="space-y-1 text-sm">
        <p><b>Alumno:</b> Karen Itzell Sanchez Rodriguez</p>
        <p><b>Materia:</b> Desarrollo de Aplicaciones Web en la Nube y Móviles</p>
        <p><b>Profesor:</b> Zeus Emanuel Gutierrez Cobian</p>
        <p><b>Calendario:</b> Ciclo 2026B</p>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
}
