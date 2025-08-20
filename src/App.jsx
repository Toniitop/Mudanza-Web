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
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4">
      <path fill-rule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clip-rule="evenodd" />
    </svg>
  );
}
function WhatsIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" class="size-6" viewBox="0 0 24 24" fill="white">
      <path d="M 12.011719 2 C 6.5057187 2 2.0234844 6.478375 2.0214844 11.984375 C 2.0204844 13.744375 2.4814687 15.462563 3.3554688 16.976562 L 2 22 L 7.2324219 20.763672 C 8.6914219 21.559672 10.333859 21.977516 12.005859 21.978516 L 12.009766 21.978516 C 17.514766 21.978516 21.995047 17.499141 21.998047 11.994141 C 22.000047 9.3251406 20.962172 6.8157344 19.076172 4.9277344 C 17.190172 3.0407344 14.683719 2.001 12.011719 2 z M 12.009766 4 C 14.145766 4.001 16.153109 4.8337969 17.662109 6.3417969 C 19.171109 7.8517969 20.000047 9.8581875 19.998047 11.992188 C 19.996047 16.396187 16.413812 19.978516 12.007812 19.978516 C 10.674812 19.977516 9.3544062 19.642812 8.1914062 19.007812 L 7.5175781 18.640625 L 6.7734375 18.816406 L 4.8046875 19.28125 L 5.2851562 17.496094 L 5.5019531 16.695312 L 5.0878906 15.976562 C 4.3898906 14.768562 4.0204844 13.387375 4.0214844 11.984375 C 4.0234844 7.582375 7.6067656 4 12.009766 4 z M 8.4765625 7.375 C 8.3095625 7.375 8.0395469 7.4375 7.8105469 7.6875 C 7.5815469 7.9365 6.9355469 8.5395781 6.9355469 9.7675781 C 6.9355469 10.995578 7.8300781 12.182609 7.9550781 12.349609 C 8.0790781 12.515609 9.68175 15.115234 12.21875 16.115234 C 14.32675 16.946234 14.754891 16.782234 15.212891 16.740234 C 15.670891 16.699234 16.690438 16.137687 16.898438 15.554688 C 17.106437 14.971687 17.106922 14.470187 17.044922 14.367188 C 16.982922 14.263188 16.816406 14.201172 16.566406 14.076172 C 16.317406 13.951172 15.090328 13.348625 14.861328 13.265625 C 14.632328 13.182625 14.464828 13.140625 14.298828 13.390625 C 14.132828 13.640625 13.655766 14.201187 13.509766 14.367188 C 13.363766 14.534188 13.21875 14.556641 12.96875 14.431641 C 12.71875 14.305641 11.914938 14.041406 10.960938 13.191406 C 10.218937 12.530406 9.7182656 11.714844 9.5722656 11.464844 C 9.4272656 11.215844 9.5585938 11.079078 9.6835938 10.955078 C 9.7955938 10.843078 9.9316406 10.663578 10.056641 10.517578 C 10.180641 10.371578 10.223641 10.267562 10.306641 10.101562 C 10.389641 9.9355625 10.347156 9.7890625 10.285156 9.6640625 C 10.223156 9.5390625 9.737625 8.3065 9.515625 7.8125 C 9.328625 7.3975 9.131125 7.3878594 8.953125 7.3808594 C 8.808125 7.3748594 8.6425625 7.375 8.4765625 7.375 z"></path>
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
{/* 
function InstaIcon({ className }) {
  return(
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Instagram</title>
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>
    </svg>
  );
}
function FbIcon({ className }) {
  return(
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Facebook</title>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>
    </svg>
  );
}
*/}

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
