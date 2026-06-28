"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandMark, Footer } from "./components/site-chrome";

const processSteps = [
  {
    number: "01",
    title: "Jelezd nekünk",
    text: "A pékség egy rövid üzenetben jelzi az el nem adott, még friss süteményeket.",
  },
  {
    number: "02",
    title: "Mi begyűjtjük",
    text: "Egyeztetett időben átvesszük a csomagokat, és gondoskodunk a teljes útvonalról.",
  },
  {
    number: "03",
    title: "Ünnep lesz belőle",
    text: "A sütemények gondozási intézményekhez érkeznek, ahol születésnapi meglepetéssé válnak.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <WhyItMatters />
      <PartnerForm />
      <Footer />
    </main>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ open = false }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {open ? (
        <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
      )}
    </svg>
  );
}

function Hero() {
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from("[data-hero-reveal]", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
      });
      gsap.from("[data-hero-art]", {
        opacity: 0,
        x: 34,
        duration: 1.1,
        delay: 0.25,
        ease: "expo.out",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-parchment"
    >
      <header ref={menuRef} className="container-page relative z-30 flex h-[4.5rem] items-center justify-between sm:h-20">
        <BrandMark />
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex" aria-label="Fő navigáció">
          <a className="transition-colors hover:text-sage" href="#how-it-works">
            Hogyan működik
          </a>
          <a className="transition-colors hover:text-sage" href="#impact">
            Miért jó nektek
          </a>
          <a className="button-primary" href="#partner-form">
            Legyél partnerünk
          </a>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-charcoal/20 bg-paper transition-colors hover:border-charcoal md:hidden"
          aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobil navigáció"
            className="absolute left-0 right-0 top-[calc(100%-0.25rem)] overflow-hidden rounded-lg border border-charcoal/15 bg-paper p-2 shadow-lift md:hidden"
          >
            <a className="block rounded-md px-4 py-3 text-sm font-semibold hover:bg-rosewash" href="#how-it-works" onClick={() => setMenuOpen(false)}>
              Hogyan működik
            </a>
            <a className="block rounded-md px-4 py-3 text-sm font-semibold hover:bg-rosewash" href="#impact" onClick={() => setMenuOpen(false)}>
              Miért jó nektek
            </a>
            <a className="mt-1 flex min-h-11 items-center justify-center rounded-md bg-charcoal px-4 py-3 text-sm font-bold text-paper" href="#partner-form" onClick={() => setMenuOpen(false)}>
              Legyél partnerünk
            </a>
          </nav>
        )}
      </header>

      <div className="container-page grid flex-1 items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
        <div className="relative z-10 max-w-3xl">
          <h1
            data-hero-reveal
            className="display-title max-w-[13ch] text-[clamp(3rem,8.5vw,7.9rem)] font-medium leading-[0.92] sm:leading-[0.88]"
          >
            Szívből sütve
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-[62ch] text-[0.94rem] leading-6 text-charcoal/72 sm:mt-8 sm:text-lg sm:leading-8"
          >
            A Szívből sütve összeköti a pékségeket gondozási intézményekkel,
            nevelőszülői otthonokkal és gyermekotthonokkal, hogy az el nem adott
            sütemények hulladék helyett ünneppé váljanak.
          </p>
          <div data-hero-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="button-primary" href="#partner-form">
              Legyél partnerünk
              <ArrowRightIcon />
            </a>
            <a className="button-secondary" href="#how-it-works">
              Hogyan működünk?
              <ArrowDownIcon />
            </a>
          </div>
        </div>

        <div data-hero-art className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <BakeryIllustration />
        </div>
      </div>

    </section>
  );
}

