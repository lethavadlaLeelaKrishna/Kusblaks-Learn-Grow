import { motion } from 'framer-motion';
import { Users, FileText, BarChart3, Plus, MoreVertical, CheckCircle } from 'lucide-react';
import { waLink } from '../../data/courses';

const TrainerDashboard = ({ onLogout }) => {
  const activeCourses = [
    { name: "React JS", students: 124, status: "Active", revenue: "$2,400" },
    { name: "JavaScript", students: 89, status: "Reviewing", revenue: "$1,850" },
    { name: "Prompt Engineering", students: 56, status: "Active", revenue: "$1,200" }
  ];

  const metrics = [
    { icon: <Users className="w-5 h-5" />, label: "Total Students", value: "269", trend: "+12%" },
    { icon: <FileText className="w-5 h-5" />, label: "Courses Published", value: "5", trend: "+1" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Monthly Revenue", value: "$5,450", trend: "+18%" }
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
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8a6d0b] flex items-center justify-center text-3xl shadow-lg shadow-white/20">
              👨‍🏫
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Trainer Console</h1>
              <p className="text-white/75">Manage your students, courses, and view detailed analytics.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <a
              href={waLink("Hi Sir/Madam, I'd like to create a new course on Kusblaks. Please guide me through the process.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold bubble-hover flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" /> Create Course
            </a>
            <button 
              onClick={onLogout}
              className="px-6 py-2 rounded-full border border-white/40 text-sm text-white/75 hover:text-white hover:bg-white/10 transition-all"
            >
              Switch Account
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/30 shadow-sm bubble-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
                  {metric.icon}
                </div>
                <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                  {metric.trend}
                </span>
              </div>
              <p className="text-white/75 text-sm mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-white">{metric.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Courses Table */}
          <div className="lg:col-span-2 glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
            <h2 className="text-2xl font-bold text-white mb-8">Course Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="pb-4 text-xs text-white uppercase tracking-wider font-semibold">Course Name</th>
                    <th className="pb-4 text-xs text-white uppercase tracking-wider font-semibold">Students</th>
                    <th className="pb-4 text-xs text-white uppercase tracking-wider font-semibold">Status</th>
                    <th className="pb-4 text-xs text-white uppercase tracking-wider font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {activeCourses.map((course, idx) => (
                    <tr key={idx} className="group hover:bg-white/10 transition-colors">
                      <td className="py-4 font-medium text-white">{course.name}</td>
                      <td className="py-4 text-white/75">{course.students}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                          course.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        }`}>
                          {course.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <a
                          href={waLink(`Hi Sir/Madam, I'd like to manage my course "${course.name}" on Kusblaks.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Manage ${course.name}`}
                          className="inline-flex p-2 hover:bg-white/10 rounded-lg text-white hover:text-white transition-all"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pending Reviews */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-white">Pending Reviews</h2>
            <div className="flex flex-col gap-4">
              {[1, 2].map((item) => (
                <div key={item} className="glass p-6 rounded-2xl border border-white/30 flex items-start gap-4 hover:border-white transition-all cursor-pointer shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-site flex items-center justify-center text-sm font-bold text-white shrink-0">
                    JD
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold mb-1">John Doe submitted "Module 3 Quiz"</p>
                    <p className="text-white text-xs mb-3">15 minutes ago</p>
                    <a
                      href={waLink('Hi Sir/Madam, I need to grade a student submission ("Module 3 Quiz") on Kusblaks. Please assist.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white text-xs font-bold hover:underline"
                    >
                      <CheckCircle className="w-3 h-3" /> Grade Submission
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TrainerDashboard;
