import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Beaker,
  ChevronDown,
  Clock3,
  Droplets,
  FlaskConical,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { navigation } from "../data/siteData";

const productLinks = [
  {
    label: "Chemical Ingredients",
    description: "Industrial and specialty materials",
    filter: "Chemical",
    icon: Beaker,
  },
  {
    label: "Cosmetic Ingredients",
    description: "Personal care and beauty materials",
    filter: "Cosmetic",
    icon: Droplets,
  },
  {
    label: "View All Products",
    description: "Explore our complete portfolio",
    filter: "All",
    icon: FlaskConical,
  },
];

export default function Header({ onNavigate, onProductNavigate, onInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const sections = navigation
      .map(({ target }) => document.getElementById(target))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: [0, 0.1, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setProductsOpen(false);
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const navigate = (target) => {
    setMobileOpen(false);
    setProductsOpen(false);
    onNavigate(target);
  };

  const navigateProduct = (filter) => {
    setMobileOpen(false);
    setProductsOpen(false);
    onProductNavigate(filter);
  };

  return (
    <header className="sticky top-0 z-50">
      <a
        href="#main-content"
        className="sr-only left-4 top-4 z-[120] rounded-lg bg-white px-4 py-3 font-semibold text-slate-950 shadow-xl focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>

      <div className="hidden bg-[#071b33] text-white lg:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-8 text-[11px] font-semibold tracking-wide text-slate-300 xl:px-12">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin size={13} aria-hidden="true" /> Jakarta, Indonesia
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={13} aria-hidden="true" /> Monday–Friday, 08:00–17:00 WIB
            </span>
          </div>
          <button
            type="button"
            onClick={onInquiry}
            className="inline-flex items-center gap-1.5 text-sky-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Request documentation <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav className="border-b border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl" aria-label="Primary navigation">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 xl:px-12">
          <button
            type="button"
            onClick={() => navigate("home")}
            className="group flex items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            aria-label="YourCompany home"
          >
            <span className="relative grid size-11 place-items-center overflow-hidden rounded-[14px] bg-[#0b4f8a] text-white shadow-lg shadow-blue-900/15">
              <FlaskConical size={24} strokeWidth={1.8} aria-hidden="true" />
              <span className="absolute -right-3 -top-3 size-7 rounded-full bg-sky-400/50" />
            </span>
            <span>
              <span className="font-display block text-[18px] font-extrabold leading-none tracking-[-0.04em] text-[#071b33]">
                YOUR<span className="text-[#1686d9]">COMPANY</span>
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.19em] text-slate-500">
                Chemical & Cosmetic Solutions
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              if (item.dropdown) {
                return (
                  <div key={item.label} ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setProductsOpen((open) => !open)}
                      className={`nav-link ${activeSection === "products" ? "nav-link-active" : ""}`}
                      aria-expanded={productsOpen}
                      aria-controls="desktop-products-menu"
                    >
                      Products
                      <ChevronDown
                        size={15}
                        className={`transition-transform ${productsOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {productsOpen && (
                      <div
                        id="desktop-products-menu"
                        className="absolute left-1/2 top-[calc(100%+13px)] w-[360px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,0.16)]"
                      >
                        {productLinks.map(({ label, description, filter, icon: Icon }) => (
                          <button
                            key={filter}
                            type="button"
                            onClick={() => navigateProduct(filter)}
                            className="group flex w-full items-center gap-4 rounded-xl p-3 text-left transition hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
                          >
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#0b4f8a] transition group-hover:bg-[#0b4f8a] group-hover:text-white">
                              <Icon size={20} aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-bold text-slate-900">{label}</span>
                              <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
                            </span>
                            <ArrowUpRight size={16} className="ml-auto text-slate-400 group-hover:text-blue-700" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.target)}
                  className={`nav-link ${activeSection === item.target ? "nav-link-active" : ""}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <button type="button" onClick={onInquiry} className="button-primary px-5 py-3 text-sm">
              Inquiry Now <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="fixed inset-x-0 bottom-0 top-[76px] z-50 bg-white lg:hidden">
          <div className="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-5">
            <div className="space-y-1">
              {navigation.map((item) => {
                if (item.dropdown) {
                  return (
                    <div key={item.label}>
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen((open) => !open)}
                        className="flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-left font-semibold text-slate-900 hover:bg-slate-50"
                        aria-expanded={mobileProductsOpen}
                        aria-controls="mobile-products-menu"
                      >
                        Products
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      {mobileProductsOpen && (
                        <div id="mobile-products-menu" className="ml-4 space-y-1 border-l border-slate-200 py-2 pl-4">
                          {productLinks.map(({ label, filter }) => (
                            <button
                              key={filter}
                              type="button"
                              onClick={() => navigateProduct(filter)}
                              className="min-h-11 w-full rounded-lg px-3 text-left text-sm font-medium text-slate-600 hover:bg-sky-50 hover:text-blue-800"
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigate(item.target)}
                    className={`min-h-12 w-full rounded-xl px-4 text-left font-semibold ${activeSection === item.target ? "bg-sky-50 text-blue-800" : "text-slate-900 hover:bg-slate-50"}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-auto border-t border-slate-200 pt-6">
              <button type="button" onClick={onInquiry} className="button-primary w-full justify-center py-3.5">
                Start an Inquiry <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <p className="mt-4 text-center text-xs text-slate-500">Response within one business day</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
