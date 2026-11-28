import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Layers, Star, Clock, ClipboardList, ListChecks, Bell, Users,
  Library, RefreshCw, Dumbbell, NotebookPen, FolderGit2, FileText,
  ChevronRight, Calendar, GraduationCap, Megaphone, CheckCircle2,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { useAuth } from '../../context/AuthContext';
import useStudents from '../../hooks/useStudents';
import { useLMS, workForStudent, byType, pointsForStudent, resultFor } from '../../hooks/useLMS';
import { selectEnrollments, selectEnrollmentCount } from '../../store/enrollmentsSlice';

const STATUS_LABEL = { assigned: 'Assigned', submitted: 'Submitted', graded: 'Graded' };

const Section = ({ icon, title, children }) => (
  <div className="glass p-6 rounded-2xl border border-white/30 shadow-sm">
    <h3 className="flex items-center gap-2 text-white font-bold mb-4">
      <span className="text-white">{icon}</span> {title}
    </h3>
    {children}
  </div>
);

const EmptyNote = ({ text }) => <p className="text-white/60 text-sm">{text}</p>;

// One assigned piece of work, with the points the admin awarded.
const WorkCard = ({ item, lms, studentId }) => {
  const result = resultFor(lms, item.id, studentId);
  const status = result?.status ?? 'assigned';
  return (
    <div className="glass p-4 rounded-xl border border-white/20 hover:border-white transition-all">
      <div className="flex items-start justify-between gap-3">
        <p className="text-white font-semibold text-sm">{item.title}</p>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
            status === 'graded'
              ? 'bg-emerald-50 text-emerald-600'
              : status === 'submitted'
                ? 'bg-sky-50 text-sky-600'
                : 'bg-amber-50 text-amber-600'
          }`}
        >
          {STATUS_LABEL[status]}
        </span>
      </div>
      {item.description && (
        <p className="text-white/60 text-xs mt-2 leading-relaxed">{item.description}</p>
      )}
      <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-white/75">
        <span className="inline-flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5" /> {result?.points ?? 0} / {item.points} points
        </span>
        {item.dueDate && (
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" /> Due {item.dueDate}
          </span>
        )}
      </div>
    </div>
  );
};

const StudentDashboard = ({ onLogout }) => {
  const { user } = useAuth();
  const { students } = useStudents();
  const { lms, markRead } = useLMS();

  const enrollments = useSelector(selectEnrollments);
  const enrollmentCount = useSelector(selectEnrollmentCount);

  // find the full record (it holds the batch) created by the admin
  const me =
    students.find((s) => s.studentId === user?.studentId) ?? {
      name: user?.name ?? 'Student',
      studentId: user?.studentId,
      batchId: null,
    };

  const batch = lms.batches.find((b) => b.id === me.batchId) ?? null;
  const myWork = workForStudent(lms, me);
  const readIds = lms.reads[me.studentId] ?? [];
  const unread = myWork.filter((w) => !readIds.includes(w.id));
  const myPoints = pointsForStudent(lms, me.studentId);
  const pending = myWork.filter((w) => (resultFor(lms, w.id, me.studentId)?.status ?? 'assigned') !== 'graded');
  const teamMates = students.filter((s) => s.batchId && s.batchId === me.batchId && s.studentId !== me.studentId);

  const [tab, setTab] = useState('learning');
  const [openNotification, setOpenNotification] = useState(null);

  const tabs = [
    { id: 'learning', label: 'My Learning', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'practice', label: 'Practice & Tasks', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'assessments', label: 'Assessments', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: unread.length },
  ];

  const stats = [
    { icon: <BookOpen className="w-5 h-5" />, label: 'Enrolled Courses', value: String(enrollmentCount) },
    { icon: <Layers className="w-5 h-5" />, label: 'My Batches', value: batch ? '1' : '0' },
    { icon: <Star className="w-5 h-5" />, label: 'Points Earned', value: String(myPoints) },
    { icon: <Clock className="w-5 h-5" />, label: 'Pending Work', value: String(pending.length) },
  ];

  const openNotificationDetails = (item) => {
    setOpenNotification((prev) => (prev === item.id ? null : item.id));
    if (!readIds.includes(item.id)) markRead(me.studentId, [item.id]);
  };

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
              🎓
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Hello, {me.name}!</h1>
              <p className="text-white/75">
                {batch ? `Batch: ${batch.name}` : 'You are not assigned to a batch yet.'}
                {me.studentId ? ` · ID: ${me.studentId}` : ''}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="px-6 py-2 rounded-full border border-white/40 text-sm text-white/75 hover:text-white hover:bg-white/10 transition-all"
          >
            Switch Account
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className="glass p-6 rounded-2xl border border-white/30 flex items-center gap-4 shadow-sm bubble-hover"
            >
              <div className="w-12 h-12 bg-site rounded-xl flex items-center justify-center text-white border border-white/30 shrink-0">
                {stat.icon}
              </div>
              <div>
                <p className="text-white/75 text-xs">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar + Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
          {/* Tabs */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  tab === t.id
                    ? 'bg-white/25 text-white border border-white/50 shadow-sm'
                    : 'text-white/75 hover:bg-white/10 border border-transparent'
                }`}
              >
                {t.icon}
                {t.label}
                {t.badge > 0 && (
                  <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500 text-white">
                    {t.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="flex flex-col gap-6"
            >
              {tab === 'learning' && (
                <>
                  <Section icon={<Layers className="w-4 h-4" />} title="My Batches">
                    {batch ? (
                      <div className="flex flex-col gap-2 text-sm">
                        <p className="text-white font-semibold">{batch.name}</p>
                        {batch.course && (
                          <p className="text-white/75 inline-flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" /> {batch.course}
                          </p>
                        )}
                        {batch.schedule && (
                          <p className="text-white/75 inline-flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> {batch.schedule}
                          </p>
                        )}
                        {batch.details && <p className="text-white/60 text-xs">{batch.details}</p>}
                      </div>
                    ) : (
                      <EmptyNote text="You're not assigned to a batch yet. Your admin will add you soon." />
                    )}
                  </Section>

                  <Section icon={<BookOpen className="w-4 h-4" />} title="My Enrolled Courses">
                    {enrollmentCount === 0 ? (
                      <div className="flex flex-col items-start gap-3">
                        <EmptyNote text="You haven't enrolled in a course yet." />
                        <Link
                          to="/courses"
                          className="btn-gold bubble-hover inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
                        >
                          Browse Courses <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        {enrollments.map((e) => (
                          <div
                            key={e.id}
                            className="glass p-4 rounded-xl border border-white/20 flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-white text-sm font-semibold">{e.title}</p>
                              <p className="text-white/60 text-xs">{e.price}</p>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          </div>
                        ))}
                      </div>
                    )}
                  </Section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Section icon={<NotebookPen className="w-4 h-4" />} title="Study Materials">
                      <EmptyNote text="No study materials have been shared with your batch yet." />
                    </Section>
                    <Section icon={<Library className="w-4 h-4" />} title="Digital Library">
                      <EmptyNote text="Your digital library is empty for now." />
                    </Section>
                    <Section icon={<RefreshCw className="w-4 h-4" />} title="Revision">
                      <EmptyNote text="Nothing to revise yet." />
                    </Section>
                    <Section icon={<Dumbbell className="w-4 h-4" />} title="Self-Training">
                      <EmptyNote text="Self-training exercises will appear here." />
                    </Section>
                  </div>
                </>
              )}

              {tab === 'practice' && (
                <>
                  <Section icon={<ClipboardList className="w-4 h-4" />} title="My Tasks">
                    <WorkList items={byType(myWork, 'task')} lms={lms} studentId={me.studentId} empty="No tasks assigned yet." />
                  </Section>
                  <Section icon={<FolderGit2 className="w-4 h-4" />} title="My Mini Projects">
                    <WorkList items={byType(myWork, 'mini-project')} lms={lms} studentId={me.studentId} empty="No mini projects assigned yet." />
                  </Section>
                  <Section icon={<FileText className="w-4 h-4" />} title="My Case Studies">
                    <WorkList items={byType(myWork, 'case-study')} lms={lms} studentId={me.studentId} empty="No case studies assigned yet." />
                  </Section>
                  <Section icon={<Users className="w-4 h-4" />} title="Project Teams">
                    {teamMates.length === 0 ? (
                      <EmptyNote text="No teammates yet — you're the first in your batch." />
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {teamMates.map((mate) => (
                          <span
                            key={mate.studentId}
                            className="inline-flex items-center gap-2 glass px-3 py-2 rounded-full border border-white/20 text-xs text-white"
                          >
                            <span className="w-6 h-6 rounded-full bg-site flex items-center justify-center text-[10px] font-bold border border-white/30">
                              {mate.name.charAt(0).toUpperCase()}
                            </span>
                            {mate.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </Section>
                </>
              )}

              {tab === 'assessments' && (
                <>
                  <Section icon={<ListChecks className="w-4 h-4" />} title="My Quizzes">
                    <WorkList items={byType(myWork, 'quiz')} lms={lms} studentId={me.studentId} empty="No quizzes assigned yet." />
                  </Section>
                  <Section icon={<FileText className="w-4 h-4" />} title="My Assignments">
                    <WorkList items={byType(myWork, 'assignment')} lms={lms} studentId={me.studentId} empty="No assignments assigned yet." />
                  </Section>
                  <Section icon={<FolderGit2 className="w-4 h-4" />} title="My Projects">
                    <WorkList items={byType(myWork, 'project')} lms={lms} studentId={me.studentId} empty="No projects assigned yet." />
                  </Section>
                </>
              )}

              {tab === 'notifications' && (
                <Section icon={<Bell className="w-4 h-4" />} title={`Notifications${unread.length ? ` (${unread.length} new)` : ''}`}>
                  {myWork.length === 0 ? (
                    <div className="flex flex-col items-start gap-2">
                      <Megaphone className="w-6 h-6 text-white/60" />
                      <EmptyNote text="No notifications yet. When your admin assigns a task, quiz or project, it will show up here." />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {unread.length > 0 && (
                        <button
                          onClick={() => markRead(me.studentId, myWork.map((w) => w.id))}
                          className="self-start text-xs font-semibold text-white hover:underline"
                        >
                          Mark all as read
                        </button>
                      )}
                      {myWork.map((item) => {
                        const isUnread = !readIds.includes(item.id);
                        const isOpen = openNotification === item.id;
                        const result = resultFor(lms, item.id, me.studentId);
                        return (
                          <div
                            key={item.id}
                            className={`glass rounded-xl border transition-all ${
                              isUnread ? 'border-white/60 bg-white/10' : 'border-white/20'
                            }`}
                          >
                            <button
                              onClick={() => openNotificationDetails(item)}
                              className="w-full text-left p-4 flex items-center gap-3"
                            >
                              {isUnread && <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />}
                              <div className="flex-1">
                                <p className="text-white text-sm font-semibold">
                                  New work assigned: {item.title}
                                </p>
                                <p className="text-white/60 text-xs mt-0.5">
                                  {item.points} points
                                  {item.dueDate ? ` · due ${item.dueDate}` : ''}
                                </p>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 text-white transition-transform ${isOpen ? 'rotate-90' : ''}`}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-4 pb-4">
                                {item.description ? (
                                  <p className="text-white/75 text-xs leading-relaxed mb-3">{item.description}</p>
                                ) : (
                                  <p className="text-white/60 text-xs mb-3">No extra details were added.</p>
                                )}
                                <div className="flex flex-wrap gap-4 text-xs text-white/75">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Star className="w-3.5 h-3.5" /> {result?.points ?? 0} / {item.points} points
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Status: {STATUS_LABEL[result?.status ?? 'assigned']}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// Small helper so every section renders its items (or an empty note) the same way.
const WorkList = ({ items, lms, studentId, empty }) => {
  if (items.length === 0) return <EmptyNote text={empty} />;
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <WorkCard key={item.id} item={item} lms={lms} studentId={studentId} />
      ))}
    </div>
  );
};

export default StudentDashboard;
