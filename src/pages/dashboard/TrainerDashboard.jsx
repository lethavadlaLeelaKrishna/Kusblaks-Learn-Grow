import { motion } from 'framer-motion';
import { Users, Layers, Star, Plus } from 'lucide-react';
import { waLink } from '../../data/courses';
import { useLMS } from '../../hooks/useLMS';
import ManageStudents from '../../components/dashboard/ManageStudents';
import BatchesPanel from '../../components/dashboard/BatchesPanel';
import AssignPanel from '../../components/dashboard/AssignPanel';
import GradePanel from '../../components/dashboard/GradePanel';

const TrainerDashboard = ({
  onLogout,
  students = [],
  onCreateStudent,
  onRemoveStudent,
  onUpdateStudent,
}) => {
  const {
    lms,
    addBatch,
    updateBatch,
    removeBatch,
    assignWork,
    updateAssignment,
    removeAssignment,
    saveResult,
    clearResult,
    purgeStudent,
  } = useLMS();

  // Deleting a student also clears the points / notifications we stored for them.
  const handleRemoveStudent = (studentId) => {
    const student = students.find((s) => s.studentId === studentId);
    const ok = window.confirm(
      `Delete ${student?.name ?? 'this student'}?\n\nTheir login and any points awarded to them will be removed. This cannot be undone.`,
    );
    if (!ok) return;
    purgeStudent(studentId);
    onRemoveStudent(studentId);
  };

  // Deleting a batch also removes its assigned work and unassigns its students.
  const handleRemoveBatch = (batchId) => {
    const batch = lms.batches.find((b) => b.id === batchId);
    const members = students.filter((s) => s.batchId === batchId);
    const ok = window.confirm(
      `Delete batch "${batch?.name ?? ''}"?\n\nIts assigned tasks/quizzes/projects will be removed${members.length ? ` and ${members.length} student(s) will be left without a batch` : ''}. This cannot be undone.`,
    );
    if (!ok) return;
    members.forEach((s) => onUpdateStudent(s.studentId, { batchId: null }));
    removeBatch(batchId);
  };

  const handleRemoveAssignment = (id) => {
    const item = lms.assignments.find((a) => a.id === id);
    const ok = window.confirm(
      `Delete "${item?.title ?? 'this work'}"?\n\nAny points already awarded for it will be removed.`,
    );
    if (!ok) return;
    removeAssignment(id);
  };

  const totalPoints = lms.results.reduce((sum, r) => sum + (Number(r.points) || 0), 0);

  const metrics = [
    { icon: <Users className="w-5 h-5" />, label: 'Registered Students', value: String(students.length) },
    { icon: <Layers className="w-5 h-5" />, label: 'Batches', value: String(lms.batches.length) },
    { icon: <Star className="w-5 h-5" />, label: 'Points Awarded', value: String(totalPoints) },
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
              <p className="text-white/75">
                Create batches, add students, assign work and award points.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <a
              href={waLink(
                "Hi Sir/Madam, I'd like to create a new course on Kusblaks. Please guide me through the process.",
              )}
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

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/30 shadow-sm bubble-hover"
            >
              <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30 mb-4">
                {metric.icon}
              </div>
              <p className="text-white/75 text-sm mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-white">{metric.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Batches → Students → Assign → Points */}
        <BatchesPanel
          batches={lms.batches}
          students={students}
          onCreate={addBatch}
          onUpdate={updateBatch}
          onRemove={handleRemoveBatch}
        />

        <ManageStudents
          students={students}
          batches={lms.batches}
          onCreate={onCreateStudent}
          onRemove={handleRemoveStudent}
          onUpdate={onUpdateStudent}
        />

        <AssignPanel
          batches={lms.batches}
          students={students}
          assignments={lms.assignments}
          onAssign={assignWork}
          onUpdate={updateAssignment}
          onRemove={handleRemoveAssignment}
        />

        <GradePanel
          batches={lms.batches}
          students={students}
          assignments={lms.assignments}
          lms={lms}
          onSave={saveResult}
          onClear={clearResult}
        />
      </motion.div>
    </div>
  );
};

export default TrainerDashboard;
