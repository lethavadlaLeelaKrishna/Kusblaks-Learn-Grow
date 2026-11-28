import useLocalStorage from './useLocalStorage';

// Student accounts are created by the admin (trainer) and kept on the device.
// This hook is the single source of truth so the Admin console and the
// student Login page always read the same list.
export const useStudents = () => {
  const [students, setStudents] = useLocalStorage('kusblaks_students', []);

  const createStudent = (student) => setStudents((prev) => [...prev, student]);

  const removeStudent = (studentId) =>
    setStudents((prev) => prev.filter((s) => s.studentId !== studentId));

  // Used when a batch is deleted, or when the admin moves a student to another batch.
  const updateStudent = (studentId, patch) =>
    setStudents((prev) =>
      prev.map((s) => (s.studentId === studentId ? { ...s, ...patch } : s)),
    );

  return { students, createStudent, removeStudent, updateStudent };
};

export default useStudents;
