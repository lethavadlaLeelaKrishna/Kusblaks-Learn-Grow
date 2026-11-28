import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Plus, Trash2, Calendar, GraduationCap, Pencil, X } from 'lucide-react';
import { courses } from '../../data/courses';

const emptyBatch = { name: '', courseId: '', schedule: '', details: '' };

const inputClass =
  'w-full bg-white/10 border border-white/40 rounded-xl py-3 px-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all';

// Admin creates a batch (a group of students) with its course + schedule.
// Students assigned to the batch see these details in "My Batches".
// The admin can also edit or delete any batch afterwards.
const BatchesPanel = ({ batches = [], students = [], onCreate, onUpdate, onRemove }) => {
  const [form, setForm] = useState(emptyBatch);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const formRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setNotice('');
  };

  const resetForm = () => {
    setForm(emptyBatch);
    setEditingId(null);
    setError('');
  };

  const startEdit = (batch) => {
    setEditingId(batch.id);
    setForm({
      name: batch.name,
      courseId: batch.courseId ?? '',
      schedule: batch.schedule ?? '',
      details: batch.details ?? '',
    });
    setError('');
    setNotice('');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      setError('Please give the batch a name.');
      return;
    }
    // ignore the batch being edited when checking for a duplicate name
    const duplicate = batches.some(
      (b) => b.id !== editingId && b.name.toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) {
      setError('A batch with that name already exists.');
      return;
    }
    const course = courses.find((c) => c.id === form.courseId);
    const payload = {
      name,
      courseId: form.courseId || null,
      course: course ? course.title : '',
      schedule: form.schedule.trim(),
      details: form.details.trim(),
    };

    if (editingId) {
      onUpdate(editingId, payload);
      setNotice(`Batch "${name}" updated.`);
    } else {
      onCreate(payload);
      setNotice(`Batch "${name}" created.`);
    }
    resetForm();
  };

  return (
    <div ref={formRef} className="glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
          <Layers className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-bold text-white">Batches</h2>
      </div>
      <p className="text-white/75 text-sm mb-6">
        Create a batch, then assign students to it. The batch name, course and schedule are shown to
        the students in that batch. You can edit a batch any time with the pencil icon.
      </p>

      <form
        onSubmit={handleSubmit}
        className={`mb-8 rounded-2xl transition-all ${
          editingId ? 'border border-white/60 bg-white/10 p-5' : ''
        }`}
      >
        {editingId && (
          <p className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
            Editing: {batches.find((b) => b.id === editingId)?.name}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Batch name (e.g. React Batch A)"
            className={inputClass}
          />
          <select
            name="courseId"
            value={form.courseId}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            <option value="" className="text-slate-900">
              Select a course
            </option>
            {courses.map((c) => (
              <option key={c.id} value={c.id} className="text-slate-900">
                {c.title}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="schedule"
            value={form.schedule}
            onChange={handleChange}
            placeholder="Schedule (e.g. Mon–Sat, 7 PM)"
            className={inputClass}
          />
        </div>
        <textarea
          name="details"
          value={form.details}
          onChange={handleChange}
          rows={2}
          placeholder="Batch details / notes for students (optional)"
          className={`${inputClass} mb-4 resize-none`}
        />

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
            {editingId ? 'Save Changes' : 'Create Batch'}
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
        All Batches ({batches.length})
      </h3>

      {batches.length === 0 ? (
        <p className="text-white/75 text-sm">No batches yet. Create one above.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {batches.map((batch) => {
            const count = students.filter((s) => s.batchId === batch.id).length;
            return (
              <div
                key={batch.id}
                className={`glass p-5 rounded-2xl border transition-all ${
                  editingId === batch.id
                    ? 'border-white bg-white/10'
                    : 'border-white/20 hover:border-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h4 className="text-white font-bold">{batch.name}</h4>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => startEdit(batch)}
                      aria-label={`Edit ${batch.name}`}
                      className="inline-flex p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemove(batch.id)}
                      aria-label={`Remove ${batch.name}`}
                      className="inline-flex p-2 rounded-lg text-white/75 hover:text-red-500 hover:bg-white/10 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-xs text-white/75">
                  {batch.course && (
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5" /> {batch.course}
                    </span>
                  )}
                  {batch.schedule && (
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" /> {batch.schedule}
                    </span>
                  )}
                  <span>
                    {count} student{count === 1 ? '' : 's'}
                  </span>
                </div>
                {batch.details && (
                  <p className="text-white/60 text-xs mt-3 leading-relaxed">{batch.details}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BatchesPanel;