function BakeryIllustration() {
  return (
    <svg
      viewBox="0 0 640 600"
      className="h-auto w-full"
      role="img"
      aria-labelledby="hero-art-title hero-art-description"
    >
      <title id="hero-art-title">Partner pékség</title>
      <desc id="hero-art-description">
        Letisztult illusztráció egy pékségről, pulttal, kenyerekkel és süteménnyel.
      </desc>
      <path d="M42 535h556" stroke="#1C1C1A" strokeWidth="3" strokeLinecap="round" />
      <path d="M122 243h410v292H122Z" fill="#FEFCF8" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M104 245 132 137h390l29 108Z" fill="#FAF7F2" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M104 245h447" stroke="#1C1C1A" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
        <path
          key={index}
          d={`M${104 + index * 56} 245h56c0 27-13 40-28 40s-28-13-28-40Z`}
          fill={index % 3 === 1 ? "#7A9E7E" : index % 3 === 2 ? "#E8A598" : "#FAF7F2"}
          stroke="#1C1C1A"
          strokeWidth="3"
        />
      ))}
      <path d="M104 245 132 137h390l29 108" fill="none" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M160 535V320h115v215" fill="#FAF0ED" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M176 516V344h83v172" fill="#FEFCF8" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M240 424v45" stroke="#1C1C1A" strokeWidth="3" strokeLinecap="round" />
      <path d="M306 307h185v188H306Z" fill="#FEFCF8" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M306 451h185v44H306Z" fill="#7A9E7E" />
      <path d="M323 452h151" stroke="#1C1C1A" strokeWidth="3" />
      <g transform="translate(337 365)">
        <path d="M0 41h67" stroke="#1C1C1A" strokeWidth="3" />
        <path d="M11 40c4-27 41-27 45 0" fill="#FAF0ED" stroke="#1C1C1A" strokeWidth="3" />
        <path d="M34 8v18" stroke="#1C1C1A" strokeWidth="3" />
        <path d="M34 8c-6-7-1-13 4-6 5-7 10-1 4 6-4 4-8 0-8 0Z" fill="#E8A598" />
      </g>
      <g transform="translate(418 355)">
        <path d="M0 62V22h50v40" fill="#FAF7F2" stroke="#1C1C1A" strokeWidth="3" />
        <path d="M10 21C12 3 22 2 26 20M27 21C30 0 42 2 43 20" fill="none" stroke="#1C1C1A" strokeWidth="3" />
      </g>
      <path d="M278 137c0-28 46-28 46 0" fill="#FAF7F2" stroke="#1C1C1A" strokeWidth="3" />
      <path d="M301 118c-8-9-1-18 5-9 6-9 13 0 5 9-5 5-10 0-10 0Z" fill="#E8A598" />
    </svg>
  );
}

