import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Plus, Trash2, Star, Calendar, Users, User, Pencil, X } from 'lucide-react';
import { WORK_TYPES } from '../../hooks/useLMS';

const emptyWork = {
  batchId: '',
  target: 'batch',
  studentId: '',
  type: 'task',
  title: '',
  description: '',
  points: '10',
  dueDate: '',
};

const inputClass =
  'w-full bg-white/10 border border-white/40 rounded-xl py-3 px-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all';

// Admin assigns a task / quiz / project ... to a batch (or one student) and sets
// the points it is worth. Students get a notification and can open the details.
// Any assigned item can be edited or removed afterwards.
const AssignPanel = ({
  batches = [],
  students = [],
  assignments = [],
  onAssign,
  onUpdate,
  onRemove,
}) => {
  const [form, setForm] = useState(emptyWork);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const formRef = useRef(null);

  const batchStudents = students.filter((s) => s.batchId === form.batchId);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value, ...(name === 'batchId' ? { studentId: '' } : {}) }));
    setError('');
    setNotice('');
  };

  const resetForm = () => {
    setForm(emptyWork);
    setEditingId(null);
    setError('');
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      batchId: item.batchId ?? '',
      target: item.target ?? 'batch',
      studentId: item.studentId ?? '',
      type: item.type ?? 'task',
      title: item.title ?? '',
      description: item.description ?? '',
      points: item.points != null ? String(item.points) : '0',
      dueDate: item.dueDate ?? '',
    });
    setError('');
    setNotice('');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.batchId) {
      setError('Please choose the batch to assign this work to.');
      return;
    }
    if (!form.title.trim()) {
      setError('Please give the work a title.');
      return;
    }
    if (form.target === 'student' && !form.studentId) {
      setError('Please choose the student.');
      return;
    }
    const batch = batches.find((b) => b.id === form.batchId);
    const student = students.find((s) => s.studentId === form.studentId);
    const payload = {
      batchId: form.batchId,
      target: form.target,
      studentId: form.target === 'student' ? form.studentId : null,
      type: form.type,
      title: form.title.trim(),
      description: form.description.trim(),
      points: Number(form.points) || 0,
      dueDate: form.dueDate || null,
    };

    if (editingId) {
      onUpdate(editingId, payload);
      setNotice(`Updated "${payload.title}".`);
      resetForm();
      return;
    }

    onAssign(payload);
    setNotice(
      `Assigned "${payload.title}" to ${
        form.target === 'student'
          ? (student?.name ?? 'student')
          : `${batch?.name ?? 'batch'} (all students)`
      }.`,
    );
    setForm({ ...emptyWork, batchId: form.batchId, type: form.type });
  };

  const typeLabel = (value) => WORK_TYPES.find((t) => t.value === value)?.label ?? value;

  return (
    <div ref={formRef} className="glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
          <ClipboardList className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-bold text-white">Assign Tasks &amp; Projects</h2>
      </div>
      <p className="text-white/75 text-sm mb-6">
        Assign work to a batch or a single student and set how many points it is worth. Students see it
        in their dashboard and get a notification.
      </p>

      <form
        onSubmit={handleSubmit}
        className={`mb-8 rounded-2xl transition-all ${
          editingId ? 'border border-white/60 bg-white/10 p-5' : ''
        }`}
      >
        {editingId && (
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
            Editing: {assignments.find((a) => a.id === editingId)?.title}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <select
            name="batchId"
            value={form.batchId}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            <option value="" className="text-slate-900">
              {batches.length ? 'Select batch' : 'No batches yet — create one first'}
            </option>
            {batches.map((b) => (
              <option key={b.id} value={b.id} className="text-slate-900">
                {b.name}
              </option>
            ))}
          </select>

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            {WORK_TYPES.map((t) => (
              <option key={t.value} value={t.value} className="text-slate-900">
                {t.label}
              </option>
            ))}
          </select>

          <select
            name="target"
            value={form.target}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            <option value="batch" className="text-slate-900">
              Whole batch
            </option>
            <option value="student" className="text-slate-900" disabled={!form.batchId}>
              One student
            </option>
          </select>
        </div>

        {form.target === 'student' && (
          <select
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            className={`${inputClass} appearance-none mb-4`}
          >
            <option value="" className="text-slate-900">
              {batchStudents.length ? 'Select student' : 'No students in this batch yet'}
            </option>
            {batchStudents.map((s) => (
              <option key={s.studentId} value={s.studentId} className="text-slate-900">
                {s.name} ({s.studentId})
              </option>
            ))}
          </select>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title (e.g. Build a todo list)"
            className={`${inputClass} md:col-span-2`}
          />
          <input
            type="number"
            name="points"
            min="0"
            value={form.points}
            onChange={handleChange}
            placeholder="Points"
            className={inputClass}
          />
        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Instructions / details for the student"
          className={`${inputClass} mb-4 resize-none`}
        />

        <div className="mb-4 md:max-w-xs">
          <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
            Due date (optional)
          </label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {error && (
          <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2 mb-4">
            {error}
          </p>
        )}
        {notice && (
          <p className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-2 mb-4">
            {notice}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-gold bubble-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold shadow-md"
          >
            {editingId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Save Changes' : 'Assign'}
          </motion.button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold border border-white/40 text-white/75 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>
      </form>

      <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
        Assigned Work ({assignments.length})
      </h3>

      {assignments.length === 0 ? (
        <p className="text-white/75 text-sm">Nothing assigned yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {assignments.map((item) => {
            const batch = batches.find((b) => b.id === item.batchId);
            const student = students.find((s) => s.studentId === item.studentId);
            return (
              <div
                key={item.id}
                className={`glass p-5 rounded-2xl border transition-all ${
                  editingId === item.id
                    ? 'border-white bg-white/10'
                    : 'border-white/20 hover:border-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-white/60 text-xs mt-1">
                      {typeLabel(item.type)} · {batch ? batch.name : 'Batch removed'} ·{' '}
                      {item.target === 'student'
                        ? `only ${student?.name ?? 'student'}`
                        : 'whole batch'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => startEdit(item)}
                      aria-label={`Edit ${item.title}`}
                      className="inline-flex p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex p-2 rounded-lg text-white/75 hover:text-red-500 hover:bg-white/10 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5" /> {item.points} points
                  </span>
                  {item.dueDate && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Due {item.dueDate}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    {item.target === 'student' ? (
                      <User className="w-3.5 h-3.5" />
                    ) : (
                      <Users className="w-3.5 h-3.5" />
                    )}
                    {item.target === 'student' ? 'Individual' : 'Batch'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AssignPanel;
