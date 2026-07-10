import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const interestOptions = ["Chemical", "Cosmetic", "Custom Formulation", "Distribution", "Other"];

const createInitialForm = (initialInterest = "", initialMessage = "") => ({
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  interest: interestOptions.includes(initialInterest) ? initialInterest : "",
  message: initialMessage,
});

export function InquiryForm({
  initialInterest = "",
  initialMessage = "",
  idPrefix = "contact",
  compact = false,
}) {
  const [form, setForm] = useState(() => createInitialForm(initialInterest, initialMessage));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address, such as name@company.com.";
    }
    if (!form.message.trim()) nextErrors.message = "Please tell us how we can help.";
    return nextErrors;
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`${idPrefix}-${firstField}`)?.focus();
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 850));
    setIsSubmitting(false);
    setSubmitted(true);
    setErrors({});
    setForm(createInitialForm());
  };

  const inputClass = (field) => `form-input ${errors[field] ? "form-input-error" : ""}`;

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "p-6 sm:p-8" : ""}>
      {submitted && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900" role="status" aria-live="polite">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="font-bold">Thank you. Your inquiry has been submitted successfully.</p>
            <p className="mt-1 text-sm text-emerald-700">A product specialist will contact you shortly.</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-fullName`} className="form-label">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={updateField}
            placeholder="e.g. Maya Santoso"
            className={inputClass("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${idPrefix}-fullName-error` : undefined}
          />
          {errors.fullName && (
            <p id={`${idPrefix}-fullName-error`} className="form-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-companyName`} className="form-label">Company Name</label>
          <input
            id={`${idPrefix}-companyName`}
            name="companyName"
            type="text"
            autoComplete="organization"
            value={form.companyName}
            onChange={updateField}
            placeholder="Company or brand"
            className={inputClass("companyName")}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="form-label">
            Work Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={updateField}
            placeholder="maya@company.com"
            className={inputClass("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
          />
          {errors.email && (
            <p id={`${idPrefix}-email-error`} className="form-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="form-label">Phone Number</label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={updateField}
            placeholder="+62 812 3456 7890"
            className={inputClass("phone")}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-interest`} className="form-label">Product Interest</label>
          <select
            id={`${idPrefix}-interest`}
            name="interest"
            value={form.interest}
            onChange={updateField}
            className={inputClass("interest")}
          >
            <option value="">Select an area of interest</option>
            {interestOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-message`} className="form-label">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={compact ? 4 : 5}
            value={form.message}
            onChange={updateField}
            placeholder="Tell us the product, application, specifications, estimated volume, and target delivery date."
            className={`${inputClass("message")} resize-y`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={`${idPrefix}-message-help${errors.message ? ` ${idPrefix}-message-error` : ""}`}
          />
          <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            {errors.message ? (
              <p id={`${idPrefix}-message-error`} className="form-error mt-0">{errors.message}</p>
            ) : (
              <span />
            )}
            <p id={`${idPrefix}-message-help`} className="text-xs text-slate-500">
              Please avoid sharing confidential formula details at this stage.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={isSubmitting} className="button-primary justify-center px-6 py-3.5 disabled:cursor-not-allowed disabled:opacity-70">
          {isSubmitting ? (
            <>
              Sending Inquiry… <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send Inquiry <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="inline-flex items-center gap-2 text-xs leading-5 text-slate-500">
          <LockKeyhole size={14} className="shrink-0" aria-hidden="true" /> Your information is used only to respond to this inquiry.
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const contactDetails = [
    {
      icon: Phone,
      label: "Call our team",
      value: "+62 21 1234 5678",
      href: "tel:+622112345678",
    },
    {
      icon: Mail,
      label: "Email your brief",
      value: "info@yourcompany.com",
      href: "mailto:info@yourcompany.com",
    },
    {
      icon: MapPin,
      label: "Visit our office",
      value: "Jl. Industri No. 10, Jakarta, Indonesia",
      href: "https://maps.google.com/?q=Jl.+Industri+No.+10,+Jakarta,+Indonesia",
    },
  ];

  return (
    <section id="contact" className="contact-mesh scroll-mt-28 bg-[#eaf5fc] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_90px_rgba(20,67,104,0.16)] lg:grid lg:grid-cols-[0.78fr_1.22fr] sm:rounded-[2.5rem]">
          <div className="relative overflow-hidden bg-[#071b33] p-7 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative">
              <p className="section-eyebrow section-eyebrow-dark">Start a Conversation</p>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-[-0.045em] sm:text-5xl">
                Let’s solve your next formulation or sourcing challenge.
              </h2>
              <p className="mt-6 text-base leading-7 text-slate-300">
                Tell us what you are developing, the performance you need, and your expected volume. A product
                specialist will help identify suitable materials and available documentation.
              </p>

              <div className="mt-10 space-y-4">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition hover:border-sky-400/30 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-800"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-300">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{label}</span>
                      <span className="mt-1.5 block text-sm font-bold leading-6 text-white transition group-hover:text-sky-200">{value}</span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 rounded-xl bg-sky-400/10 p-4 text-sm text-sky-100">
                <Clock3 size={18} className="shrink-0 text-sky-300" aria-hidden="true" />
                <span>Commercial responses are typically sent within one business day.</span>
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:p-12">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1686d9]">Inquiry Form</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Tell us what you need.</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Required fields are marked with an asterisk.</p>
            </div>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
