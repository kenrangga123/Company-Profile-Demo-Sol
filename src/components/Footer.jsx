import { ArrowUpRight, FlaskConical, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  ["Home", "home"],
  ["About Us", "about"],
  ["Products", "products"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

const serviceLinks = ["Product Sourcing", "Custom Formulation", "Technical Support", "Logistics & Distribution"];

export default function Footer({ onNavigate, onProductNavigate, onInquiry }) {
  return (
    <footer className="bg-[#061426] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 xl:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.75fr_0.9fr_0.9fr_1.2fr]">
          <div className="max-w-sm">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-700"
              aria-label="YourCompany home"
            >
              <span className="grid size-11 place-items-center rounded-[14px] bg-[#1686d9] text-white">
                <FlaskConical size={24} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="font-display block text-[18px] font-extrabold leading-none tracking-[-0.04em]">
                  YOUR<span className="text-sky-300">COMPANY</span>
                </span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.19em] text-slate-400">
                  Chemical & Cosmetic Solutions
                </span>
              </span>
            </button>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Specialty ingredients and practical formulation support for manufacturers, brand owners, and product innovators.
            </p>
            <button type="button" onClick={() => onInquiry()} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-sky-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-800">
              Start an inquiry <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div>
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map(([label, target]) => (
                <li key={target}>
                  <button type="button" onClick={() => onNavigate(target)} className="footer-link">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Products</h2>
            <ul className="mt-5 space-y-3">
              {[
                ["Chemical Ingredients", "Chemical"],
                ["Cosmetic Ingredients", "Cosmetic"],
                ["All Products", "All"],
              ].map(([label, filter]) => (
                <li key={filter}>
                  <button type="button" onClick={() => onProductNavigate(filter)} className="footer-link">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <button type="button" onClick={() => onNavigate("services")} className="footer-link text-left">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Contact Us</h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li>
                <a href="tel:+622112345678" className="footer-contact">
                  <Phone size={16} className="mt-0.5 shrink-0 text-sky-300" aria-hidden="true" /> +62 21 1234 5678
                </a>
              </li>
              <li>
                <a href="mailto:info@yourcompany.com" className="footer-contact">
                  <Mail size={16} className="mt-0.5 shrink-0 text-sky-300" aria-hidden="true" /> info@yourcompany.com
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Jl.+Industri+No.+10,+Jakarta,+Indonesia" target="_blank" rel="noreferrer" className="footer-contact">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-sky-300" aria-hidden="true" /> Jl. Industri No. 10, Jakarta, Indonesia
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 YourCompany. All rights reserved.</p>
          <p>Product availability and documentation vary by grade and manufacturer.</p>
        </div>
      </div>
    </footer>
  );
}