function HowItWorks() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const vanRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    const match = gsap.matchMedia();
    const ctx = gsap.context(() => {
      match.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(vanRef.current, {
            motionPath: {
              path: pathRef.current,
              align: pathRef.current,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextStep = Math.min(2, Math.floor(self.progress * 3));
                setActiveStep((current) => (current === nextStep ? current : nextStep));
              },
            },
          });
        },
      );
    }, sectionRef);

    return () => {
      match.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="relative bg-paper md:min-h-[300vh]">
      <div className="container-page py-24 md:sticky md:top-0 md:grid md:min-h-screen md:grid-cols-[0.92fr_1.08fr] md:items-center md:gap-10 md:py-8 lg:gap-20">
        <div>
          <p className="eyebrow text-sage">Hogyan működünk</p>
          <h2 className="display-title mt-4 max-w-[12ch] text-[clamp(2.2rem,4.5vw,4.7rem)] font-medium leading-[1.02]">
            Egy út, három egyszerű lépés.
          </h2>
          <p className="mt-5 max-w-[48ch] leading-7 text-charcoal/68">
            Nektek csak jelezni és félretenni kell. Az átvételtől az intézményi egyeztetésig mindent mi szervezünk.
          </p>

          <div className="relative mt-8 hidden h-[330px] md:block lg:h-[350px]">
            {processSteps.map((step, index) => (
              <article
                key={step.number}
                aria-hidden={activeStep !== index}
                className={`absolute inset-0 flex flex-col justify-between rounded-lg border border-charcoal/15 bg-parchment p-7 shadow-lift transition-[opacity,transform] duration-500 ease-out lg:p-9 ${
                  activeStep === index
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-6 opacity-0"
                }`}
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="eyebrow text-sage">{step.number} / 03</span>
                  <StepArtwork type={index} className="h-24 w-36 lg:h-28 lg:w-40" />
                </div>
                <div className="max-w-md">
                  <h3 className="display-title text-3xl font-semibold lg:text-4xl">{step.title}</h3>
                  <p className="mt-3 text-base leading-7 text-charcoal/68">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="relative mt-12 hidden h-[min(78vh,720px)] min-h-[570px] md:block" aria-hidden="true">
          <svg viewBox="0 0 620 780" className="h-full w-full overflow-visible">
            <path
              ref={pathRef}
              id="road-path"
              d="M180 80V660"
              fill="none"
              stroke="#D8D0C7"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M180 80V660"
              fill="none"
              stroke="#E8A598"
              strokeWidth="2"
              strokeLinecap="round"
              className="route-dash"
            />

            <path d="M180 80H374M180 370H374M180 660H374" stroke="#D8D0C7" strokeWidth="2" />
            <circle cx="180" cy="80" r="6" fill="#E8A598" />
            <circle cx="180" cy="370" r="6" fill="#E8A598" />
            <circle cx="180" cy="660" r="6" fill="#E8A598" />

            <RouteWaypoint x="430" y="80" type="bakery" label="Pékség" />
            <RouteWaypoint x="430" y="370" type="box" label="Átvétel" />
            <RouteWaypoint x="430" y="660" type="cake" label="Ünnep" />

            <g ref={vanRef}>
              <g transform="translate(-74 -39)">
                <UploadedTruck />
              </g>
            </g>
          </svg>
        </div>

        <div className="mt-14 space-y-6 md:hidden">
          {processSteps.map((step, index) => (
            <article key={step.number} className="rounded-lg border border-charcoal/15 bg-parchment p-6 shadow-lift">
              <div className="flex items-start justify-between gap-4">
                <span className="eyebrow text-sage">{step.number} / 03</span>
                <StepArtwork type={index} className="h-24 w-36" />
              </div>
              <div className="mt-6">
                <h3 className="display-title text-2xl font-semibold sm:text-3xl">{step.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-6 text-charcoal/68 sm:text-base sm:leading-7">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function UploadedTruck() {
  return (
    <g>
      <defs>
        <clipPath id="truck-image-crop">
          <rect width="150" height="82" rx="8" />
        </clipPath>
      </defs>
      <g clipPath="url(#truck-image-crop)">
        <rect width="150" height="82" rx="8" fill="#FEFCF8" />
        <image
          href="/truck-top-view.png"
          x="-56"
          y="-74"
          width="235"
          height="235"
          style={{ mixBlendMode: "multiply" }}
        />
      </g>
    </g>
  );
}

function RouteWaypoint({ x, y, type, label }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-92" y="-72" width="184" height="144" rx="12" fill="#FEFCF8" stroke="#1C1C1A" strokeWidth="2.5" />
      <ReferenceArtwork type={type} x={-86} y={-66} width={172} height={132} />
      <text y="94" textAnchor="middle" fill="#1C1C1A" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

function StepArtwork({ type, className = "" }) {
  const artworkType = type === 0 ? "bakery" : type === 1 ? "box" : "cake";

  return (
    <svg viewBox="0 0 180 112" className={className} aria-hidden="true">
      <ReferenceArtwork type={artworkType} x={0} y={0} width={180} height={112} />
    </svg>
  );
}

function ReferenceArtwork({ type, x, y, width, height }) {
  const sources = {
    bakery: {
      href: "/bakery-reference-clean.png",
      viewBox: "130 230 970 800",
    },
    box: {
      href: "/package-reference-clean.png",
      viewBox: "210 270 860 710",
    },
    cake: {
      href: "/celebration-reference-clean.png",
      viewBox: "190 180 900 830",
    },
  };
  const source = sources[type];

  return (
    <svg x={x} y={y} width={width} height={height} viewBox={source.viewBox} overflow="hidden">
      <image
        href={source.href}
        width="1254"
        height="1254"
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}

function WhyItMatters() {
  return (
    <section id="impact" className="bg-rosewash py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
        <div>
          <p className="eyebrow text-sage">Miért jó nektek?</p>
          <h2 className="display-title mt-5 max-w-[12ch] text-[clamp(2.35rem,6vw,6rem)] font-medium leading-[1.02] sm:leading-[0.98]">
            Amit megsütöttetek, érték marad.
          </h2>
          <ParcelIllustration />
        </div>
        <div className="border-t border-charcoal/25">
          {[
            [
              "Kevesebb kidobott érték",
              "A még friss, el nem adott sütemények nem vesznek kárba: gondosan továbbadjuk őket.",
            ],
            [
              "Egyszerű működés",
              "Ti félreteszitek és jelzitek. Az egyeztetést, átvételt és kézbesítést mi szervezzük.",
            ],
            [
              "Látható partnerség",
              "A csatlakozó pékségeket partnerként mutatjuk be saját felületeinken és kampányainkban.",
            ],
          ].map(([title, text], index) => (
            <article key={title} className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-charcoal/20 py-7 sm:py-9">
              <span className="eyebrow pt-1 text-sage">0{index + 1}</span>
              <div>
                <h3 className="display-title text-2xl font-semibold sm:text-3xl">{title}</h3>
                <p className="mt-3 max-w-[48ch] leading-7 text-charcoal/68">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParcelIllustration() {
  return (
    <svg viewBox="0 0 420 300" className="mt-10 h-auto w-full max-w-md" aria-hidden="true">
      <ReferenceArtwork type="box" x={0} y={0} width={420} height={300} />
    </svg>
  );
}

function PartnerForm() {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const nextErrors = {};

    if (!data.bakeryName?.trim()) nextErrors.bakeryName = "Add meg a pékség nevét.";
    if (!data.contactName?.trim()) nextErrors.contactName = "Add meg a kapcsolattartó nevét.";
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) nextErrors.email = "Adj meg egy érvényes email címet.";
    if (!data.city?.trim()) nextErrors.city = "Add meg a várost.";
    if (!data.leftover) nextErrors.leftover = "Válassz egy hozzávetőleges mennyiséget.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    try {
      const response = await fetch("/api/partner-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section id="partner-form" className="bg-parchment py-28 sm:py-36">
        <div className="container-page max-w-2xl text-center" role="status">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage text-paper">
            <CheckIcon />
          </span>
          <p className="eyebrow mt-7 text-sage">Sikeres jelentkezés</p>
          <h2 className="display-title mt-4 text-4xl font-semibold sm:text-5xl">Köszönjük!</h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-charcoal/70">
            Hamarosan felvesszük veled a kapcsolatot, és közösen megnézzük, hogyan illeszthető az átvétel a pékség mindennapjaiba.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="partner-form" className="bg-parchment py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <div>
          <p className="eyebrow text-sage">Pékségi partnerség</p>
          <h2 className="display-title mt-5 max-w-[11ch] text-[clamp(2.35rem,5vw,5.4rem)] font-medium leading-[1.02]">
            Csatlakozz partnerként.
          </h2>
          <p className="mt-6 max-w-md leading-7 text-charcoal/68">
            Egy rövid jelentkezés után felvesszük veletek a kapcsolatot. Nem kell előre vállalást tennetek, először megismerjük a pékség ritmusát.
          </p>
          <a className="mt-6 inline-block text-sm font-semibold underline decoration-rose decoration-2 underline-offset-4" href="mailto:kecskes.aron@gmail.com">
            kecskes.aron@gmail.com
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate className="border-t border-charcoal/25 pt-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField label="Pékség neve" name="bakeryName" error={errors.bakeryName} />
            <FormField label="Kapcsolattartó neve" name="contactName" error={errors.contactName} autoComplete="name" />
            <FormField label="Email cím" name="email" type="email" error={errors.email} autoComplete="email" />
            <FormField label="Város" name="city" error={errors.city} autoComplete="address-level2" />
          </div>

          <label className="mt-6 block">
            <span className="mb-2 block text-sm font-semibold">Átlagos heti maradék mennyiség</span>
            <select name="leftover" className="form-field" aria-invalid={Boolean(errors.leftover)} defaultValue="">
              <option value="" disabled>Válassz egy lehetőséget</option>
              <option value="under-5kg">5 kg alatt</option>
              <option value="5-15kg">5–15 kg</option>
              <option value="over-15kg">15 kg felett</option>
            </select>
            {errors.leftover && <span className="mt-2 block text-sm text-[#8B3D35]">{errors.leftover}</span>}
          </label>

          <label className="mt-6 block">
            <span className="mb-2 block text-sm font-semibold">Üzenet <span className="font-normal text-charcoal/50">(nem kötelező)</span></span>
            <textarea name="message" rows="5" className="form-field resize-y" />
          </label>

          {status === "error" && (
            <p className="mt-5 text-sm text-[#8B3D35]" role="alert">
              Az üzenetet most nem sikerült elküldeni. Írj nekünk közvetlenül emailben.
            </p>
          )}

          <button type="submit" disabled={status === "submitting"} className="button-primary mt-7 w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto">
            {status === "submitting" ? "Küldés…" : "Elküldöm"}
            <ArrowRightIcon />
          </button>
        </form>
      </div>
    </section>
  );
}

function FormField({ label, name, error, type = "text", ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <input name={name} type={type} className="form-field" aria-invalid={Boolean(error)} {...props} />
      {error && <span className="mt-2 block text-sm text-[#8B3D35]">{error}</span>}
    </label>
  );
}
