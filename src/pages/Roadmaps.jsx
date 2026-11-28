import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Clock, Award } from 'lucide-react';
import { courses } from '../data/courses';

const Roadmaps = () => {
  // Derived from the course data so the roadmaps always match the courses offered
  const roadmaps = courses.map((course) => ({
    title: course.title,
    duration: course.duration,
    level: course.level,
    icon: course.icon,
    topics: course.topics.slice(0, 6),
  }));

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Learning Roadmaps</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-4">Your Path to Mastery</h1>
            <p className="text-white/75 text-lg max-w-2xl">Structured learning paths designed to take you from beginner to job-ready with hands-on projects at every step.</p>
          </motion.div>
        </div>
      </section>

      {/* Roadmaps */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {roadmaps.map((rm, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="rounded-3xl overflow-hidden border border-white/40 bg-site hover:shadow-2xl transition-all bubble-hover"
            >
              <div className="bg-site p-8 text-white border-b border-white/40">
                <div className="text-5xl mb-4">{rm.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{rm.title}</h3>
                <div className="flex items-center gap-4 text-sm text-white/75">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {rm.duration}</span>
                  <span className="flex items-center gap-1.5"><Award className="w-4 h-4" /> {rm.level}</span>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-3 mb-8">
                  {rm.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-white/75">{topic}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/courses" className="btn-gold w-full py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-white/30 transition-all flex items-center justify-center gap-2">
                  Start This Path <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Roadmaps;
