import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, Clock, PlayCircle, ChevronRight } from 'lucide-react';

const StudentDashboard = ({ onLogout }) => {
  const myCourses = [
    { title: "HTML & CSS", progress: 75, lastAccessed: "2 hours ago", color: "from-[#f7c948] to-[#d4af37]" },
    { title: "JavaScript", progress: 45, lastAccessed: "Yesterday", color: "from-[#d4af37] to-[#b8860b]" },
    { title: "React JS", progress: 10, lastAccessed: "3 days ago", color: "from-[#c9a227] to-[#8a6d0b]" }
  ];

  const stats = [
    { icon: <BookOpen className="w-5 h-5" />, label: "Courses", value: "8" },
    { icon: <Trophy className="w-5 h-5" />, label: "Certificates", value: "3" },
    { icon: <Clock className="w-5 h-5" />, label: "Hours Learnt", value: "124" }
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl shadow-lg shadow-primary/20">
              🎓
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Hello, Student!</h1>
              <p className="text-white/75">Keep up the great work! You're almost at your weekly goal.</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="px-6 py-2 rounded-full border border-white/40 text-sm text-white/75 hover:text-white hover:bg-white/10 transition-all"
          >
            Switch Account
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/30 flex items-center gap-4 shadow-sm bubble-hover"
            >
              <div className="w-12 h-12 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
                {stat.icon}
              </div>
              <div>
                <p className="text-white/75 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Courses List */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              My <span className="text-white italic">Learning</span>
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {myCourses.map((course, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="glass p-6 rounded-2xl border border-white/30 flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer group shadow-sm hover:shadow-md hover:border-white transition-all"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-site rounded-xl flex items-center justify-center text-2xl">
                      {course.title.includes('HTML') ? '🎨' : course.title.includes('JavaScript') ? '🟨' : course.title.includes('React') ? '⚛️' : '📘'}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-2">{course.title}</h3>
                      <div className="w-full h-1.5 bg-[#d4af37]/20 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          className={`h-full bg-gradient-to-r ${course.color}`}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-white uppercase tracking-wider">Last Activity</p>
                      <p className="text-sm text-white/75">{course.lastAccessed}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <PlayCircle className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar / Recommended */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-white">Recommended</h2>
            <div className="glass p-6 rounded-2xl border border-white/30 bg-gradient-to-br from-primary/5 to-transparent shadow-sm">
              <p className="text-white font-semibold mb-4 italic text-lg">"Master Data Structures & Algorithms"</p>
              <p className="text-white/75 text-sm mb-6">New course by Senior Engineering Leads. Perfect for your next career move.</p>
              <Link to="/courses" className="btn-gold bubble-hover w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                Enroll Now <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StudentDashboard;
