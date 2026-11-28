import useLocalStorage from './useLocalStorage';

// A small "LMS" store kept on the device (same place as the student accounts).
// It holds:
//   batches      – batches the admin creates (name, course, schedule, details)
//   assignments  – work the admin assigns (task / quiz / project / ...) + points
//   results      – points the admin awards to a student for one assignment
//   reads        – which notifications each student has already opened
const STORAGE_KEY = 'kusblaks_lms';
const EMPTY = { batches: [], assignments: [], results: [], reads: {} };

const uid = (prefix) => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

const withDefaults = (value) => ({ ...EMPTY, ...(value ?? {}) });

export const useLMS = () => {
  const [stored, setLms] = useLocalStorage(STORAGE_KEY, EMPTY);
  const lms = withDefaults(stored);

  const addBatch = (input) => {
    const batch = { id: uid('batch'), createdAt: new Date().toISOString(), ...input };
    setLms((prev) => {
      const data = withDefaults(prev);
      return { ...data, batches: [...data.batches, batch] };
    });
    return batch;
  };

  // Admin edits an existing batch (keeps its id, so assigned students are untouched).
  const updateBatch = (id, patch) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      return {
        ...data,
        batches: data.batches.map((b) => (b.id === id ? { ...b, ...patch, id: b.id } : b)),
      };
    });
  };

  const removeBatch = (id) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      // assignments of this batch (and their awarded points) go with it
      const dropped = new Set(data.assignments.filter((a) => a.batchId === id).map((a) => a.id));
      return {
        ...data,
        batches: data.batches.filter((b) => b.id !== id),
        assignments: data.assignments.filter((a) => a.batchId !== id),
        results: data.results.filter((r) => !dropped.has(r.assignmentId)),
      };
    });
  };

  // Called when the admin deletes a student, so no orphaned points/reads are left.
  const purgeStudent = (studentId) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      const reads = { ...data.reads };
      delete reads[studentId];
      return {
        ...data,
        results: data.results.filter((r) => r.studentId !== studentId),
        reads,
      };
    });
  };

  const assignWork = (input) => {
    const item = { id: uid('work'), createdAt: new Date().toISOString(), ...input };
    setLms((prev) => {
      const data = withDefaults(prev);
      return { ...data, assignments: [...data.assignments, item] };
    });
    return item;
  };

  // Admin edits the details of already-assigned work (title, points, due date, ...).
  const updateAssignment = (id, patch) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      return {
        ...data,
        assignments: data.assignments.map((a) =>
          a.id === id ? { ...a, ...patch, id: a.id } : a,
        ),
      };
    });
  };

  const removeAssignment = (id) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      return {
        ...data,
        assignments: data.assignments.filter((a) => a.id !== id),
        results: data.results.filter((r) => r.assignmentId !== id),
      };
    });
  };

  // Admin awards points / updates a student's status for one piece of work.
  const saveResult = ({ assignmentId, studentId, status, points, note = '' }) => {
    const updatedAt = new Date().toISOString();
    setLms((prev) => {
      const data = withDefaults(prev);
      const existing = data.results.find(
        (r) => r.assignmentId === assignmentId && r.studentId === studentId,
      );
      const results = existing
        ? data.results.map((r) =>
            r === existing ? { ...r, status, points, note, updatedAt } : r,
          )
        : [...data.results, { assignmentId, studentId, status, points, note, updatedAt }];
      return { ...data, results };
    });
  };

  // Removes the points awarded to one student (resets that row in "Give Points").
  const clearResult = (assignmentId, studentId) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      return {
        ...data,
        results: data.results.filter(
          (r) => !(r.assignmentId === assignmentId && r.studentId === studentId),
        ),
      };
    });
  };

  const markRead = (studentId, ids) => {
    setLms((prev) => {
      const data = withDefaults(prev);
      const current = data.reads[studentId] ?? [];
      return {
        ...data,
        reads: { ...data.reads, [studentId]: Array.from(new Set([...current, ...ids])) },
      };
    });
  };

  return {
    lms,
    addBatch,
    updateBatch,
    removeBatch,
    assignWork,
    updateAssignment,
    removeAssignment,
    saveResult,
    clearResult,
    markRead,
    purgeStudent,
  };
};

/* ---------------- selectors (pure helpers) ---------------- */

export const WORK_TYPES = [
  { value: 'task', label: 'My Tasks', icon: '📝' },
  { value: 'mini-project', label: 'My Mini Projects', icon: '🧩' },
  { value: 'case-study', label: 'My Case Studies', icon: '🔍' },
  { value: 'quiz', label: 'My Quizzes', icon: '❓' },
  { value: 'assignment', label: 'My Assignments', icon: '📄' },
  { value: 'project', label: 'My Projects', icon: '🚀' },
];

export const workForStudent = (lms, student) => {
  if (!student?.studentId) return [];
  return (lms.assignments ?? []).filter(
    (a) => a.batchId === student.batchId && (a.target !== 'student' || a.studentId === student.studentId),
  );
};

export const byType = (items, type) => items.filter((i) => i.type === type);

export const pointsForStudent = (lms, studentId) =>
  (lms.results ?? [])
    .filter((r) => r.studentId === studentId)
    .reduce((sum, r) => sum + (Number(r.points) || 0), 0);

export const resultFor = (lms, assignmentId, studentId) =>
  (lms.results ?? []).find((r) => r.assignmentId === assignmentId && r.studentId === studentId);

export default useLMS;
