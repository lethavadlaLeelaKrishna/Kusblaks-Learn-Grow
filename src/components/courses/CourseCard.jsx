import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BarChart3, FolderKanban, ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import { FREE_SESSION } from '../../data/courses';

// Presentational component: receives the course + enrollment state via props
const CourseCard = ({ course, index = 0, isEnrolled = false, onEnroll }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ delay: index * 0.08 }}
      className={`rounded-3xl border p-7 relative overflow-hidden transition-all bubble-hover ${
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

      {/* 3-day free session for every course */}
      <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-xl bg-white/10 border border-white/40 text-xs font-semibold text-white">
        <Calendar className="w-3.5 h-3.5 text-white" /> {FREE_SESSION}
      </div>

      <div className="flex items-baseline gap-2 mb-5">
        <span className="text-2xl font-bold text-white">{course.price}</span>
        <span className="text-sm line-through text-white/60">{course.oldPrice}</span>
      </div>

      {/* Event handling + conditional rendering: enrolled vs not enrolled */}
      <button
        type="button"
        onClick={() => onEnroll?.(course)}
        disabled={isEnrolled}
        className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 mb-3 transition-all ${
          isEnrolled
            ? 'bg-white text-[#0f0c29] cursor-default'
            : 'border border-white text-white hover:bg-white/10'
        }`}
      >
        {isEnrolled ? (
          <>
            <CheckCircle2 className="w-4 h-4" /> Enrolled
          </>
        ) : (
          'Enroll Now'
        )}
      </button>

      <Link
        to={`/course/${course.id}`}
        className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 text-white/75 hover:text-white transition-all"
      >
        View Details <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};

export default CourseCard;
