import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

const sections = [
  {
    title: 'Information We Collect',
    body: 'When you enquire about a course, book a free demo or register on Kusblaks, we may collect your name, email address, phone number and the message you send us. We only collect what is needed to respond to you and to deliver our training services.',
  },
  {
    title: 'How We Use Your Information',
    body: 'Your details are used to contact you about courses, demo classes, fees and class schedules. We may share updates about new batches or offers. We do not sell or rent your personal information to anyone.',
  },
  {
    title: 'Data Security',
    body: 'We take reasonable measures to keep your information safe and restrict access to it. However, no method of transmission over the internet is completely secure, so we cannot guarantee absolute security.',
  },
  {
    title: 'Third-Party Services',
    body: 'Some conversations take place over WhatsApp and other third-party platforms. Their own privacy policies apply to the data you share there, and we encourage you to review them.',
  },
  {
    title: 'Your Choices',
    body: 'You may ask us to update or delete your information at any time. Simply contact us and we will action your request.',
  },
];

const Privacy = () => {
  return (
    <div className="bg-site min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Legal</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">Privacy Policy</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              This policy explains how Kusblaks collects, uses and protects the information you share with us.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-[900px] mx-auto px-6 py-20">
        <div className="flex flex-col gap-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-site rounded-3xl border border-white/40 p-8 bubble-hover"
            >
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-5 h-5 text-white" />
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">{section.body}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-white/60 mt-10">Last updated: 2026</p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 text-sm font-semibold text-white hover:bg-white/10 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </section>
    </div>
  );
};

export default Privacy;
