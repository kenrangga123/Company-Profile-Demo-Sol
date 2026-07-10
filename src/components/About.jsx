import { CheckCircle2, FileCheck2, Microscope, ShieldCheck } from "lucide-react";
import { companyStats } from "../data/siteData";

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 overflow-hidden bg-[#f4f8fb] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center xl:px-12">
        <div className="relative mx-auto w-full max-w-[620px] lg:mx-0">
          <div className="overflow-hidden rounded-[2rem] bg-slate-200 shadow-[0_30px_70px_rgba(15,44,72,0.18)] sm:rounded-[2.5rem]">
            <img
              src="/images/facility.jpg"
              alt="Modern industrial facility representing YourCompany operations"
              className="h-[520px] w-full object-cover object-center sm:h-[650px]"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-[#071b33]/55 via-transparent to-transparent sm:rounded-[2.5rem]" />
          </div>
          <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/20 bg-[#071b33]/90 p-5 text-white shadow-xl backdrop-blur sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-[330px] sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400/15 text-sky-300">
                <Microscope size={21} aria-hidden="true" />
              </span>
              <p className="font-display text-lg font-bold leading-tight">Application thinking, built into every recommendation.</p>
            </div>
          </div>
        </div>

        <div>
          <p className="section-eyebrow">About YourCompany</p>
          <h2 className="section-title mt-4">A trusted partner from first sample to full-scale production.</h2>
          <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            YourCompany supports manufacturers, brand owners, and product innovators with qualified raw materials
            and practical application expertise. We combine dependable sourcing with responsive local service,
            helping customers simplify qualification and bring stronger products to market.
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Our approach is straightforward: understand the application, recommend responsibly, document clearly,
            and deliver consistently. That is how we build partnerships designed to last beyond a single order.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              [ShieldCheck, "Batch-level traceability"],
              [FileCheck2, "COA, SDS & TDS support"],
              [CheckCircle2, "Application specialists"],
            ].map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5">
                <Icon size={18} className="shrink-0 text-[#1686d9]" aria-hidden="true" />
                <span className="text-xs font-bold leading-5 text-slate-700">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            {companyStats.map((stat) => (
              <div key={stat.label} className="bg-white p-5 sm:p-6">
                <p className="font-display text-3xl font-extrabold tracking-tight text-[#0b4f8a] sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-xs font-extrabold uppercase tracking-wide text-slate-900">{stat.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
