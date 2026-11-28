import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, MessageCircle, Clock, Send, User } from 'lucide-react';
import { waLink, generalMsg } from '../data/courses';

const initialForm = { name: '', email: '', phone: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef(null);

  // useRef + useEffect: focus the first field when the page mounts
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear the field error as the user types
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // Forms + validation
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^\d{10,15}$/.test(form.phone.replace(/[\s+-]/g, ''))) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim()) next.message = 'Please tell us what you need.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const msg =
      `Hi Sir/Madam, I would like to enquire about Kusblaks courses.\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Message: ${form.message}`;
    window.open(waLink(msg), '_blank');
    setSubmitted(true);
  };

  const baseInput =
    'w-full rounded-xl py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:bg-white/15 transition-all';
  const inputClass = (field) =>
    `${baseInput} border ${
      errors[field] ? 'border-red-400 bg-red-500/10' : 'border-white/40 bg-white/10 focus:border-white'
    }`;

  const details = [
    { icon: <MapPin className="w-6 h-6" />, label: 'Visit Us', value: 'Guntur, Andhra Pradesh, India' },
    { icon: <Mail className="w-6 h-6" />, label: 'Email Us', value: 'kusblaks@gmail.com' },
    { icon: <Phone className="w-6 h-6" />, label: 'Call Us', value: '+91 85000 60783' },
    { icon: <Clock className="w-6 h-6" />, label: 'Class Hours', value: 'Mon – Sat, 9:00 AM – 8:00 PM' },
  ];

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Contact Us</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">Get in Touch</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              Have a question about our courses, fees or free demo classes? Reach out to us — we're happy to help you
              start your learning journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {details.map((d, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-site rounded-3xl p-7 border border-white/40 hover:border-white hover:shadow-2xl hover:shadow-white/20 transition-all bubble-hover"
            >
              <div className="w-12 h-12 rounded-2xl bg-site flex items-center justify-center text-white mb-4">
                {d.icon}
              </div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">{d.label}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{d.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Form + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-site rounded-3xl border border-white/40 p-8 md:p-10"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
            <p className="text-sm text-white/75 mb-8">Fill in the form and we'll get back to you on WhatsApp.</p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="text-left">
                  <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
                    <input
                      ref={nameInputRef}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`${inputClass('name')} pl-11 pr-4`}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-400 mt-2">{errors.name}</p>}
                </div>
                <div className="text-left">
                  <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className={`${inputClass('phone')} pl-11 pr-4`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-400 mt-2">{errors.phone}</p>}
                </div>
              </div>

              <div className="text-left">
                <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputClass('email')} pl-11 pr-4`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-400 mt-2">{errors.email}</p>}
              </div>

              <div className="text-left">
                <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us what you'd like to learn..."
                  className={`${inputClass('message')} px-4 resize-none`}
                />
                {errors.message && <p className="text-xs text-red-400 mt-2">{errors.message}</p>}
              </div>

              {/* Conditional rendering: success message after a valid submit */}
              {submitted && (
                <p className="text-xs text-green-400 bg-green-500/10 border border-green-400/40 rounded-lg px-4 py-2">
                  Thanks! We're opening WhatsApp so you can send your enquiry.
                </p>
              )}

              <button
                type="submit"
                className="btn-gold bubble-hover w-full py-3.5 rounded-xl font-semibold hover:shadow-xl hover:shadow-white/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" /> Send Message
              </button>
            </form>
          </motion.div>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-site rounded-3xl border border-white/40 p-8">
              <h3 className="text-xl font-bold text-white mb-3">Prefer to Chat?</h3>
              <p className="text-sm text-white/75 mb-6 leading-relaxed">
                Message us directly on WhatsApp for quick answers about courses, fees and demo classes.
              </p>
              <a
                href={waLink(generalMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-sm font-semibold text-white hover:shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>

            <div className="bg-site rounded-3xl border border-white/40 p-8">
              <h3 className="text-xl font-bold text-white mb-3">Office Location</h3>
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-[#b8860b] to-[#8a6d0b] flex items-center justify-center mb-5">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <span className="text-sm text-white/75">Guntur, Andhra Pradesh, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
