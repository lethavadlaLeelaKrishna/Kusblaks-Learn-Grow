import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Calendar, XCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { courses, waLink, generalMsg } from '../data/courses';
import { addEnrollment, selectEnrollments } from '../store/enrollmentsSlice';
import { useDebounce } from '../hooks/useDebounce';
import SectionHeading from '../components/ui/SectionHeading';
import CourseCard from '../components/courses/CourseCard';

const Courses = () => {
  const dispatch = useDispatch();
  const enrollments = useSelector(selectEnrollments);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  // Lists + keys + conditional rendering: filter courses by the debounced search
  const filteredCourses = useMemo(() => {
    const term = debouncedQuery.trim().toLowerCase();
    if (!term) return courses;
    return courses.filter(
      (course) =>
        course.title.toLowerCase().includes(term) ||
        course.desc.toLowerCase().includes(term) ||
        course.level.toLowerCase().includes(term)
    );
  }, [debouncedQuery]);

  const isEnrolled = (id) => enrollments.some((item) => item.id === id);

  const handleEnroll = (course) => {
    dispatch(addEnrollment({ id: course.id, title: course.title, price: course.price }));
  };

  return (
    <div className="bg-site min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Our Courses</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-4">Explore Our Courses</h1>
            <p className="text-white/75 text-lg max-w-2xl">Practical, job-oriented training with real-world projects to launch your career in tech.</p>
          </motion.div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        {/* Controlled input + event handling (useState / onChange) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Browse"
            title={`${filteredCourses.length} Course${filteredCourses.length === 1 ? '' : 's'}`}
            className="mb-2"
          />
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses..."
              className="w-full bg-white/10 border border-white/40 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
            />
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                index={idx}
                isEnrolled={isEnrolled(course.id)}
                onEnroll={handleEnroll}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-white/30 rounded-3xl">
            <XCircle className="w-12 h-12 text-white/60 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No courses found</h3>
            <p className="text-white/75 text-sm">Try a different keyword like &ldquo;react&rdquo; or &ldquo;javascript&rdquo;.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Not sure which course to pick?</h2>
            <p className="text-white/75 text-lg">Book a free demo class and let our experts guide you.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/contact" className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
              <Calendar className="w-5 h-5" /> Book Free Demo
            </Link>
            <a href={waLink(generalMsg)} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-all flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
