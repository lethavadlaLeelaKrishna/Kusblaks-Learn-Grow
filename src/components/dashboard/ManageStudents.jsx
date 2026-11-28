import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Trash2, Eye, EyeOff, Plus, Pencil, X, Check } from 'lucide-react';

const emptyStudent = { name: '', studentId: '', password: '', batchId: '' };

const inputClass =
  'w-full bg-white/10 border border-white/40 rounded-xl py-3 px-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all';

const smallInputClass =
  'w-full bg-white/10 border border-white/40 rounded-xl py-2 px-3 text-xs text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all';

// Admin creates the student's ID + password and puts them in a batch.
// Students then log in with these credentials and see their batch content.
const ManageStudents = ({ students, batches = [], onCreate, onRemove, onUpdate }) => {
  const [form, setForm] = useState(emptyStudent);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // which student is being edited, and the values of that edit form
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyStudent);
  const [editError, setEditError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setNotice('');
  };

  const generateId = () => {
    const id = `STU${Math.floor(10000 + Math.random() * 90000)}`;
    setForm((prev) => ({ ...prev, studentId: id }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const studentId = form.studentId.trim();
    if (!name || !studentId || !form.password) {
      setError('Please fill in the name, student ID and password.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (students.some((s) => s.studentId.toLowerCase() === studentId.toLowerCase())) {
      setError('That student ID already exists.');
      return;
    }
    const batch = batches.find((b) => b.id === form.batchId);
    onCreate({
      name,
      studentId,
      password: form.password,
      batchId: form.batchId || null,
      createdAt: new Date().toISOString(),
    });
    setNotice(
      `Account created — ${name} can now log in with ID ${studentId}` +
        (batch ? ` (batch: ${batch.name}).` : '.'),
    );
    setForm(emptyStudent);
  };

  /* ---------------- edit ---------------- */

  const startEdit = (student) => {
    setEditingId(student.studentId);
    setEditForm({
      name: student.name,
      studentId: student.studentId,
      password: '', // blank = keep the current password
      batchId: student.batchId ?? '',
    });
    setEditError('');
    setNotice('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(emptyStudent);
    setEditError('');
  };

  const saveEdit = (originalId) => {
    const name = editForm.name.trim();
    const studentId = editForm.studentId.trim();
    if (!name || !studentId) {
      setEditError('Name and student ID cannot be empty.');
      return;
    }
    if (editForm.password && editForm.password.length < 6) {
      setEditError('New password must be at least 6 characters (or leave it blank).');
      return;
    }
    const clash = students.some(
      (s) => s.studentId.toLowerCase() === studentId.toLowerCase() && s.studentId !== originalId,
    );
    if (clash) {
      setEditError('Another student already uses that ID.');
      return;
    }
    const patch = {
      name,
      studentId,
      batchId: editForm.batchId || null,
    };
    if (editForm.password) patch.password = editForm.password;

    onUpdate(originalId, patch);
    setNotice(`Saved changes for ${name}.`);
    cancelEdit();
  };

  return (
    <div className="glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
          <UserPlus className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-bold text-white">Manage Students</h2>
      </div>
      <p className="text-white/75 text-sm mb-6">
        Create the login ID and password for each student and assign them to a batch. Use{' '}
        <span className="text-white font-semibold">Edit</span> on any student to assign or change their
        batch later. Share the credentials privately — students sign in from the Login page.
      </p>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Student full name"
            className={inputClass}
          />
          <div className="flex gap-2">
            <input
              type="text"
              name="studentId"
              value={form.studentId}
              onChange={handleChange}
              placeholder="Student ID (e.g. STU12345)"
              className={inputClass}
            />
            <button
              type="button"
              onClick={generateId}
              className="shrink-0 px-3 rounded-xl border border-white/40 text-xs font-semibold text-white hover:bg-white/10 transition-all"
            >
              Auto
            </button>
          </div>
          <select
            name="batchId"
            value={form.batchId}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            <option value="" className="text-slate-900">
              {batches.length ? 'Assign to batch (optional)' : 'No batches yet — create one first'}
            </option>
            {batches.map((b) => (
              <option key={b.id} value={b.id} className="text-slate-900">
                {b.name}
              </option>
            ))}
          </select>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Set a password (min 6 chars)"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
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

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="btn-gold bubble-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold shadow-md"
        >
          <Plus className="w-4 h-4" /> Create Student Account
        </motion.button>
      </form>

      <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
        Student Accounts ({students.length})
      </h3>

      {students.length === 0 ? (
        <p className="text-white/75 text-sm">
          No student accounts yet. Create the first one above — students use these credentials to log in.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {students.map((student) => {
            const batch = batches.find((b) => b.id === student.batchId);
            const isEditing = editingId === student.studentId;

            if (isEditing) {
              return (
                <div
                  key={student.studentId}
                  className="glass p-4 rounded-2xl border border-white/60 bg-white/10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => {
                        setEditForm({ ...editForm, name: e.target.value });
                        setEditError('');
                      }}
                      placeholder="Student full name"
                      className={smallInputClass}
                    />
                    <input
                      type="text"
                      value={editForm.studentId}
                      onChange={(e) => {
                        setEditForm({ ...editForm, studentId: e.target.value });
                        setEditError('');
                      }}
                      placeholder="Student ID"
                      className={smallInputClass}
                    />
                    <select
                      value={editForm.batchId}
                      onChange={(e) => {
                        setEditForm({ ...editForm, batchId: e.target.value });
                        setEditError('');
                      }}
                      className={`${smallInputClass} appearance-none`}
                    >
                      <option value="" className="text-slate-900">
                        No batch
                      </option>
                      {batches.map((b) => (
                        <option key={b.id} value={b.id} className="text-slate-900">
                          {b.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      autoComplete="off"
                      value={editForm.password}
                      onChange={(e) => {
                        setEditForm({ ...editForm, password: e.target.value });
                        setEditError('');
                      }}
                      placeholder="New password (leave blank to keep current)"
                      className={smallInputClass}
                    />
                  </div>

                  {editError && (
                    <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-3">
                      {editError}
                    </p>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => saveEdit(student.studentId)}
                      className="btn-gold bubble-hover inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                    >
                      <Check className="w-3.5 h-3.5" /> Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-white/40 text-white/75 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <X className="w-3.5 h-3.5" /> Cancel
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={student.studentId}
                className="flex items-center justify-between gap-4 glass p-4 rounded-2xl border border-white/20 hover:border-white transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-site flex items-center justify-center text-sm font-bold text-white border border-white/30">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{student.name}</p>
                    <p className="text-white/60 text-xs">
                      ID: {student.studentId} ·{' '}
                      {batch ? (
                        batch.name
                      ) : (
                        <span className="text-amber-500 font-semibold">No batch — click Edit</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => startEdit(student)}
                    aria-label={`Edit ${student.name}`}
                    className="inline-flex p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onRemove(student.studentId)}
                    aria-label={`Remove ${student.name}`}
                    className="inline-flex p-2 rounded-lg text-white/75 hover:text-red-500 hover:bg-white/10 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
