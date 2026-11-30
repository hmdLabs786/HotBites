import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageSquare, Mail, Send, CheckCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import Button from '../components/ui/Button';
import usePageTitle from '../utils/usePageTitle';
import { sanitizeName, sanitizePhone, sanitizeText } from '../utils/sanitize';

const Contact = () => {
  usePageTitle(
    'Contact & Location — Nazimabad No. 5 | Hot Bites Karachi',
    'Visit Hot Bites in Nazimabad No. 5, Karachi or contact helpline +92 309 2792622 for food deliveries, reservations, and catering.'
  );

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanData = {
      name: sanitizeName(formData.name, 50),
      phone: sanitizePhone(formData.phone, 20),
      subject: sanitizeText(formData.subject, 50),
      message: sanitizeText(formData.message, 500),
    };
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', subject: 'General Inquiry', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-brand-orange text-xs font-heading font-bold uppercase tracking-wider">
          Get in Touch
        </span>
        <h1 className="font-heading font-black text-3xl sm:text-5xl text-white">
          Visit or <span className="text-ember-gradient">Call Us</span>
        </h1>
        <p className="text-sm text-zinc-400">
          Have a question about our menu, party orders, or delivery in Nazimabad? We're available 7 days a week till late night!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Location Card */}
          <div className="p-6 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center text-brand-orange">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-white text-base">Nazimabad Branch</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {RESTAURANT_INFO.address}
            </p>
            <div className="text-[11px] text-zinc-500 pt-1">
              Serving: Nazimabad #1-5, North Nazimabad, Liaquatabad & nearby.
            </div>
          </div>

          {/* Phone & Timings */}
          <div className="p-6 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-yellow/15 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-white text-base">Direct Phone & WhatsApp</h3>
            <div className="space-y-1">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="font-heading font-extrabold text-lg text-brand-orange hover:underline block"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-zinc-400">
                Helpline for deliveries, table reservations & catering inquiries.
              </p>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="p-6 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-white text-base">Kitchen Operating Hours</h3>
            <div className="space-y-1 text-xs text-zinc-300">
              <div className="flex justify-between">
                <span>Monday – Sunday:</span>
                <strong className="text-white">12:00 PM – 03:00 AM</strong>
              </div>
              <div className="flex justify-between text-zinc-400 pt-1 border-t border-white/5">
                <span>Dine-in & Takeaway:</span>
                <span>Open till 2:30 AM</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Night Delivery:</span>
                <span className="text-brand-orange font-bold">Open till 3:00 AM</span>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Box */}
          <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-white block">Prefer WhatsApp?</span>
              <span className="text-[11px] text-zinc-400">Chat directly with our kitchen manager</span>
            </div>
            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-heading font-bold flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat Now</span>
            </a>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-white">Send Us a Message</h2>
              <p className="text-xs text-zinc-400 mt-1">
                For feedback, catering quotes, or corporate lunch bookings.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center space-y-3 animate-fadeIn">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-heading font-bold text-lg text-white">Message Sent Successfully!</h3>
                <p className="text-xs text-zinc-300">
                  Thank you for reaching out. The Hot Bites team will respond to your Karachi contact number promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Asad Ali"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 3XX XXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-300">Inquiry Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                  >
                    <option value="General Inquiry">General Question / Feedback</option>
                    <option value="Party / Bulk Order">Party / Catering / Bulk Order</option>
                    <option value="Delivery Status">Delivery Inquiries</option>
                    <option value="Complaints / Quality">Quality or Service Feedback</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-300">Your Message</label>
                  <textarea
                    required
                    rows="5"
                    placeholder="Tell us what you need or give us your suggestions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" icon={Send} iconPosition="right">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
