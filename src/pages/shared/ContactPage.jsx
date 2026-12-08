import React, { useState } from 'react';
import SEO from '../../components/ui/SEO';
import { Mail, Phone, Send, CheckCircle, AlertTriangle, MessageSquare } from 'lucide-react';
import DirectContactBanner from '../../components/common/DirectContactBanner';
import { METROMITRA_OFFICES } from '../../config/offices';

const SERVICE_OPTIONS = [
  'General Enquiry',
  'Hire an Individual Worker',
  'Hire a Team (Contractors/Corporate)',
  'Worker Registration/Support',
  'Partnership Opportunities',
  'Other'
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Valid phone number required';
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const set = (f, v) => setForm(prev => ({ ...prev, [f]: v }));

  const contacts = [
    { icon: MessageSquare, label: 'WhatsApp', value: '+91 93314 88999', note: 'Chat with us directly', href: 'https://wa.me/919331488999?text=Hello%20Metro%20Mitra', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
    { icon: Phone, label: 'Phone / Helpline', value: '+91 93314 88999', note: 'Available during business hours', href: 'tel:+919331488999', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
    { icon: Mail, label: 'Support Email', value: 'support@metromitra.com', note: 'Drop us a line anytime', href: 'mailto:support@metromitra.com', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  ];

  return (
    <>
      <SEO
        title="Contact Metro Mitra - Get In Touch"
        description="Contact Metro Mitra for help with hiring workers, finding jobs, or enterprise workforce enquiries."
        canonicalPath="/contact"
        indexable={true}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#f8fbfe] via-white to-[#eef7fb] pt-32 pb-16 lg:pt-32 lg:pb-0 overflow-x-clip border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-stretch">
            <div className="max-w-2xl lg:pt-16 lg:pb-56 xl:pl-12 flex flex-col justify-start">
              <div>
                <span className="inline-flex items-center rounded-full px-4 py-1.5 bg-emerald-50 text-emerald-600 text-xs sm:text-sm font-bold tracking-wide mb-6 border border-emerald-100 uppercase">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2" />
                  Contact Us
                </span>
                
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] mb-6 tracking-tight">
                  Get In Touch
                </h1>
                
                <p className="text-lg text-slate-500 mb-8 max-w-lg leading-relaxed font-medium">
                  Have a question, a workforce requirement, or need help getting started? Reach out to us.
                </p>
              </div>
            </div>

            <div className="relative w-full h-full flex items-end justify-center lg:justify-end mt-8 lg:mt-0 animate-slide-up-fade opacity-0" style={{ animationFillMode: 'forwards' }}>
              <img 
                src="/contact-hero.webp" 
                alt="Contact Metro Mitra" 
                className="w-full max-w-[900px] h-auto object-contain transform origin-bottom lg:scale-[1.1] xl:scale-[1.2] 2xl:scale-[1.25] xl:translate-x-[5%] xl:translate-y-[0%]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 max-w-5xl py-12">

        {/* Direct Worker Contact Banner — Right After Hero */}
        <DirectContactBanner variant="default" />

        {/* Contact cards */}
        <section className="mb-16 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contacts.map(({ icon: Icon, label, value, note, href, color, bg, border }) => (
              <a
                key={label}
                href={href}
                target={label === 'WhatsApp' ? '_blank' : '_self'}
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (label === 'WhatsApp' && typeof window !== 'undefined') {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open_whatsapp_modal', { detail: { intent: 'SUPPORT' } }));
                  }
                }}
                className={`block ${bg} border ${border} rounded-2xl p-6 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer`}
              >
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center mb-3 shadow-sm">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <p className="font-bold text-slate-900 text-sm mb-1">{label}</p>
                <p className="font-semibold text-slate-700 mb-2">{value}</p>
                <p className="text-xs text-slate-400">{note}</p>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {METROMITRA_OFFICES.map((office) => (
              <a
                key={office.key}
                href={office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-emerald-50 border border-emerald-200 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm">
                    <img src="/google-maps-icon.webp" alt={office.badge} width={20} height={20} className="w-5 h-5 object-contain" />
                  </div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200">
                    {office.badge}
                  </span>
                </div>
                <p className="font-semibold text-slate-900 mb-1">{office.shortLabel}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{office.fullAddress}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="mb-16">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-10 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Send a Message</h2>
            <p className="text-slate-500 mb-8">Fill in the form and we'll get back to you shortly.</p>

            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Received!</h3>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 text-center">
                  <p className="text-emerald-800 text-sm">
                    We have received your message and will get back to you shortly.
                  </p>
                </div>
                <button onClick={() => { setForm({ name: '', phone: '', email: '', service: '', message: '' }); setSubmitted(false); }} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name *</label>
                  {errors.name && <p className="text-red-600 text-xs mb-1">{errors.name}</p>}
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 border ${errors.name ? 'border-red-400' : 'border-slate-300'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number *</label>
                  {errors.phone && <p className="text-red-600 text-xs mb-1">{errors.phone}</p>}
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => set('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-400' : 'border-slate-300'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                  {errors.email && <p className="text-red-600 text-xs mb-1">{errors.email}</p>}
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                    placeholder="Your email address"
                    className={`w-full px-4 py-3 border ${errors.email ? 'border-red-400' : 'border-slate-300'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Service of Interest</label>
                  <select
                    value={form.service}
                    onChange={e => set('service', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-colors bg-white"
                  >
                    <option value="">Select (optional)</option>
                    {SERVICE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Message *</label>
                  {errors.message && <p className="text-red-600 text-xs mb-1">{errors.message}</p>}
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={e => set('message', e.target.value)}
                    placeholder="Describe how we can help..."
                    className={`w-full px-4 py-3 border ${errors.message ? 'border-red-400' : 'border-slate-300'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-colors resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
                <p className="text-xs text-slate-400 text-center">
                  We aim to respond within 24 hours.
                </p>
              </form>
            )}
          </div>
        </section>

        {/* Quick FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Common Questions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { q: 'How do I book a service?', a: 'Browse services at /services, select your task, and complete the request form.' },
              { q: 'How do I find jobs?', a: 'Visit /jobs and browse available roles. Download the Worker App to apply.' },
              { q: 'How do I hire multiple workers?', a: 'Go to /for-contractors or /for-companies for team-level workforce solutions.' },
            ].map(({ q, a }) => (
              <div key={q} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <p className="font-bold text-slate-900 text-sm mb-2">{q}</p>
                <p className="text-slate-600 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </>
  );
}
