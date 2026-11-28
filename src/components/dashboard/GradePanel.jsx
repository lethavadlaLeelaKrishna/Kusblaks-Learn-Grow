import { useState } from 'react';
import { Award, Star, Trash2 } from 'lucide-react';
import { resultFor } from '../../hooks/useLMS';

const inputClass =
  'bg-white/10 border border-white/40 rounded-xl py-2.5 px-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all';

const STATUSES = [
  { value: 'assigned', label: 'Assigned' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'graded', label: 'Graded' },
];

// One student row: the admin sets a status, awards points, and saves.
// The row is keyed by assignment+student so it remounts (and reloads the saved
// values) whenever the selected assignment changes.
const GradeRow = ({ student, assignment, saved, onSave, onClear }) => {
  const [status, setStatus] = useState(saved?.status ?? 'assigned');
  const [points, setPoints] = useState(saved?.points != null ? String(saved.points) : '');
  const [done, setDone] = useState(false);

  const handleSave = () => {
    onSave({
      assignmentId: assignment.id,
      studentId: student.studentId,
      status,
      points: Number(points) || 0,
    });
    setDone(true);
  };

  // Removes the award, putting the row back to an empty "Assigned" state.
  const handleClear = () => {
    if (!window.confirm(`Clear the points awarded to ${student.name}?`)) return;
    onClear(assignment.id, student.studentId);
    setStatus('assigned');
    setPoints('');
    setDone(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 glass p-4 rounded-2xl border border-white/20">
      <div className="flex items-center gap-3 flex-1 min-w-[180px]">
        <div className="w-9 h-9 rounded-full bg-site flex items-center justify-center text-xs font-bold text-white border border-white/30">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{student.name}</p>
          <p className="text-white/60 text-xs">{student.studentId}</p>
        </div>
      </div>

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setDone(false);
        }}
        className={`${inputClass} appearance-none w-32`}
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value} className="text-slate-900">
            {s.label}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min="0"
          max={assignment.points}
          value={points}
          onChange={(e) => {
            setPoints(e.target.value);
            setDone(false);
          }}
          placeholder={`0 / ${assignment.points}`}
          className={`${inputClass} w-24`}
        />
        <span className="text-white/60 text-xs">/ {assignment.points}</span>
      </div>

      <button
        onClick={handleSave}
        className="btn-gold bubble-hover px-4 py-2.5 rounded-xl text-xs font-semibold shadow-md"
      >
        {done ? 'Saved' : 'Save Points'}
      </button>

      {saved && (
        <button
          onClick={handleClear}
          aria-label={`Clear points for ${student.name}`}
          className="inline-flex p-2.5 rounded-xl border border-white/40 text-white/75 hover:text-red-500 hover:bg-white/10 transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

// Admin awards points for a piece of work. Points are per student, so the admin
// picks an assignment and grades the students in that batch one by one.
const GradePanel = ({ batches = [], students = [], assignments = [], lms, onSave, onClear }) => {
  const [selectedId, setSelectedId] = useState('');
  const [bulkStatus, setBulkStatus] = useState('graded');
  const [bulkPoints, setBulkPoints] = useState('');
  const [bulkNotice, setBulkNotice] = useState('');
  // bumped after a bulk award so every row remounts with the freshly saved values
  const [bulkVersion, setBulkVersion] = useState(0);

  const assignment = assignments.find((a) => a.id === selectedId) ?? null;
  const batch = assignment ? batches.find((b) => b.id === assignment.batchId) : null;

  const targetStudents = assignment
    ? students.filter((s) =>
        assignment.target === 'student'
          ? s.studentId === assignment.studentId
          : s.batchId === assignment.batchId,
      )
    : [];

  // Awards the same status + points to everyone the work was assigned to.
  const handleApplyAll = () => {
    if (!assignment) return;
    if (bulkPoints === '') {
      setBulkNotice('Enter the points to award to the whole batch.');
      return;
    }
    const points = Number(bulkPoints) || 0;
    const ok = window.confirm(
      `Give ${points} points and mark "${assignment.title}" as ${bulkStatus} for all ${targetStudents.length} student(s)?\n\nThis overwrites any individual points already saved for them.`,
    );
    if (!ok) return;

    targetStudents.forEach((s) =>
      onSave({
        assignmentId: assignment.id,
        studentId: s.studentId,
        status: bulkStatus,
        points,
      }),
    );
    setBulkVersion((v) => v + 1);
    setBulkNotice(
      `Awarded ${points} points to all ${targetStudents.length} student(s) in ${
        batch?.name ?? 'the batch'
      }.`,
    );
  };

  return (
    <div className="glass p-8 rounded-[2rem] border border-white/30 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-site rounded-xl flex items-center justify-center text-white border border-white/30">
          <Award className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-bold text-white">Give Points</h2>
      </div>
      <p className="text-white/75 text-sm mb-6">
        Pick a task, quiz or project and award points to each student. Students see their points in
        their dashboard. Use the bin icon next to a saved row to clear those points.
      </p>

      <select
        value={selectedId}
        onChange={(e) => {
          setSelectedId(e.target.value);
          setBulkPoints('');
          setBulkNotice('');
        }}
        className={`${inputClass} appearance-none w-full md:max-w-md mb-6`}
      >
        <option value="" className="text-slate-900">
          {assignments.length ? 'Select a task / quiz / project' : 'Nothing assigned yet'}
        </option>
        {assignments.map((a) => {
          const b = batches.find((x) => x.id === a.batchId);
          return (
            <option key={a.id} value={a.id} className="text-slate-900">
              {a.title} — {b ? b.name : 'batch removed'}
            </option>
          );
        })}
      </select>

      {!assignment && (
        <p className="text-white/75 text-sm">Nothing selected yet.</p>
      )}

      {assignment && (
        <>
          <div className="flex flex-wrap items-center gap-4 mb-5 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5" /> Worth {assignment.points} points
            </span>
            {batch && <span>Batch: {batch.name}</span>}
          </div>

          {targetStudents.length > 0 && (
            <div className="glass p-4 rounded-2xl border border-white/60 bg-white/10 mb-4">
              <p className="text-white text-sm font-semibold mb-3">
                Give points to the whole batch
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={bulkStatus}
                  onChange={(e) => {
                    setBulkStatus(e.target.value);
                    setBulkNotice('');
                  }}
                  className={`${inputClass} appearance-none w-32`}
                >
                  {STATUSES.map((s) => (
                    <option key={s.value} value={s.value} className="text-slate-900">
                      {s.label}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max={assignment.points}
                    value={bulkPoints}
                    onChange={(e) => {
                      setBulkPoints(e.target.value);
                      setBulkNotice('');
                    }}
                    placeholder={`0 / ${assignment.points}`}
                    className={`${inputClass} w-24`}
                  />
                  <span className="text-white/60 text-xs">/ {assignment.points}</span>
                </div>

                <button
                  onClick={handleApplyAll}
                  className="btn-gold bubble-hover px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md"
                >
                  Apply to All ({targetStudents.length})
                </button>
              </div>

              {bulkNotice && (
                <p className="text-xs text-white/80 bg-white/10 rounded-lg px-3 py-2 mt-3">
                  {bulkNotice}
                </p>
              )}
            </div>
          )}

          {targetStudents.length === 0 ? (
            <p className="text-white/75 text-sm">
              No students in this {assignment.target === 'student' ? 'assignment' : 'batch'} yet.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {targetStudents.map((student) => (
                <GradeRow
                  key={`${assignment.id}-${student.studentId}-${bulkVersion}`}
                  student={student}
                  assignment={assignment}
                  saved={resultFor(lms, assignment.id, student.studentId)}
                  onSave={onSave}
                  onClear={onClear}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GradePanel;
