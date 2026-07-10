import { ArrowRight, CheckCircle2, FileCheck2, Headphones, ShieldCheck, Truck } from "lucide-react";

export default function Hero({ onExplore, onServices }) {
  return (
    <section id="home" className="hero-mesh relative overflow-hidden scroll-mt-32 bg-[#eef8ff]">
      <div className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-cyan-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-12 size-[30rem] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="mx-auto grid min-h-[760px] max-w-[1440px] items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20 xl:px-12">
        <div className="relative z-10 max-w-3xl">
          <div className="section-eyebrow mb-6">
            <span className="pulse-dot" /> Chemical & Cosmetic Solutions
          </div>
          <h1 className="font-display text-[clamp(3.15rem,6vw,6.2rem)] font-extrabold leading-[0.96] tracking-[-0.065em] text-[#071b33]">
            Solutions that empower <span className="text-gradient">better products.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            We help manufacturers source, formulate, and scale with confidence—backed by documented quality,
            technical expertise, and responsive regional supply.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onExplore} className="button-primary justify-center px-6 py-3.5 sm:justify-start">
              Explore Our Portfolio <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={onServices} className="button-secondary justify-center px-6 py-3.5 sm:justify-start">
              Discover Our Services
            </button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
            {[
              "Traceable supply",
              "Application support",
              "Reliable fulfillment",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#1686d9]" aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[610px] lg:ml-auto">
          <div className="absolute -left-6 -top-6 z-10 hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur sm:block">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">Quality assurance</p>
                <p className="text-sm font-extrabold text-slate-900">Batch-level traceability</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white bg-white shadow-[0_35px_80px_rgba(23,75,119,0.24)] sm:rounded-[2.75rem]">
            <img
              src="/images/hero-lab.jpg"
              alt="Premium skincare serum presented with laboratory glassware"
              className="h-[520px] w-full object-cover object-center sm:h-[620px]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/75 via-transparent to-sky-100/5" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-200">From input to impact</p>
                  <p className="mt-2 max-w-xs font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Materials selected around your application.
                  </p>
                </div>
                <span className="hidden size-14 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur sm:grid">
                  <ArrowRight size={22} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-7 -right-2 z-10 rounded-2xl border border-white/80 bg-white p-4 shadow-2xl sm:right-4 sm:p-5">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                {[FileCheck2, Headphones, Truck].map((Icon, index) => (
                  <span key={index} className="grid size-9 place-items-center rounded-full border-2 border-white bg-sky-100 text-blue-800">
                    <Icon size={16} />
                  </span>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Commercial response</p>
                <p className="text-sm font-extrabold text-slate-900">Within one business day</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-blue-100/80 bg-white/75 backdrop-blur">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-slate-200 px-5 sm:grid-cols-4 sm:px-8 xl:px-12">
          {[
            ["ISO-aligned", "Quality systems"],
            ["1,000+", "Product options"],
            ["Nationwide", "Distribution support"],
            ["COA · SDS · TDS", "Document support"],
          ].map(([value, label]) => (
            <div key={value} className="px-4 py-5 text-center sm:px-6">
              <p className="font-display text-sm font-extrabold text-[#0b4f8a] sm:text-base">{value}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
