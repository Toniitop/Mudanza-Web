import React, { useEffect, useState } from "react";
import emailjs from "emailjs-com";
import mudanzaImg from "./assets/imgmudanza.png";
import miniLogo from "./assets/minilogo.png";

// ————————————————————————————————————————————
// Landing page para servicio de mudanzas (single-file)
// Stack: React + TailwindCSS
// ➜ Sustituye los PLACEHOLDERS (TEL, WHATSAPP, EMAIL, MARCA, CIUDAD)
// ➜ Copia este componente como App.jsx (o página principal) en tu proyecto
// ————————————————————————————————————————————

export default function LandingMudanzas() {
  // ✦ Ajusta estos datos de negocio
  const BRAND = "DS & M | Portes y Mudanzas"; // Nombre comercial
  const CITY = "Lucena"; // Ámbito principal
  const TEL = "+34 651 371 985"; // Teléfono de contacto visible
  const TEL_LINK = "+34651371985"; // Teléfono con prefijo país sin espacios
  const WHATS = "34651371985"; // Número para WhatsApp (sin +)
  const EMAIL = "dsymmudanzas@gmail.com"; // Email de contacto

  useEffect(() => {
    document.title = `${BRAND} · Mudanzas rápidas y seguras en ${CITY}`;
    const metaDesc = document.querySelector('meta[name="description"]') || document.createElement("meta");
    metaDesc.name = "description";
    metaDesc.content = `${BRAND} ofrece mudanzas locales en ${CITY}: presupuesto en 1 hora, precio cerrado, personal profesional y seguro de mercancía.`;
    document.head.appendChild(metaDesc);

    // JSON-LD LocalBusiness básico (SEO)
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MovingCompany",
      name: BRAND,
      areaServed: CITY,
      url: window.location.origin,
      telephone: TEL,
      email: EMAIL,
      priceRange: "€€",
      sameAs: [
        // Rellena si hay redes
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: CITY,
        addressCountry: "ES",
      },
    });
    document.head.appendChild(ld);
    return () => {
      if (ld && ld.remove) ld.remove();
    };
  }, []);

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setSending(true);

    // 👇 HONEYPOT: si el bot rellena este campo oculto, cortamos el envío
    if (e.target.extra_field?.value) {
      setSending(false);
      return; // No hacemos nada, ignoramos el envío
    }

    try {
      // 👇 Rellena con TUS IDs de EmailJS
      const SERVICE_ID = "service_5u5u3wo";
      const TEMPLATE_ID = "template_nmxtbfs";
      const PUBLIC_KEY = "ODcCUsRAIy0tjE_ek";

      const res = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,   // el <form> completo
        PUBLIC_KEY
      );

      // EmailJS devuelve { status: 200, text: "OK" } si va bien
      if (res.status === 200) {
        setSent(true);
        e.target.reset();
      } else {
        throw new Error(res.text || "Fallo al enviar con EmailJS");
      }
    } catch (err) {
      console.error(err);
      alert("Hubo un problema al enviar el formulario. Inténtalo de nuevo en unos minutos.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <Header brand={BRAND} tel={TEL} telLink={TEL_LINK} whats={WHATS} />
      <Hero brand={BRAND} city={CITY} tel={TEL} telLink={TEL_LINK} whats={WHATS} />
      <TrustBar />
      <Benefits />
      <Services />
      <Pricing />
      <Coverage city={CITY} />
      <FAQ />
      <Contact onSubmit={onSubmit} sending={sending} sent={sent} email={EMAIL} />
      <Footer brand={BRAND} tel={TEL} email={EMAIL} />
      <MobileStickyCTA telLink={TEL_LINK} whats={WHATS} />
    </div>
  );
}

