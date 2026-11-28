import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap, Users, IndianRupee, Briefcase, Monitor, Award,
  CheckCircle, ArrowRight, Calendar, MessageCircle, ShieldCheck
} from 'lucide-react';
import { waLink, generalMsg } from '../data/courses';

const WhyUs = () => {
  const reasons = [
    { icon: <GraduationCap className="w-7 h-7" />, title: 'Practical Training', desc: 'Learn by building real projects — not just theory. Every concept is applied hands-on in class.' },
    { icon: <Users className="w-7 h-7" />, title: 'Experienced Trainers', desc: 'Trainers from the industry who teach job-relevant skills and mentor you personally.' },
    { icon: <IndianRupee className="w-7 h-7" />, title: 'Affordable Fees', desc: 'High-quality, job-oriented training at student-friendly prices with no hidden costs.' },
    { icon: <Briefcase className="w-7 h-7" />, title: 'Career Support', desc: 'Resume building, interview preparation and career guidance to start your tech journey.' },
    { icon: <Monitor className="w-7 h-7" />, title: 'Live Online Classes', desc: 'Interactive live sessions with recordings, doubt support and flexible batch timings.' },
    { icon: <Award className="w-7 h-7" />, title: 'Certification', desc: 'Get a course completion certificate that adds real value to your resume.' },
  ];

  // Honest, new-institute facts — no unverified student/placement claims.
  const stats = [
    { icon: <GraduationCap className="w-8 h-8" />, value: '7', label: 'Courses Offered' },
    { icon: <Calendar className="w-8 h-8" />, value: '3-Day', label: 'Free Demo Session' },
    { icon: <Monitor className="w-8 h-8" />, value: 'Live', label: 'Online Classes' },
    { icon: <ShieldCheck className="w-8 h-8" />, value: 'Certificate', label: 'On Completion' },
  ];

  const promises = [
    'Free demo class before you enroll',
    'Real-world projects in every course',
    'Doubt-clearing and mentorship support',
    'Resume and interview preparation',
    'Course completion certificate',
    'Affordable and transparent fees',
  ];

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Why Choose Kusblaks</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">Your Success is Our Priority</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              We focus on practical, job-oriented learning that gets you real results. From hands-on projects to career
              support, everything at Kusblaks is designed to make you career-ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reasons */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-site rounded-3xl p-8 border border-white/40 hover:border-white hover:shadow-2xl hover:shadow-white/20 transition-all bubble-hover"
            >
              <div className="w-14 h-14 rounded-2xl bg-site flex items-center justify-center text-white mb-5">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-site py-16 border-y border-white/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6 rounded-3xl bg-site border border-white/30 bubble-hover"
              >
                <div className="w-16 h-16 rounded-2xl bg-site flex items-center justify-center text-white mx-auto mb-4">
                  {s.icon}
                </div>
                <p className="text-4xl font-bold text-white mb-1">{s.value}</p>
                <p className="text-sm text-white/75">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
            <div className="w-14 h-14 rounded-2xl bg-site flex items-center justify-center text-white mb-6">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">Our Promise to Every Student</h2>
            <p className="text-white/75 leading-relaxed mb-8">
              We keep things simple and honest — practical skills, real projects and genuine support so you can build a
              successful career in technology.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-white/30 transition-all inline-flex items-center gap-2"
              >
                Explore Courses <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl bg-site border border-white/40 text-white font-semibold hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" /> Book Free Demo
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {promises.map((p, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-site border border-white/30">
                <CheckCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <span className="text-sm text-white/75 leading-relaxed">{p}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Ready to Start Learning?</h2>
            <p className="text-white/75 text-lg">Book a free demo class and experience our teaching style.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" /> Book Free Demo
            </Link>
            <a
              href={waLink(generalMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyUs;
