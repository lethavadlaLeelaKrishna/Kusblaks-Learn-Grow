import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, Heart } from 'lucide-react';

const About = () => {
  // Honest, new-institute facts — no unverified student/placement claims.
  const stats = [
    { icon: <Award className="w-8 h-8" />, value: '7', label: 'Courses Offered' },
    { icon: <Target className="w-8 h-8" />, value: '3-Day', label: 'Free Demo Session' },
    { icon: <Users className="w-8 h-8" />, value: 'Live', label: 'Online Classes' },
    { icon: <Heart className="w-8 h-8" />, value: '100%', label: 'Practical Learning' },
  ];

  const values = [
    { title: 'Practical Learning', desc: 'We believe in learning by doing. Every concept is backed by real-world projects and hands-on exercises.' },
    { title: 'Expert Mentorship', desc: 'Our trainers come from top tech companies and bring years of industry experience to the classroom.' },
    { title: 'Career First', desc: 'From resume building to interview prep, we support you at every step of your job search journey.' },
  ];

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">About Kusblaks</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">Empowering Careers Through Quality Tech Education</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              Kusblaks is an online software training institute dedicated to helping students and professionals build successful careers in technology. We combine practical, project-based learning with expert mentorship to deliver real results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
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
      </section>

      {/* Mission & Vision */}
      <section className="max-w-[1400px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <Target className="w-8 h-8" />, title: 'Our Mission', desc: 'To make quality tech education accessible and practical, equipping every learner with the skills and confidence to succeed in the real world.' },
            { icon: <Eye className="w-8 h-8" />, title: 'Our Vision', desc: 'To be the most trusted online learning platform, empowering millions to build fulfilling careers in technology through hands-on, industry-relevant training.' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="p-10 rounded-3xl bg-site border border-white/40 text-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-site flex items-center justify-center mb-6">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/75 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-site py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Our Values</span>
            <h2 className="text-4xl font-bold text-white mt-2">What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-site rounded-3xl p-8 border border-white/30 hover:shadow-xl transition-all bubble-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f7c948] to-[#b8860b] text-white flex items-center justify-center text-lg font-bold mb-5">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
                <p className="text-white/75 leading-relaxed text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
