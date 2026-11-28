import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Clock, BarChart3, FolderKanban, CheckCircle2,
  ArrowRight, MessageCircle, Calendar, Award, Users
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { getCourseById, waLink, courseMsg, generalMsg, FREE_SESSION } from '../data/courses';
import { addEnrollment, selectIsEnrolled } from '../store/enrollmentsSlice';

const CourseDetail = () => {
  const { id } = useParams();
  const course = getCourseById(id);
  const dispatch = useDispatch();
  const enrolled = useSelector(selectIsEnrolled(id));

  const handleEnroll = () => {
    if (!course) return;
    dispatch(addEnrollment({ id: course.id, title: course.title, price: course.price }));
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-site">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Course Not Found</h1>
          <Link to="/courses" className="text-white font-semibold hover:underline">
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                {course.badge && (
                  <span className="inline-block text-[11px] font-bold px-3 py-1 rounded-full bg-white/10 text-white uppercase tracking-wider mb-4">
                    {course.badge}
                  </span>
                )}
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{course.title}</h1>
                <p className="text-white/75 text-lg leading-relaxed max-w-2xl">{course.longDesc}</p>

                <div className="flex flex-wrap gap-6 mt-8">
                  <div className="flex items-center gap-2 text-white">
                    <Clock className="w-5 h-5 text-white" />
                    <span className="text-sm">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <BarChart3 className="w-5 h-5 text-white" />
                    <span className="text-sm">{course.level}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <FolderKanban className="w-5 h-5 text-white" />
                    <span className="text-sm">{course.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <Award className="w-5 h-5 text-white" />
                    <span className="text-sm">Certificate Included</span>
                  </div>
                </div>

                {/* Honest note — no unverified ratings */}
                <div className="flex items-center gap-2 mt-6 text-sm text-white/75">
                  <Calendar className="w-4 h-4 text-white" />
                  Newly launched — start with a {FREE_SESSION}
                </div>
              </motion.div>
            </div>

            {/* Right: Enroll Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-site rounded-3xl p-7 shadow-2xl h-fit lg:sticky lg:top-28 bubble-hover border border-white/40"
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">{course.icon}</div>
                <h3 className="text-xl font-bold text-white">{course.title}</h3>
              </div>

              <div className="flex items-end justify-center gap-3 mb-4">
                <span className="text-4xl font-bold text-white">{course.price}</span>
                <span className="text-lg line-through text-white mb-1">{course.oldPrice}</span>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white bg-white/10 rounded-lg px-3 py-2 mb-3 border border-white/40">
                <Calendar className="w-4 h-4 text-white" /> {FREE_SESSION} · Try Before You Enroll
              </div>

              <div className="text-xs text-white font-semibold bg-site rounded-lg px-3 py-2 text-center mb-6 border border-white/30">
                Save up to 60% · Limited Time Offer
              </div>

              <button
                type="button"
                onClick={handleEnroll}
                disabled={enrolled}
                className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 mb-3 ${
                  enrolled
                    ? 'bg-white text-[#0f0c29] cursor-default'
                    : 'btn-gold hover:shadow-xl hover:shadow-white/30'
                }`}
              >
                {enrolled ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Enrolled
                  </>
                ) : (
                  <>
                    Enroll Now <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <a
                href={waLink(courseMsg(course.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-green-50 text-green-600 border border-white font-semibold flex items-center justify-center gap-2 hover:bg-green-100 transition-all"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>

              <div className="grid grid-cols-2 gap-3 mt-6 text-center">
                <div className="p-3 rounded-xl bg-site border border-white/30">
                  <Users className="w-5 h-5 text-white mx-auto mb-1" />
                  <p className="text-xs text-white/75">Small Batches</p>
                </div>
                <div className="p-3 rounded-xl bg-site border border-white/30">
                  <Calendar className="w-5 h-5 text-white mx-auto mb-1" />
                  <p className="text-xs text-white/75">Live Classes</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* What You'll Learn */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">What You'll Learn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                    <span className="text-sm text-white/75">{h}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Course Topics */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Course Curriculum</h2>
              <div className="rounded-3xl border border-white/40 overflow-hidden">
                {course.topics.map((topic, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 px-6 py-4 ${
                      i !== course.topics.length - 1 ? 'border-b border-white/20' : ''
                    } hover:bg-white/10 transition-colors`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-site text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-white/75">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Projects You'll Build</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.projects.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl bg-site border border-white/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-site flex items-center justify-center text-white mb-3">
                      <FolderKanban className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-white">{p}</h3>
                    <p className="text-xs text-white/75 mt-1">Hands-on real-world project</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="p-7 rounded-3xl bg-site border border-white/30">
              <h3 className="text-lg font-bold text-white mb-4">Course Includes</h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> {FREE_SESSION} (no cost)</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> {course.duration} of live classes</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> {course.projects.length}+ real projects</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> Certificate of completion</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> Lifetime access to recordings</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> Doubt support & mentorship</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> Career guidance</li>
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-site border border-white/40 text-white">
              <h3 className="text-lg font-bold mb-2">Still Have Questions?</h3>
              <p className="text-sm text-white/75 mb-5 leading-relaxed">
                Talk to our team on WhatsApp for course details, batch timings, and fee structure.
              </p>
              <a
                href={waLink(generalMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5" /> Chat Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Ready to Enroll in {course.title}?
          </h2>
          <p className="text-white/75 text-lg mb-8">
            Click Enroll Now and start your learning journey with Kusblaks.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={waLink(courseMsg(course.title))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2"
            >
              Enroll Now <ArrowRight className="w-5 h-5" />
            </a>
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

export default CourseDetail;
