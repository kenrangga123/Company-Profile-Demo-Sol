import { ArrowRight, FlaskConical, Headphones, SearchCheck, Truck } from "lucide-react";
import { services } from "../data/siteData";

const icons = {
  search: SearchCheck,
  flask: FlaskConical,
  headset: Headphones,
  truck: Truck,
};

export default function Services({ onInquiry }) {
  return (
    <section id="services" className="service-grid scroll-mt-28 overflow-hidden bg-[#071b33] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="section-eyebrow section-eyebrow-dark">End-to-End Support</p>
            <h2 className="section-title section-title-light mt-4 max-w-2xl">Solutions beyond the supply.</h2>
          </div>
          <div className="lg:ml-auto">
            <p className="max-w-2xl text-base leading-7 text-slate-300 lg:text-lg">
              Strong products need more than ingredients. We connect sourcing, technical insight, and dependable
              fulfillment so your team can move from brief to production with confidence.
            </p>
            <button
              type="button"
              onClick={() => onInquiry()}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg font-bold text-sky-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-800"
            >
              Discuss your requirements <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.09]"
              >
                <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-white/[0.045] transition group-hover:text-sky-300/10">
                  {service.number}
                </span>
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-400/10 text-sky-300 ring-1 ring-inset ring-sky-300/15 transition group-hover:bg-sky-400 group-hover:text-[#071b33]">
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-7 font-display text-xl font-bold tracking-tight">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{service.description}</p>
                <p className="mt-7 border-t border-white/10 pt-5 text-[11px] font-semibold uppercase leading-5 tracking-[0.08em] text-sky-200/80">
                  {service.detail}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] lg:grid-cols-[0.75fr_1.25fr]">
          <div className="relative min-h-[310px] overflow-hidden">
            <img
              src="/images/cosmetic-formulation.jpg"
              alt="Technical specialist preparing a cosmetic formulation sample"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a2440]/55 lg:bg-gradient-to-l" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-300">From brief to bench</p>
            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">A more practical path to the right formulation.</h3>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Bring us a concept, performance target, or current formula challenge. We’ll help narrow ingredient
              options, coordinate samples, and translate technical documentation into clear next steps.
            </p>
            <button type="button" onClick={() => onInquiry("Custom Formulation")} className="button-light mt-7 self-start px-5 py-3">
              Talk to Technical Support <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
