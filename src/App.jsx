import { useCallback, useState } from "react";
import { ArrowRight, CheckCircle2, Droplets, FileCheck2, FlaskConical } from "lucide-react";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact, { InquiryForm } from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Modal from "./components/Modal";
import ProductCatalog from "./components/ProductCatalog";
import Services from "./components/Services";
import ValueCards from "./components/ValueCards";

const scrollToSection = (target) => {
  const element = document.getElementById(target);
  if (!element) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
};

export default function App() {
  const [productFilter, setProductFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCertification, setSelectedCertification] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState({ interest: "", message: "" });

  const closeProduct = useCallback(() => setSelectedProduct(null), []);
  const closeCertification = useCallback(() => setSelectedCertification(null), []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const handleNavigate = useCallback((target) => {
    scrollToSection(target);
  }, []);

  const handleProductNavigate = useCallback((filter) => {
    setProductFilter(filter);
    window.requestAnimationFrame(() => scrollToSection("products"));
  }, []);

  const openInquiry = useCallback((context) => {
    let interest = "";
    let message = "";

    if (typeof context === "string") {
      interest = context;
      if (context === "Custom Formulation") {
        message = "I’d like to discuss a custom formulation project. Please contact me about the development process, sample requirements, and next steps.";
      }
    } else if (context?.category) {
      interest = context.category;
      message = `I’m interested in ${context.name}. Please share available grades, documentation, minimum order quantity, and lead time.`;
    } else if (context?.name) {
      interest = "Other";
      message = `Please share the current ${context.name} documentation and applicable scope.`;
    }

    setInquiryContext({ interest, message });
    setInquiryOpen(true);
  }, []);

  const requestSelectedProduct = () => {
    const product = selectedProduct;
    setSelectedProduct(null);
    openInquiry(product);
  };

  const requestSelectedCertification = () => {
    const certification = selectedCertification;
    setSelectedCertification(null);
    openInquiry(certification);
  };

  return (
    <>
      <Header
        onNavigate={handleNavigate}
        onProductNavigate={handleProductNavigate}
        onInquiry={() => openInquiry()}
      />
      <main id="main-content">
        <Hero onExplore={() => handleProductNavigate("All")} onServices={() => handleNavigate("services")} />
        <ValueCards />
        <ProductCatalog
          filter={productFilter}
          onFilterChange={setProductFilter}
          onSelectProduct={setSelectedProduct}
          onInquiry={openInquiry}
        />
        <Services onInquiry={openInquiry} />
        <Certifications
          onSelectCertification={setSelectedCertification}
          onDocumentationInquiry={openInquiry}
        />
        <About />
        <Contact />
      </main>
      <Footer
        onNavigate={handleNavigate}
        onProductNavigate={handleProductNavigate}
        onInquiry={openInquiry}
      />

      <Modal
        isOpen={Boolean(selectedProduct)}
        onClose={closeProduct}
        title={selectedProduct?.name ?? "Product details"}
      >
        {selectedProduct && (
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b4f8a]">
                {selectedProduct.category === "Chemical" ? <FlaskConical size={15} aria-hidden="true" /> : <Droplets size={15} aria-hidden="true" />}
                {selectedProduct.category} Ingredient
              </span>
              <span className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500">Multiple grades available</span>
            </div>
            <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{selectedProduct.description}</p>

            <div className="mt-8 rounded-2xl bg-[#f4f8fb] p-5 sm:p-6">
              <h3 className="font-display font-bold text-slate-950">Typical Applications</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {selectedProduct.applications.map((application) => (
                  <li key={application} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 size={17} className="shrink-0 text-[#1686d9]" aria-hidden="true" /> {application}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <FileCheck2 size={20} className="mt-0.5 shrink-0 text-[#0b4f8a]" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">Documentation available by product</p>
                <p className="mt-1 text-sm text-slate-600">Technical Data Sheet • Safety Data Sheet • Certificate of Analysis • Regulatory statements</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={closeProduct} className="button-secondary justify-center px-5 py-3">Close</button>
              <button type="button" onClick={requestSelectedProduct} className="button-primary justify-center px-5 py-3">
                Request This Product <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(selectedCertification)}
        onClose={closeCertification}
        title={selectedCertification?.name ?? "Certification details"}
      >
        {selectedCertification && (
          <div className="p-6 sm:p-8">
            <div className="grid size-16 place-items-center rounded-2xl bg-blue-50 text-[#0b4f8a]">
              <FileCheck2 size={30} strokeWidth={1.7} aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#1686d9]">{selectedCertification.subtitle}</p>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{selectedCertification.detail}</p>
            <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              Documentation availability and scope may vary by legal entity, product, grade, and manufacturing source.
            </p>
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={closeCertification} className="button-secondary justify-center px-5 py-3">Close</button>
              <button type="button" onClick={requestSelectedCertification} className="button-primary justify-center px-5 py-3">
                Request Documentation <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={inquiryOpen} onClose={closeInquiry} title="Start an Inquiry" size="lg">
        <div className="border-b border-slate-100 bg-sky-50/60 px-6 py-4 sm:px-8">
          <p className="text-sm leading-6 text-slate-600">
            Share your product, application, or documentation needs. Our team will respond within one business day.
          </p>
        </div>
        <InquiryForm
          idPrefix="modal-inquiry"
          compact
          initialInterest={inquiryContext.interest}
          initialMessage={inquiryContext.message}
        />
      </Modal>
    </>
  );
}