// ————————————————————————————————————————————
// Header con menú hamburguesa (mobile)
// ————————————————————————————————————————————
function Header({ brand, tel, telLink, whats }) {
  const [open, setOpen] = React.useState(false);

  // Cerrar al pasar a >= md
  React.useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768 && open) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  // Cerrar con ESC
  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Marca */}
        <a href="#top" className="flex items-center gap-2 font-semibold text-slate-900">
          <LogoIcon className="w-20 h-10" />
        </a>

        {/* Navegación desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#servicios" className="hover:text-blue-600 focus:text-blue-600 active:text-blue-700">Servicios</a>
          <a href="#precios" className="hover:text-blue-600 focus:text-blue-600 active:text-blue-700">Precios</a>
          <a href="#zonas" className="hover:text-blue-600 focus:text-blue-600 active:text-blue-700">Zonas</a>
          <a href="#faq" className="hover:text-blue-600 focus:text-blue-600 active:text-blue-700">FAQ</a>
          <a href="#contacto" className="hover:text-blue-600 focus:text-blue-600 active:text-blue-700">Contacto</a>
        </nav>

        {/* CTA desktop */}
        <div className="hidden sm:flex items-center gap-3">
          <a href={`tel:${telLink}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
            <PhoneIcon className="w-4 h-4" /> {tel}
          </a>
          <a href={`https://wa.me/${whats}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-3 py-2 text-sm hover:bg-emerald-700">
            <WhatsIcon className="w-4 h-4" /> WhatsApp
          </a>
        </div>

        {/* Botón hamburguesa (solo mobile) */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 hover:bg-slate-50"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open ? "true" : "false"}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Panel móvil */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden border-t border-slate-200 bg-white/90 backdrop-blur transition-[max-height,opacity] duration-300 ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="px-4 sm:px-6 lg:px-8 py-4">
          <ul className="space-y-2 text-sm">
            {[
              { href: "#servicios", label: "Servicios" },
              { href: "#precios", label: "Precios" },
              { href: "#zonas", label: "Zonas" },
              { href: "#faq", label: "FAQ" },
              { href: "#contacto", label: "Contacto" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-600 focus:text-blue-600 active:text-blue-700"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTAs también en mobile */}
          <div className="mt-4 grid grid-cols-1 xs:grid-cols-2 gap-3">
            <a href={`tel:${telLink}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-medium">
              <PhoneIcon className="w-5 h-5" /> Llamar
            </a>
            <a href={`https://wa.me/${whats}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white py-2.5 text-sm font-medium">
              <WhatsIcon className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}


// ————————————————————————————————————————————
// Hero
function Hero({ brand, city, tel, telLink, whats }) {
  return (
    <section className="relative overflow-hidden" id="top">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-200 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-sky-200 rounded-full blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200">
            <ShieldIcon className="w-3.5 h-3.5" /> Seguro básico incluido
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-tight">
            {brand}: mudanzas rápidas y seguras en {city}
          </h1>
          <p className="mt-4 text-slate-600 text-lg max-w-xl">
            Presupuesto en 1 hora. Precio cerrado. Equipo profesional con materiales de protección. Disponibles fines de semana.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#contacto" className="inline-flex justify-center items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3 font-medium hover:bg-blue-700">
              <BoltIcon className="w-5 h-5" /> Pedir presupuesto
            </a>
            <a href={`tel:${telLink}`} className="inline-flex justify-center items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50">
              <PhoneIcon className="w-5 h-5" /> Llamar ahora ({tel})
            </a>
          </div>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4" /> Presupuesto sin compromiso</li>
            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4" /> Montaje y desmontaje</li>
            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4" /> Materiales incluidos</li>
            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4" /> Cubre ciudad y alrededores</li>
          </ul>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl bg-white shadow-xl border border-slate-200 p-4 flex items-center justify-center">
            <img
              src={mudanzaImg}
              alt="Mudanza rápida y segura"
              className="w-full h-full object-cover rounded-xl">
            </img>
            <IllustrationTruck className="w-full h-full" />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white shadow-lg rounded-xl border border-slate-200 p-3 text-sm">
            <div className="flex items-center gap-3">
              <ClockIcon className="w-4 h-4" /> Respuesta media: <strong> <span className="ml-1">&lt; 1 hora</span></strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Trust bar
function TrustBar() {
  const items = [
    { label: "Precio cerrado", icon: TagIcon },
    { label: "Equipo propio", icon: UsersIcon },
    { label: "Protección de muebles", icon: BoxIcon },
    { label: "Puntualidad", icon: ClockIcon },
  ];
  return (
    <div className="bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((it) => (
          <div key={it.label} className="flex items-center justify-center gap-2 text-sm">
            <it.icon className="w-4 h-4" /> {it.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ————————————————————————————————————————————
// Benefits
function Benefits() {
  const benefits = [
    {
      title: "Presupuesto en 1 hora",
      desc: "Nos cuentas origen/destino y volumen aproximado y te enviamos un precio claro sin letra pequeña.",
      icon: BoltIcon,
    },
    {
      title: "Materiales incluidos",
      desc: "Mantas, film, cajas y protección de colchones para que todo llegue perfecto.",
      icon: ShieldIcon,
    },
    {
      title: "Montaje y desmontaje",
      desc: "Armarios, camas y muebles. Llevamos herramientas y dejamos todo colocado.",
      icon: WrenchIcon,
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16" id="servicios">
      <div className="grid lg:grid-cols-3 gap-6">
        {benefits.map((b) => (
          <div key={b.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <b.icon className="w-6 h-6" />
            <h3 className="mt-3 text-lg font-semibold">{b.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Services grid
function Services() {
  const services = [
    { title: "Pisos y casas", desc: "De 1 a 5 habitaciones. Embalaje y protección incluida.", icon: HomeIcon },
    { title: "Oficinas y locales", desc: "Traslado coordinado para minimizar paradas.", icon: BuildingIcon },
    { title: "Trasteros y mini mudanzas", desc: "Perfecto para estudiantes o traslados pequeños.", icon: BoxIcon },
    { title: "Transporte por horas", desc: "Vehículo + operarios por horas a precio fijo.", icon: ClockIcon },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold">¿Qué hacemos?</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl border border-slate-200 p-5">
            <s.icon className="w-6 h-6" />
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Pricing teaser
function Pricing() {
  const plans = [
    { name: "Mini", price: "desde 79€", features: ["Furgón + 1 operario", "2 horas", "Ideal trasteros"], tag: "Popular" },
    { name: "Piso", price: "desde 249€", features: ["Equipo 2-3 operarios", "Protección completa", "Montaje incluido"], tag: "Mejor relación" },
    { name: "Oficina", price: "a medida", features: ["Visita previa", "Planificación", "Seguro ampliado"], tag: "B2B" },
  ];
  return (
    <section id="precios" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-2xl font-bold">Tarifas orientativas</h2>
      <p className="mt-2 text-slate-600">Solicita tu presupuesto cerrado según volumen, accesos y distancia.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="text-xs inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-200">{p.tag}</div>
            <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
            <div className="mt-1 text-3xl font-extrabold">{p.price}</div>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 mt-0.5" /> {f}
                </li>
              ))}
            </ul>
            <a href="#contacto" className="mt-4 inline-flex items-center justify-center w-full rounded-xl bg-blue-600 text-white py-2.5 font-medium hover:bg-blue-700">Pedir presupuesto</a>
          </div>
        ))}
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Coverage
function Coverage({ city }) {
  const zonas = [
    "Centro",
    "Norte",
    "Sur",
    "Este",
    "Oeste",
    "Pueblos cercanos (consúltanos)",
  ];
  return (
    <section id="zonas" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-2xl font-bold">Zona de servicio en {city}</h2>
        <p className="mt-2 text-slate-600 text-sm">Trabajamos en toda la ciudad y alrededores. Para largas distancias, pide presupuesto sin compromiso.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {zonas.map((z) => (
            <span key={z} className="text-xs bg-slate-100 border border-slate-200 text-slate-700 px-2 py-1 rounded-full">{z}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// FAQ
function FAQ() {
  const faqs = [
    {
      q: "¿Cómo calculáis el precio?",
      a: "Según volumen aproximado, accesos (ascensor, altura, zona de carga) y distancia. Te damos un precio cerrado antes de empezar.",
    },
    {
      q: "¿Incluye materiales?",
      a: "Sí: mantas, film y protección de colchones. Cajas a demanda.",
    },
    {
      q: "¿Hacéis montaje y desmontaje?",
      a: "Sí, llevamos herramientas y dejamos los muebles montados donde nos indiques.",
    },
    {
      q: "¿Trabajáis fines de semana?",
      a: "Sí, según disponibilidad. Consúltanos con antelación.",
    },
    {
      q: "¿Tenéis seguro?",
      a: "Contamos con seguro básico de mercancías. Consulta ampliaciones disponibles.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        {faqs.map((f) => (
          <details key={f.q} className="bg-white rounded-2xl border border-slate-200 p-4 open:shadow-sm">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2 text-sm text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Contact form
function Contact({ onSubmit, sending, sent, email }) {
  // Hoy como mínimo para la fecha
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Lado izquierdo: copy */}
        <div>
          <h2 className="text-2xl font-bold">Pide tu presupuesto</h2>
          <p className="mt-2 text-slate-600">
            Cuéntanos origen, destino y volumen aproximado. Te respondemos en menos de una hora.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-700 border border-emerald-200">
            <ClockIcon className="w-4 h-4" />
            Respuesta media &lt; 1 hora
          </div>

          <ul className="mt-6 space-y-2 text-sm text-slate-700">
            <li className="flex items-center gap-2"><MailIcon className="w-4 h-4" /> {email}</li>
            <li className="flex items-center gap-2"><InfoIcon className="w-4 h-4" /> Horario habitual: 9:00–20:00 (L–S)</li>
          </ul>
        </div>

        {/* Formulario */}
        <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Nombre */}
            <div>
              <label className="text-sm font-medium">Nombre <span className="text-rose-500">*</span></label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <UsersIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  name="nombre"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Teléfono */}
            <div>
              <label className="text-sm font-medium">Teléfono <span className="text-rose-500">*</span></label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <PhoneIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  type="tel"
                  name="telefono"
                  required
                  inputMode="tel"
                  pattern="^[0-9+\s()-]{6,}$"
                  placeholder="+34 6XX XXX XXX"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email <span className="text-rose-500">*</span></label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <MailIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="tu@correo.com"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Origen */}
            <div>
              <label className="text-sm font-medium">Origen <span className="text-rose-500">*</span></label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <HomeIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  name="origen"
                  required
                  placeholder="Dirección o barrio de origen"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Destino */}
            <div>
              <label className="text-sm font-medium">Destino <span className="text-rose-500">*</span></label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <BuildingIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  name="destino"
                  required
                  placeholder="Dirección o barrio de destino"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Tamaño */}
            <div>
              <label className="text-sm font-medium">Tamaño</label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <TagIcon className="w-4 h-4 text-slate-400" />
                </span>
                <select
                  name="tamano"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  <option>Poco (10–20 cajas)</option>
                  <option>Medio (1–2 hab)</option>
                  <option>Grande (3+ hab)</option>
                </select>
              </div>
            </div>

            {/* Fecha */}
            <div>
              <label className="text-sm font-medium">Fecha estimada</label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                  <ClockIcon className="w-4 h-4 text-slate-400" />
                </span>
                <input
                  type="date"
                  name="fecha"
                  min={today}
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            {/* Mensaje */}
            <div className="sm:col-span-2">
              <label className="text-sm font-medium">Mensaje</label>
              <div className="mt-1 relative">
                <span className="pointer-events-none absolute left-3 top-3">
                  <InfoIcon className="w-4 h-4 text-slate-400" />
                </span>
                <textarea
                  name="mensaje"
                  rows={4}
                  placeholder="¿Ascensor? ¿Piso alto? ¿Zonas de carga? ¿Franja horaria preferida?"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                ></textarea>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Cuantos más detalles, más preciso será el presupuesto.
              </p>
            </div>
          </div>

          {/* Hidden fields */}
          <input type="hidden" name="page_url" value={typeof window !== "undefined" ? window.location.href : ""} />
          <input type="text" name="extra_field" className="hidden" tabIndex="-1" autoComplete="off" />

          {/* Consentimiento */}
          <div className="mt-4 flex items-start gap-2">
            <input id="consent" type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300" />
            <label htmlFor="consent" className="text-xs text-slate-600">
              He leído y acepto la <a href="#" className="underline hover:text-blue-600">Política de Privacidad</a>.
            </label>
          </div>

          {/* Botón */}
          <div className="mt-4 flex flex-col sm:flex-row sm:justify-end">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3 font-medium hover:bg-blue-700 disabled:opacity-60 transition w-full sm:w-auto"
            >
              {sending ? <SpinnerIcon className="w-4 h-4 animate-spin" /> : <SendIcon className="w-4 h-4" />}
              {sending ? "Enviando…" : "Solicitar presupuesto"}
            </button>
          </div>

          {/* Estado enviado */}
          {sent && (
            <p className="mt-3 text-sm text-emerald-700">
              ¡Gracias! Hemos recibido tu solicitud y te contactaremos muy pronto.
            </p>
          )}

          <p className="mt-3 text-xs text-slate-500">
            Al enviar aceptas nuestra <a href="#" className="underline">Política de Privacidad</a>.
          </p>
        </form>
      </div>
    </section>
  );
}

// ————————————————————————————————————————————
// Footer
function Footer({ brand, tel, email }) {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid md:grid-cols-3 gap-6 items-start">
        <div>
          <div className="flex items-center gap-2 font-semibold"><LogoIcon className="w-20 h-10" /></div>
          <p className="mt-2 text-sm text-slate-600">Mudanzas locales y nacionales con equipo propio.</p>
        </div>
        <div>
          <h4 className="font-semibold">Contacto</h4>
          <ul className="mt-2 text-sm text-slate-700 space-y-1">
            <li className="flex items-center gap-2"><PhoneIcon className="w-4 h-4" /> {tel}</li>
            <li className="flex items-center gap-2"><MailIcon className="w-4 h-4" /> {email}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Legal</h4>
          <ul className="mt-2 text-sm text-slate-700 space-y-1">
            <li><a href="#" className="hover:underline">Aviso Legal</a></li>
            <li><a href="#" className="hover:underline">Política de Privacidad</a></li>
            <li><a href="#" className="hover:underline">Política de Cookies</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-200">© {new Date().getFullYear()} {brand}. Todos los derechos reservados.</div>
    </footer>
  );
}

// ————————————————————————————————————————————
// Mobile sticky CTA
function MobileStickyCTA({ telLink, whats }) {
  return (
    <div className="fixed bottom-3 left-0 right-0 z-50 px-3 sm:hidden">
      <div className="mx-auto max-w-md grid grid-cols-2 gap-3">
        <a href={`tel:${telLink}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white py-3 text-sm font-medium shadow-sm">
          <PhoneIcon className="w-5 h-5" /> Llamar
        </a>
        <a href={`https://wa.me/${whats}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white py-3 text-sm font-medium shadow-sm">
          <WhatsIcon className="w-5 h-5" /> WhatsApp
        </a>
      </div>
    </div>
  );
}

// ————————————————————————————————————————————
// Simple SVG Icons (sin dependencias externas)
function LogoIcon({ className }) {
  return (
    <img
      src={miniLogo}
      alt="Logo DS&M"
      className={className}
    />
  );
}
function PhoneIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M6 2h4l2 5-2 1a11 11 0 005 5l1-2 5 2v4a2 2 0 01-2 2c-9.39 0-17-7.61-17-17A2 2 0 016 2z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function WhatsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M20 12a8 8 0 10-14.32 4.91L4 22l5.27-1.64A8 8 0 0020 12z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 9.5c.5 2 2.5 4 4.5 4.5l1.5-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ShieldIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 3l7 3v6c0 4.97-3.58 7.94-7 9-3.42-1.06-7-4.03-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function BoltIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function CheckIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ClockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function TagIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M10 3H5a2 2 0 00-2 2v5l10 11 7-7L10 3z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="7" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function UsersIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="9" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 21a7 7 0 0114 0" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 21a5 5 0 0110 0" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function BoxIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 7l9 4 9-4-9-4-9 4z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 7v10l9 4 9-4V7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 11v10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function WrenchIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M14 7a4 4 0 105 5l-7 7a3 3 0 11-4-4l7-7A4 4 0 0014 7z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function HomeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 11l9-7 9 7v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function BuildingIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7h2M8 11h2M8 15h2M14 7h2M14 11h2M14 15h2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 19h16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function InfoIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8h.01M11 12h2v5h-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function SendIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 12l18-9-7 18-2-7-9-2z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function SpinnerIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
function MenuIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function CloseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}


// ————————————————————————————————————————————
// Simple illustration placeholder
function IllustrationTruck({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1"><stop offset="0%" stopColor="#d1fae5" /><stop offset="100%" stopColor="#bfdbfe" /></linearGradient>
      </defs>
      <rect x="0" y="0" width="400" height="300" fill="url(#g1)" />
      <rect x="60" y="140" width="180" height="70" rx="8" fill="#fff" stroke="#0ea5e9" />
      <rect x="240" y="160" width="80" height="50" rx="6" fill="#fff" stroke="#0ea5e9" />
      <rect x="80" y="120" width="60" height="30" rx="4" fill="#22c55e" opacity="0.8" />
      <circle cx="120" cy="220" r="18" fill="#111827" />
      <circle cx="270" cy="220" r="18" fill="#111827" />
      <text x="70" y="135" fontSize="10" fill="#065f46">Protegido</text>
    </svg>
  );
}
