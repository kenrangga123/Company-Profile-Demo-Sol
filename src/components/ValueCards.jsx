import { Handshake, Leaf, Lightbulb, ShieldCheck } from "lucide-react";
import { valuePropositions } from "../data/siteData";

const icons = {
  shield: ShieldCheck,
  lightbulb: Lightbulb,
  leaf: Leaf,
  handshake: Handshake,
};

export default function ValueCards() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="section-eyebrow">Why YourCompany</p>
            <h2 className="section-title mt-4 max-w-xl">Built for quality. Ready for scale.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 lg:ml-auto lg:text-lg">
            Strong supply partnerships begin with more than a product list. We combine qualified materials,
            application thinking, and responsive support to help every project move forward with clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {valuePropositions.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <article
                key={item.title}
                className="group rounded-[1.6rem] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_55px_rgba(28,80,121,0.11)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sky-50 text-[#0b67ad] transition group-hover:bg-[#0b4f8a] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold text-slate-300">0{index + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-lg font-bold tracking-tight text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
