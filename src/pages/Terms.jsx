import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollText, ArrowLeft } from 'lucide-react';

const sections = [
  {
    title: 'Acceptance of Terms',
    body: 'By using the Kusblaks website or enrolling in any of our courses, you agree to these Terms & Conditions. If you do not agree, please do not use our services.',
  },
  {
    title: 'Courses and Enrollment',
    body: 'Course content, batch timings, duration and trainers may change from time to time. Enrollment is confirmed only after we acknowledge your registration and record your payment.',
  },
  {
    title: 'Fees and Payments',
    body: 'Course fees are displayed on the website and may be revised. Fees paid are non-refundable unless stated otherwise in writing by Kusblaks.',
  },
  {
    title: 'Intellectual Property',
    body: 'All course material, recordings, notes and other content shared with you are the property of Kusblaks and are for your personal learning only. Recording or redistributing them is not permitted.',
  },
  {
    title: 'Student Conduct',
    body: 'We expect all students to be respectful and honest during classes, projects and assessments. Kusblaks may cancel access for anyone who misuses the platform or behaves inappropriately.',
  },
  {
    title: 'Contact',
    body: 'For any questions about these terms, please reach out to us through the Contact page or on WhatsApp.',
  },
];

const Terms = () => {
  return (
    <div className="bg-site min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Legal</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">Terms & Conditions</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              Please read these terms carefully before using our website or enrolling in a course.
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
                <ScrollText className="w-5 h-5 text-white" />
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

export default Terms;
