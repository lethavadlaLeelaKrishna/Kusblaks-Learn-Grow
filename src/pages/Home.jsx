import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Session from '../components/session/Session';
import {
  GraduationCap, Users, IndianRupee, Briefcase,
  ArrowRight, Clock, BarChart3, FolderKanban,
  MessageCircle, Calendar
} from 'lucide-react';
import { courses, waLink, generalMsg, FREE_SESSION } from '../data/courses';

const Home = () => {
  const featuredCourses = courses.slice(0, 4);

  const whyUs = [
    { icon: <GraduationCap className="w-7 h-7" />, title: "Practical Training", desc: "Learn by building real projects" },
    { icon: <Users className="w-7 h-7" />, title: "Experienced Trainers", desc: "Industry-relevant teaching" },
    { icon: <IndianRupee className="w-7 h-7" />, title: "Affordable Fees", desc: "High-quality training at low cost" },
    { icon: <Briefcase className="w-7 h-7" />, title: "Career Support", desc: "Resume guidance and interview tips" },
  ];

  // Real projects from github.com/lethavadlaLeelaKrishna
  const projects = [
    { name: "Aegon Order Management", tech: "HTML · JavaScript", emoji: "📦", link: "https://aegon-order-management.vercel.app" },
    { name: "Price Negotiator", tech: "Python", emoji: "🏷️", link: "https://price-negotiator.vercel.app" },
    { name: "Portfolio", tech: "React · JavaScript", emoji: "💼", link: "https://portifolio-rho-silk-11.vercel.app" },
    { name: "Emotion Detection", tech: "JavaScript", emoji: "😊", link: "https://github.com/lethavadlaLeelaKrishna/emotion-detection" },
    { name: "Kusblaks Website", tech: "React", emoji: "🎓", link: "https://github.com/lethavadlaLeelaKrishna/Kusblaks" },
  ];

  return (
    <div className="w-full bg-site">
      <Session />

      {/* Popular Courses */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-12">
          <div className="text-left">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Our Courses</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Popular Courses at Kusblaks</h2>
            <p className="text-white/75 mt-3 max-w-md">Practical, job-oriented training with real-world projects.</p>
          </div>
          <Link to="/courses" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-white border border-white px-5 py-2.5 rounded-xl hover:bg-white/10 transition-all">
            View All Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ delay: idx * 0.08 }}
              className={`rounded-3xl border p-7 cursor-pointer relative overflow-hidden transition-all bubble-hover ${
                course.featured
                  ? 'bg-site border-white/60 text-white shadow-2xl shadow-white/30'
                  : 'bg-site border-white/40 hover:shadow-xl hover:border-white'
              }`}
            >
              {course.badge && (
                <span className="absolute top-4 right-4 text-[10px] font-bold px-2 py-1 rounded-full bg-white/10 text-white uppercase tracking-wider">
                  {course.badge}
                </span>
              )}
              <div className="text-5xl mb-5">{course.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{course.title}</h3>
              <p className="text-sm mb-5 leading-relaxed text-white/75">{course.desc}</p>

              <div className="flex flex-col gap-2 mb-5 text-xs text-white/75">
                <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {course.duration}</div>
                <div className="flex items-center gap-2"><BarChart3 className="w-3.5 h-3.5" /> {course.level}</div>
                <div className="flex items-center gap-2"><FolderKanban className="w-3.5 h-3.5" /> {course.type}</div>
              </div>

              <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-xl bg-white/10 border border-white/40 text-xs font-semibold text-white">
                <Calendar className="w-3.5 h-3.5 text-white" /> {FREE_SESSION}
              </div>

              <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{course.price}</span>
                  <span className="text-sm line-through text-white">{course.oldPrice}</span>
                </div>
              </div>

              <Link
                to={`/course/${course.id}`}
                className="btn-gold mt-5 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                Enroll Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us + CTA */}
      <section id="why-us" className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Why Choose Kusblaks</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-10">Your Success is Our Priority</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {whyUs.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-start gap-3"
                >
                  <div className="w-14 h-14 rounded-2xl bg-site flex items-center justify-center text-white">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-site rounded-3xl p-8 flex flex-col justify-center h-fit lg:sticky lg:top-28 border border-white/40"
          >
            <h3 className="text-2xl font-bold text-white mb-3">Start Your Journey Today</h3>
            <p className="text-sm text-white/75 mb-8 leading-relaxed">
              Join our free demo class and experience our teaching style.
            </p>
            <Link to="/contact" className="btn-gold bubble-hover w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-white/30 transition-all mb-4">
              <Calendar className="w-5 h-5" /> Book Free Demo Class
            </Link>
            <a
              href={waLink(generalMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-green-50 text-green-600 border border-white font-semibold flex items-center justify-center gap-2 hover:bg-green-100 transition-all"
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Student Projects */}
      <section id="projects" className="bg-site py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div className="text-left">
              <span className="text-xs font-semibold text-white tracking-widest uppercase">Projects</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Real Projects. Real Skills.</h2>
              <p className="text-white/75 mt-3 max-w-xl">Explore real projects from our GitHub — the same practical, hands-on work you'll build in our courses.</p>
            </div>
            <Link to="/projects" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-white border border-white px-5 py-2.5 rounded-xl hover:bg-white/10 transition-all">
              View More Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {projects.map((proj, idx) => (
              <motion.a
                key={idx}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ delay: idx * 0.08 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-[#b8860b] to-[#8a6d0b] flex items-center justify-center text-5xl mb-3 overflow-hidden relative">
                  <span className="group-hover:scale-110 transition-transform">{proj.emoji}</span>
                  <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-white/15 transition-all" />
                </div>
                <h3 className="font-semibold text-white text-sm">{proj.name}</h3>
                <p className="text-xs text-white/75 mt-1">{proj.tech}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-site py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Student Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Be Our First Success Story</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-site rounded-3xl p-10 border border-white/30 text-center max-w-2xl mx-auto bubble-hover"
          >
            <p className="text-lg font-semibold text-white mb-3">Our first batch is starting soon.</p>
            <p className="text-white/75 text-sm leading-relaxed mb-6">
              Kusblaks is a newly launched institute. We're honest about that — so instead of made-up reviews,
              we'd rather earn yours. Join the free 3-day demo and be one of our first success stories.
            </p>
            <Link to="/contact" className="btn-gold px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-all">
              Book a Free Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA Strip */}
      <section id="contact" className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Ready to Start Learning?</h2>
            <p className="text-white/75 text-lg">Book a free demo class and take the first step toward your tech career.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/contact" className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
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

export default Home;
