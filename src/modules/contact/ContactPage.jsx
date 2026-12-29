import React, { useState } from 'react';
import ChatBot from '../ChatBot';
import { PRODUCTS } from '../marketplace/data/products';
import {
  Store,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

const initialFormState = {
  name: '',
  email: '',
  subject: 'Order Inquiry',
  orderNumber: '',
  message: '',
};

const contactCards = [
  {
    title: 'Email Support',
    detail: 'support@vervemart.example',
    subtext: 'Average response time under 24 hours',
    href: 'mailto:support@vervemart.example',
    icon: Mail,
  },
  {
    title: 'Phone Line',
    detail: '+855 12 345 678',
    subtext: 'Mon–Fri, 9:00 AM – 6:00 PM (ICT)',
    href: 'tel:+85512345678',
    icon: Phone,
  },
  {
    title: 'Office Location',
    detail: '123 Commerce Blvd, Suite 400',
    subtext: 'Phnom Penh, Cambodia',
    href: null,
    icon: MapPin,
  },
];

const faqs = [
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 3–5 business days, while express shipping is available at checkout.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: 'Yes, unused items in original packaging can be returned within 30 days of delivery.',
  },
  {
    q: 'Where can I check my order status?',
    a: 'Include your order number in the form below and our support team will look it up right away.',
  },
];

export default function ContactPage({ onBackToShop }) {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [lastTicket, setLastTicket] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters so we can assist you.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const ticketCode = `VM-${Math.floor(100000 + Math.random() * 900000)}`;
    setLastTicket({ ...form, ticketCode });
    setSubmitted(true);
    setForm(initialFormState);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navbar with VerveMart Logo */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToShop}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition-colors">
              <Store className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-slate-900">
                Verve<span className="text-emerald-600">Mart</span>
              </span>
              <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                Marketplace
              </span>
            </div>
          </button>

          {onBackToShop && (
            <button
              type="button"
              onClick={onBackToShop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Marketplace</span>
            </button>
          )}
        </div>
      </header>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-white to-slate-50 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            VerveMart Support
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Contact Us
              </h1>
              <p className="mt-2.5 text-base text-slate-600 max-w-2xl">
                Have a question about an order, product, return, or partnership? Send us a message and our team will respond promptly.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 shadow-2xs shrink-0">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Support Hours: Mon–Fri, 9 AM – 6 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Info & FAQ */}
          <div className="lg:col-span-4 space-y-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              const content = (
                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-sm transition-all flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-slate-900">{card.title}</h2>
                    <p className="text-sm font-medium text-slate-700 mt-0.5 truncate">{card.detail}</p>
                    <p className="text-xs text-slate-500 mt-1">{card.subtext}</p>
                  </div>
                </div>
              );

              if (card.href) {
                return (
                  <a key={card.title} href={card.href} className="block">
                    {content}
                  </a>
                );
              }
              return <div key={card.title}>{content}</div>;
            })}

            {/* FAQ Card */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
              <div className="flex items-center gap-2 mb-3.5">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                <h2 className="text-sm font-semibold text-slate-900">Quick Answers</h2>
              </div>
              <div className="divide-y divide-slate-100">
                {faqs.map((faq) => (
                  <div key={faq.q} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold text-slate-800">{faq.q}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 px-4 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  Ticket #{lastTicket?.ticketCode}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  Message Received
                </h2>
                <p className="text-sm text-slate-600 mt-2 max-w-md">
                  Thank you{lastTicket?.name ? `, ${lastTicket.name}` : ''}. We have logged your inquiry and will reply to{' '}
                  <span className="font-semibold text-slate-800">{lastTicket?.email}</span> within 24 hours.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  {onBackToShop && (
                    <button
                      type="button"
                      onClick={onBackToShop}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
                    >
                      Return to Store
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Send a Message</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fields marked with * are required.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg font-medium self-start sm:self-auto">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Direct Support</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-slate-50/50 focus:bg-white outline-none transition ${
                        errors.name
                          ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/15'
                          : 'border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@mail.com"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-slate-50/50 focus:bg-white outline-none transition ${
                        errors.email
                          ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/15'
                          : 'border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Topic
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-slate-50/50 focus:bg-white outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition"
                    >
                      <option>Order Inquiry</option>
                      <option>Product Question</option>
                      <option>Returns &amp; Refunds</option>
                      <option>Business / Wholesale</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="orderNumber" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Order Number <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="orderNumber"
                      name="orderNumber"
                      type="text"
                      value={form.orderNumber}
                      onChange={handleChange}
                      placeholder="#ORD-1042"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-slate-50/50 focus:bg-white outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-slate-50/50 focus:bg-white outline-none transition resize-none ${
                      errors.message
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/15'
                        : 'border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    By submitting, you agree to our standard customer support terms.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
          <ChatBot products={PRODUCTS} />
    </div>

  );
}
