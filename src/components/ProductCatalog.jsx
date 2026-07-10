import {
  Activity,
  ArrowRight,
  Beaker,
  Droplets,
  Flower2,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  SprayCan,
  Waves,
  Wind,
} from "lucide-react";
import { products } from "../data/siteData";

const productIcons = {
  solvents: Beaker,
  surfactants: Waves,
  preservatives: ShieldCheck,
  "specialty-additives": SlidersHorizontal,
  "industrial-cleaning": SprayCan,
  emollients: Droplets,
  "fragrance-ingredients": Flower2,
  "active-ingredients": Activity,
  "skincare-base-materials": Layers3,
  "haircare-ingredients": Wind,
};

const filters = [
  { label: "All Products", value: "All", count: 10 },
  { label: "Chemical", value: "Chemical", count: 5 },
  { label: "Cosmetic", value: "Cosmetic", count: 5 },
];

export default function ProductCatalog({ filter, onFilterChange, onSelectProduct, onInquiry }) {
  const visibleProducts = filter === "All" ? products : products.filter((product) => product.category === filter);

  const openCardFromKeyboard = (event, product) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectProduct(product);
    }
  };

  return (
    <section id="products" className="scroll-mt-28 bg-[#f4f8fb] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow justify-center">Our Portfolio</p>
          <h2 className="section-title mt-4">Ingredients chosen for performance.</h2>
          <p className="section-copy mx-auto mt-5">
            Explore qualified raw materials for industrial manufacturing, skincare, haircare, toiletries, and
            emerging product concepts. Need a specific grade? We can help identify the right fit.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <button
            type="button"
            onClick={() => onFilterChange("Chemical")}
            className="group relative min-h-[330px] overflow-hidden rounded-[2rem] text-left shadow-[0_20px_60px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
          >
            <img
              src="/images/quality-lab.jpg"
              alt="Laboratory quality specialist transferring a chemical sample"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#061b32]/95 via-[#0a355a]/78 to-transparent" />
            <span className="relative flex h-full max-w-md flex-col justify-end p-7 text-white sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                <Beaker size={23} aria-hidden="true" />
              </span>
              <span className="mt-7 font-display text-3xl font-bold tracking-tight">Industrial & Specialty Chemicals</span>
              <span className="mt-3 text-sm leading-6 text-slate-200">
                Process-critical solvents, surfactants, preservation systems, and performance additives for
                reliable manufacturing.
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-200">
                Explore Chemical Range <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onFilterChange("Cosmetic")}
            className="group relative min-h-[330px] overflow-hidden rounded-[2rem] text-left shadow-[0_20px_60px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
          >
            <img
              src="/images/cosmetic-formulation.jpg"
              alt="Cosmetic formulation specialist handling a cream sample"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#10243d]/95 via-[#173d62]/74 to-transparent" />
            <span className="relative flex h-full max-w-md flex-col justify-end p-7 text-white sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                <Droplets size={23} aria-hidden="true" />
              </span>
              <span className="mt-7 font-display text-3xl font-bold tracking-tight">Personal Care & Cosmetics</span>
              <span className="mt-3 text-sm leading-6 text-slate-200">
                Sensory, functional, and active ingredients for skincare, haircare, toiletries, and modern beauty
                concepts.
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-200">
                Explore Cosmetic Range <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </button>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1686d9]">Product Directory</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Explore the range
            </h3>
          </div>
          <div className="flex w-full gap-2 overflow-x-auto pb-1 md:w-auto" role="group" aria-label="Filter products">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => onFilterChange(item.value)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 ${
                  filter === item.value
                    ? "border-[#0b4f8a] bg-[#0b4f8a] text-white shadow-lg shadow-blue-900/10"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-800"
                }`}
                aria-pressed={filter === item.value}
              >
                {item.label} <span className={filter === item.value ? "text-sky-200" : "text-slate-400"}>({item.count})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visibleProducts.map((product, index) => {
            const isChemical = product.category === "Chemical";
            const Icon = productIcons[product.id];
            return (
              <article
                key={product.id}
                className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_60px_rgba(30,78,117,0.12)] focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100"
              >
                <button
                  type="button"
                  className="absolute inset-0 z-0 rounded-[1.5rem] focus:outline-none"
                  onClick={() => onSelectProduct(product)}
                  onKeyDown={(event) => openCardFromKeyboard(event, product)}
                  aria-label={`View details for ${product.name}`}
                />
                <div className="pointer-events-none relative z-[1]">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${
                        isChemical ? "bg-blue-50 text-[#0b4f8a]" : "bg-cyan-50 text-cyan-700"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-display text-[11px] font-bold text-slate-300">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1686d9]">{product.category}</p>
                  <h4 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-slate-950">{product.name}</h4>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
                </div>
                <div className="relative z-[2] mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onInquiry(product)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-[#0b4f8a] transition hover:text-[#1686d9] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
                  >
                    Request Inquiry <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-blue-100 bg-blue-50/80 px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#0b4f8a] shadow-sm">
              <Layers3 size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-slate-950">Looking for a specific grade or equivalent?</p>
              <p className="mt-1 text-sm text-slate-600">Share the specification, application, or benchmark product with our sourcing team.</p>
            </div>
          </div>
          <button type="button" onClick={() => onInquiry()} className="button-primary shrink-0 px-5 py-3 text-sm">
            Ask a Specialist <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
