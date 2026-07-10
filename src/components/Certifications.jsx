import { ArrowRight, BadgeCheck, FileCheck2 } from "lucide-react";
import { certifications } from "../data/siteData";

export default function Certifications({ onSelectCertification, onDocumentationInquiry }) {
  return (
    <section id="certifications" className="scroll-mt-28 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="section-eyebrow">Quality & Compliance</p>
            <h2 className="section-title mt-4 max-w-2xl">Confidence backed by documentation.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 lg:ml-auto lg:text-lg">
            Our quality and compliance approach is designed to simplify qualification, reduce supply risk, and give
            your team the information needed to move forward responsibly.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((certification, index) => (
            <button
              key={certification.name}
              type="button"
              onClick={() => onSelectCertification(certification)}
              className="group min-h-[290px] rounded-[1.5rem] border border-slate-200 bg-white p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_55px_rgba(28,80,121,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="relative grid size-14 place-items-center rounded-full bg-[#edf7ff] text-[#0b4f8a] ring-1 ring-inset ring-blue-100">
                  <BadgeCheck size={27} strokeWidth={1.7} aria-hidden="true" />
                  <span className="absolute -bottom-1 -right-1 grid size-5 place-items-center rounded-full bg-[#0b4f8a] text-[8px] font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <ArrowRight size={17} className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1686d9]">{certification.subtitle}</p>
              <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight text-slate-950">{certification.name}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">{certification.summary}</p>
              <span className="mt-6 inline-block text-xs font-bold text-[#0b4f8a]">View details</span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-[1.5rem] bg-[#f4f8fb] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-[#0b4f8a] shadow-sm">
              <FileCheck2 size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-slate-950">Need a certificate, TDS, SDS, or regulatory statement?</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Availability varies by product, grade, and manufacturing source.</p>
            </div>
          </div>
          <button type="button" onClick={() => onDocumentationInquiry()} className="button-secondary shrink-0 px-5 py-3 text-sm">
            Request Documentation <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
