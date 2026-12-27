import { useState, useEffect, type FormEvent } from 'react';
import { Check, Copy, MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/siteData';
import { MagneticButton } from './InteractiveFX';

interface ContactSectionProps {
  preselectedProduct: string;
  preselectedDeployment: string;
  preselectedMessage: string;
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  deployment: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function ContactSection({
  preselectedProduct,
  preselectedDeployment,
  preselectedMessage,
  onNotify,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: 'ZAB ERP',
    deployment: 'Cloud',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProduct || preselectedDeployment || preselectedMessage) {
      setForm((prev) => ({
        ...prev,
        product: preselectedProduct || prev.product,
        deployment: preselectedDeployment || prev.deployment,
        message: preselectedMessage || prev.message,
      }));
      setSubmittedRef(null);
    }
  }, [preselectedProduct, preselectedDeployment, preselectedMessage]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid business email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `OSL-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(code);
    onNotify('Demo request recorded. Our team will contact you shortly.');
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify(`${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      onNotify(`Unable to copy ${label.toLowerCase()}.`);
    }
  };

  const productOptions = [
    ...PRODUCTS.map((p) => p.name),
    'ZAB Hotels & ZAB POS',
    'Custom IT / AI / IoT Project',
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold text-orange-400 tracking-wide mb-2">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-[1.15]"
              >
                Speak with our ERP architects in Dhaka.
              </h2>
              <p className="mt-4 text-[15px] text-zinc-400 leading-relaxed">
                Schedule a tailored live demonstration of ZAB ERP, ZAB VAT, or any industry suite
                for your finance, operations, and IT teams.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-xs font-semibold text-zinc-400">Dhaka Headquarters</h3>
                  <p className="mt-1 text-sm text-zinc-100 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <h3 className="text-xs font-semibold text-zinc-400">Sales &amp; Support Desk</h3>
                  {COMPANY_INFO.phones.map((phone) => (
                    <div key={phone} className="flex items-center justify-between gap-2">
                      <a
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="font-mono text-sm text-zinc-100 hover:text-orange-400 transition-colors tabular-nums"
                      >
                        {phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('Phone number', phone)}
                        aria-label={`Copy ${phone}`}
                        className="p-1.5 text-zinc-500 hover:text-orange-400 transition-colors cursor-pointer"
                      >
                        {copiedField === 'Phone number' ? (
                          <Check className="w-3.5 h-3.5 text-orange-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <h3 className="text-xs font-semibold text-zinc-400">Email</h3>
                  {COMPANY_INFO.emails.map((email) => (
                    <div key={email} className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${email}`}
                        className="text-sm text-zinc-100 hover:text-orange-400 transition-colors"
                      >
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('Email address', email)}
                        aria-label={`Copy ${email}`}
                        className="p-1.5 text-zinc-500 hover:text-orange-400 transition-colors cursor-pointer"
                      >
                        {copiedField === 'Email address' ? (
                          <Check className="w-3.5 h-3.5 text-orange-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-xs font-semibold text-zinc-400">Office Hours</h3>
                  <p className="mt-1 text-sm text-zinc-100">{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Frosted Glass Demo Form */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-10">
            {submittedRef ? (
              <div className="py-10 text-center space-y-5 animate-panel-enter">
                <div className="w-12 h-12 rounded-full bg-orange-500/15 border border-orange-500/40 text-orange-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-xs text-zinc-400 tabular-nums">
                    Reference {submittedRef}
                  </p>
                  <h3 className="mt-2 text-2xl font-display font-bold text-white">
                    Thank you, {form.name}. Your consultation request is ready.
                  </h3>
                  <p className="mt-3 text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                    We prepared your inquiry for <strong className="text-white">{form.product}</strong>{' '}
                    ({form.deployment} deployment). This preview does not transmit emails automatically;
                    you may reach our sales desk directly at{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}`}
                      className="text-orange-400 font-medium hover:underline"
                    >
                      {COMPANY_INFO.primaryEmail}
                    </a>{' '}
                    or call <span className="font-mono tabular-nums">{COMPANY_INFO.primaryPhone}</span>.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={`mailto:${COMPANY_INFO.primaryEmail}?subject=${encodeURIComponent(
                      `Demo Request: ${form.product} (${submittedRef})`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nProduct: ${form.product}\nDeployment: ${form.deployment}\n\n${form.message}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors btn-sheen"
                  >
                    <span>Open in Email Client</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        name: '',
                        company: '',
                        email: '',
                        phone: '',
                        product: 'ZAB ERP',
                        deployment: 'Cloud',
                        message: '',
                      });
                    }}
                    className="px-5 py-3 text-sm font-medium text-zinc-200 border border-white/15 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Schedule a Consultation
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Fields marked with * are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="e.g., Rafiqul Islam"
                      className={`glass-input w-full h-11 px-3.5 rounded-xl text-sm ${
                        errors.name ? '!border-red-500' : ''
                      }`}
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Company or Group Name"
                      className="glass-input w-full h-11 px-3.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="name@company.com.bd"
                      className={`glass-input w-full h-11 px-3.5 rounded-xl text-sm ${
                        errors.email ? '!border-red-500' : ''
                      }`}
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phone: e.target.value }));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+880 1XXX XXXXXX"
                      className={`glass-input w-full h-11 px-3.5 rounded-xl text-sm font-mono ${
                        errors.phone ? '!border-red-500' : ''
                      }`}
                    />
                    {errors.phone ? (
                      <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Product or Service Interest
                    </label>
                    <select
                      id="contact-product"
                      value={form.product}
                      onChange={(e) => setForm((p) => ({ ...p, product: e.target.value }))}
                      className="glass-input w-full h-11 px-3.5 rounded-xl text-sm"
                    >
                      {!productOptions.includes(form.product) && form.product ? (
                        <option value={form.product}>{form.product}</option>
                      ) : null}
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-deployment"
                      className="block text-xs font-semibold text-zinc-300 mb-1.5"
                    >
                      Deployment Preference
                    </label>
                    <select
                      id="contact-deployment"
                      value={form.deployment}
                      onChange={(e) => setForm((p) => ({ ...p, deployment: e.target.value }))}
                      className="glass-input w-full h-11 px-3.5 rounded-xl text-sm"
                    >
                      <option value="Cloud">Cloud Hosted</option>
                      <option value="On-Premise">On-Premise Server</option>
                      <option value="Hybrid">Hybrid Setup</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-300 mb-1.5"
                  >
                    Project Scope or Questions
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Tell us about your team size, branches, current software, or compliance goals."
                    className="glass-input w-full p-3.5 rounded-xl text-sm resize-y"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer btn-sheen"
                >
                  <span>Request Live Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
