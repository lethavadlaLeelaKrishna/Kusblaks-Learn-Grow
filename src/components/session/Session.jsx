import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Monitor, FolderOpen, Award, Briefcase } from 'lucide-react';
import { waLink } from '../../data/courses';

const techIcons = [
  { name: 'React', emoji: '⚛️', color: 'bg-[#d4af37]', top: '5%', left: '60%', delay: 0 },
  { name: 'JavaScript', emoji: '🟨', color: 'bg-[#b8860b]', top: '15%', left: '85%', delay: 0.3 },
  { name: 'HTML', emoji: '🌐', color: 'bg-[#f7c948]', top: '5%', left: '35%', delay: 0.6 },
  { name: 'CSS', emoji: '🎨', color: 'bg-[#8a6d0b]', top: '40%', left: '90%', delay: 0.9 },
  { name: 'SQL', emoji: '🗄️', color: 'bg-[#e8c766]', top: '30%', left: '70%', delay: 1.2 },
  { name: 'AI', emoji: '🤖', color: 'bg-[#c9a227]', top: '55%', left: '85%', delay: 1.5 },
  { name: 'IAM', emoji: '🔐', color: 'bg-[#a37c0c]', top: '70%', left: '92%', delay: 1.8 },
];

const features = [
  { icon: <Monitor className="w-4 h-4" />, label: 'Live Online Classes' },
  { icon: <FolderOpen className="w-4 h-4" />, label: 'Hands-on Projects' },
  { icon: <Award className="w-4 h-4" />, label: 'Course Certificate' },
  { icon: <Briefcase className="w-4 h-4" />, label: 'Career Guidance' },
];

const Session = () => {
  return (
    <section className="relative bg-gradient-hero overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-site rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-site rounded-full blur-[100px]" />

      <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-left z-10"
        >
          <span className="inline-block text-xs font-semibold text-white tracking-[0.2em] uppercase mb-5">
            Online Software Training Institute
          </span>

          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
            <span className="block text-white">Learn Tech Skills</span>
            <span className="block text-white">Build Real Projects</span>
            <span className="block text-white">Grow with AI</span>
          </h1>

          <p className="text-white/75 text-lg max-w-lg mb-8 leading-relaxed">
            Build real-world projects. Gain in-demand skills.
            <br />
            Launch your career with Kusblaks.
          </p>

          {/* Feature Chips */}
          <div className="flex flex-wrap gap-4 mb-10">
            {features.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-site border border-white/15 text-white text-xs"
              >
                <span className="text-white">{f.icon}</span>
                {f.label}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold bubble-hover flex items-center gap-2 px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-white/30 hover:scale-105 transition-all">
              Book a Free Demo Class <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={waLink("Hi Sir/Madam, I'd like to watch the intro video about your courses. Could you please share it?")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-site border border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
            >
              <PlayCircle className="w-5 h-5 text-white" />
              Watch Intro Video
            </a>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="flex-1 relative w-full max-w-xl"
        >
          {/* Person Image */}
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
            <img
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A+young+Indian+software+developer+smiling+and+working+on+a+laptop+in+a+bright+modern+office+with+large+windows+and+natural+daylight+clean+minimal+workspace+soft+blue+and+white+tones+photorealistic+portrait+high+fidelity&image_size=square_hd"
              alt="Software Developer"
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#b8860b]/40 via-transparent to-transparent" />
          </div>

          {/* Floating Tech Icons */}
          {techIcons.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: tech.delay, duration: 0.5 }}
              className="absolute z-20"
              style={{ top: tech.top, left: tech.left }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, delay: idx * 0.2, repeat: Infinity, ease: "easeInOut" }}
                className={`w-14 h-14 ${tech.color} rounded-2xl flex items-center justify-center text-2xl shadow-xl border border-white/20 backdrop-blur-sm`}
              >
                {tech.emoji}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="border-t border-white/15 bg-site backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Monitor className="w-7 h-7" />, value: '100%', label: 'Online Classes' },
            { icon: <Briefcase className="w-7 h-7" />, value: 'Live', label: 'Doubt Support' },
            { icon: <FolderOpen className="w-7 h-7" />, value: 'Real-World', label: 'Projects & Assignments' },
            { icon: <Award className="w-7 h-7" />, value: 'Certificate', label: 'Upon Completion' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="text-white">{stat.icon}</div>
              <div>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/75">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Session;
