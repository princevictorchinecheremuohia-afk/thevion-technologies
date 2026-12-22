"use client";

import { useState } from "react";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiCode,
  FiDatabase,
  FiLayers,
  FiMenu,
  FiMonitor,
  FiShoppingBag,
  FiSettings,
  FiX,
  FiCheckCircle,
} from "react-icons/fi";

const services = [
  {
    number: "01",
    icon: FiMonitor,
    title: "Website Design & Development",
    description:
      "Professional, responsive websites designed to strengthen your online presence and turn visitors into customers.",
  },
  {
    number: "02",
    icon: FiCode,
    title: "Web Application Development",
    description:
      "Custom web applications, dashboards and business systems built around your unique requirements.",
  },
  {
    number: "03",
    icon: FiShoppingBag,
    title: "E-commerce Solutions",
    description:
      "Powerful online stores that help businesses showcase products, manage orders and reach more customers.",
  },
  {
    number: "04",
    icon: FiLayers,
    title: "Digital Marketplace Solutions",
    description:
      "Modern platforms that connect customers, service providers and businesses in one digital experience.",
  },
  {
    number: "05",
    icon: FiDatabase,
    title: "Backend & Database Solutions",
    description:
      "Reliable database architecture, authentication and integrations that power your digital products.",
  },
  {
    number: "06",
    icon: FiSettings,
    title: "Website Maintenance & Support",
    description:
      "Ongoing improvements, technical support and updates to keep your website working effectively.",
  },
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const values = [
  {
    title: "Innovation",
    description: "We explore better ways to solve problems.",
  },
  {
    title: "Excellence",
    description: "We value quality in every detail.",
  },
  {
    title: "Integrity",
    description: "We believe in honest communication and delivery.",
  },
  {
    title: "Reliability",
    description: "We build with purpose and long-term value in mind.",
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description: "We understand your goals, ideas and project requirements.",
  },
  {
    number: "02",
    title: "Planning",
    description: "We define the structure, features and project direction.",
  },
  {
    number: "03",
    title: "Development",
    description: "We design, build and refine your digital solution.",
  },
  {
    number: "04",
    title: "Delivery",
    description: "We test and prepare your project for launch.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#08090b] text-white">
      {/* NAVIGATION */}

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090b]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#home" className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d6ad62]/50 bg-[#d6ad62]/10 text-xl font-bold text-[#e3bd79]">
              T
            </div>

            <div>
              <p className="text-base font-bold tracking-[0.12em] sm:text-lg">
                THEVION
              </p>
              <p className="text-[8px] tracking-[0.38em] text-[#d6ad62] sm:text-[9px]">
                TECHNOLOGIES
              </p>
            </div>
          </a>

          {/* Desktop navigation */}

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-gray-400 transition hover:text-[#e3bd79]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-[#d6ad62] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#edca8b] lg:flex"
          >
            Let's Talk
            <FiArrowUpRight size={17} />
          </a>

          {/* Mobile and tablet menu button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-2xl text-white transition hover:border-[#d6ad62]/50 lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile and tablet dropdown */}

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#0b0c0e] px-5 py-5 shadow-2xl sm:px-8 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/5 py-4 text-sm text-gray-300 transition hover:text-[#e3bd79]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d6ad62] px-6 py-3 text-sm font-semibold text-black"
            >
              Let's Talk
              <FiArrowUpRight />
            </a>
          </nav>
        )}
      </header>

      {/* HERO SECTION */}

      <section
        id="home"
        className="relative flex min-h-[auto] items-center px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:min-h-[850px] lg:px-10 lg:pb-24 lg:pt-40"
      >
        <div className="pointer-events-none absolute -right-40 top-20 h-[350px] w-[350px] rounded-full bg-[#b68b48]/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />

        <div className="pointer-events-none absolute -left-40 bottom-0 h-[250px] w-[250px] rounded-full bg-blue-500/5 blur-[100px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div className="min-w-0">
            <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/5 px-3 py-2 sm:gap-3 sm:px-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#d6ad62]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#e3bd79] sm:text-[10px] sm:tracking-[0.25em]">
                Technology · Innovation · Digital Solutions
              </span>
            </div>

            <h1 className="max-w-4xl text-[2.5rem] font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              We Build Digital
              <span className="block text-[#d6ad62]">Experiences</span>
              That Move Business Forward.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:mt-8 sm:text-base sm:leading-8 lg:text-lg">
              We help businesses transform ideas into powerful digital solutions
              through modern websites, custom web applications and innovative
              technology.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-10 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d6ad62] px-6 py-4 text-center text-sm font-semibold text-black transition hover:bg-[#edca8b] sm:px-7"
              >
                Start a Project
                <FiArrowUpRight size={18} />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/15 px-6 py-4 text-center text-sm font-medium text-white transition hover:border-[#d6ad62] hover:text-[#e3bd79] sm:px-7"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:gap-x-7 sm:mt-16 sm:pt-7">
              {[
                "Modern Solutions",
                "Client-Focused Approach",
                "Responsive Experiences",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-gray-400"
                >
                  <FiCheckCircle className="shrink-0 text-[#d6ad62]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* HERO BRAND VISUAL */}

          <div className="relative mx-auto w-full max-w-[470px] min-w-0">
            <div className="absolute inset-0 rounded-full bg-[#d6ad62]/10 blur-[80px] sm:blur-[100px]" />

            <div className="relative rounded-[24px] border border-[#d6ad62]/25 bg-gradient-to-br from-[#1c1c1c] to-[#0b0c0e] p-4 shadow-2xl shadow-black/50 sm:rounded-[32px] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 sm:pb-5">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>

                <span className="text-[9px] tracking-[0.2em] text-gray-500 sm:text-[10px] sm:tracking-[0.25em]">
                  THEVION DIGITAL
                </span>
              </div>

              <div className="py-10 text-center sm:py-12">
                <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-[25px] border border-[#d6ad62]/40 bg-[#d6ad62]/10 text-5xl font-semibold text-[#e3bd79] shadow-lg shadow-[#d6ad62]/10 sm:mb-8 sm:h-28 sm:w-28 sm:rounded-[30px] sm:text-6xl">
                  T
                </div>

                <p className="text-[10px] tracking-[0.4em] text-[#d6ad62]">
                  THEVION
                </p>

                <h2 className="mt-3 text-xl font-semibold tracking-[0.09em] sm:text-3xl sm:tracking-[0.12em]">
                  TECHNOLOGIES
                </h2>

                <p className="mt-4 text-xs text-gray-500 sm:text-sm">
                  Innovation Without Limits.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:rounded-2xl sm:p-4">
                  <FiCode className="mb-3 text-xl text-[#d6ad62] sm:text-2xl" />
                  <p className="text-[11px] font-medium sm:text-xs">
                    Web Development
                  </p>
                  <p className="mt-1 text-[9px] text-gray-500 sm:text-[10px]">
                    Digital experiences
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:rounded-2xl sm:p-4">
                  <FiLayers className="mb-3 text-xl text-[#d6ad62] sm:text-2xl" />
                  <p className="text-[11px] font-medium sm:text-xs">
                    Digital Solutions
                  </p>
                  <p className="mt-1 text-[9px] text-gray-500 sm:text-[10px]">
                    Ideas into reality
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 right-2 max-w-[90%] rounded-xl border border-[#d6ad62]/30 bg-[#141414] px-4 py-3 shadow-xl sm:-bottom-5 sm:-right-5 sm:rounded-2xl sm:px-5">
              <p className="text-[10px] text-gray-400 sm:text-xs">
                Our philosophy
              </p>

              <p className="mt-1 text-xs font-semibold text-[#e3bd79] sm:text-sm">
                Innovation Without Limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}

      <section
        id="services"
        className="border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
              What We Do
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Technology Solutions
              <span className="text-[#d6ad62]"> Built Around You.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8">
              From your first website to a custom digital platform, we create
              technology solutions designed around real business needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/50 hover:bg-[#d6ad62]/[0.04] sm:rounded-3xl sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ad62]/20 bg-[#d6ad62]/10 text-xl text-[#e3bd79] sm:h-12 sm:w-12 sm:rounded-2xl">
                      <Icon />
                    </div>

                    <span className="text-sm text-gray-600">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-semibold sm:mt-8 sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#e3bd79] transition group-hover:gap-3 sm:mt-7"
                  >
                    Discuss a Project
                    <FiArrowUpRight />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section
        id="about"
        className="border-t border-white/10 bg-[#0d0e10] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
              About Thevion
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              Turning Ideas Into
              <span className="text-[#d6ad62]"> Digital Possibilities.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
              Thevion Technologies is a technology and digital solutions brand
              focused on helping businesses and individuals build meaningful
              digital experiences.
            </p>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
              We believe great technology should be purposeful, reliable and
              accessible. Our approach combines thoughtful design, practical
              development and a commitment to solving real problems.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#e3bd79]"
            >
              Let's Build Together
              <FiArrowUpRight />
            </a>
          </div>

          <div className="rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-br from-[#1b1a17] to-[#0b0c0e] p-6 sm:rounded-[32px] sm:p-10 lg:p-12">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
              Our Commitment
            </p>

            <h3 className="mt-6 text-2xl font-semibold leading-snug sm:text-3xl">
              Technology should create opportunities, not complications.
            </h3>

            <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex gap-4 border-t border-white/10 pt-5"
                >
                  <FiCheckCircle className="mt-1 shrink-0 text-xl text-[#d6ad62]" />

                  <div>
                    <h4 className="text-sm font-semibold sm:text-base">
                      {value.title}
                    </h4>

                    <p className="mt-1 text-xs leading-6 text-gray-500 sm:text-sm">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}

      <section
        id="projects"
        className="border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
            Selected Work
          </p>

          <div className="mt-5 flex flex-col justify-between gap-5 sm:mt-6 lg:flex-row lg:items-end">
            <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl md:text-5xl">
              Ideas In Progress.
              <span className="text-[#d6ad62]"> Solutions In Motion.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Explore practical digital experiences we are developing and
              building.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#111214] p-6 sm:rounded-3xl sm:p-10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#d6ad62] sm:text-xs">
                Project Showcase 01
              </span>

              <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                E-commerce & Delivery Platform
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                A grocery and food delivery experience focused on product
                discovery, categories and convenient online shopping.
              </p>

              <p className="mt-6 text-[10px] leading-6 text-gray-500 sm:text-xs">
                Web Development · E-commerce · Responsive Design
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111214] p-6 sm:rounded-3xl sm:p-10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#d6ad62] sm:text-xs">
                Project Showcase 02
              </span>

              <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                BarberConnect Marketplace
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                A marketplace concept connecting customers with barbers through
                digital profiles and service experiences.
              </p>

              <p className="mt-6 text-[10px] leading-6 text-gray-500 sm:text-xs">
                Web Applications · Marketplace · User Experience
              </p>
            </div>
          </div>

          <p className="mt-5 text-[10px] leading-6 text-gray-500 sm:text-xs">
            Selected development projects. Features and availability may vary
            while projects are in progress.
          </p>
        </div>
      </section>

      {/* PROCESS SECTION */}

      <section className="border-t border-white/10 bg-[#0d0e10] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
              How We Work
            </p>

            <h2 className="mt-5 text-3xl font-semibold sm:text-4xl md:text-5xl">
              From Vision
              <span className="text-[#d6ad62]"> To Reality.</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:mt-14 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="border-t border-[#d6ad62]/40 pt-5 sm:pt-6"
              >
                <p className="text-sm text-[#d6ad62]">{item.number}</p>

                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#d6ad62]/25 bg-gradient-to-br from-[#201b12] to-[#0e0f10] px-6 py-14 text-center sm:rounded-[32px] sm:px-12 sm:py-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
            Let's Work Together
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Have an Idea?
            <span className="block text-[#d6ad62]">Let's Build It.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Tell us about your business, your goals or the digital solution you
            have in mind. Let's explore how we can bring your vision to life.
          </p>

          <a
            href="mailto:hello@theviontechnologies.com?subject=Project%20Enquiry"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d6ad62] px-7 py-4 text-center text-sm font-semibold text-black transition hover:bg-[#edca8b] sm:mt-9 sm:px-8"
          >
            Discuss Your Project
            <FiArrowUpRight size={18} />
          </a>

          <p className="mt-5 break-all text-xs text-gray-500">
            Prefer email? hello@theviontechnologies.com
          </p>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.15em]">
              THEVION TECHNOLOGIES
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Innovation Without Limits.
            </p>
          </div>

          <p className="text-[10px] leading-6 text-gray-500 sm:text-xs">
            © 2026 Thevion Technologies. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex min-h-10 items-center text-sm text-[#d6ad62] transition hover:text-white flex gap-2"
          >
            Back to top <FiArrowUp />
          </a>
        </div>
      </footer>
    </main>
  );
}
