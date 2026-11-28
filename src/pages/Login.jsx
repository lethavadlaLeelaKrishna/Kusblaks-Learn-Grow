import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useStudents from '../hooks/useStudents';
import StudentLogin from './dashboard/StudentLogin';

// Public student login — reachable straight from the navbar (/login).
// Student IDs and passwords are created by the admin in the Admin console.
const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { students } = useStudents();

  const handleLogin = (account) => {
    login({ name: account.name, role: 'student', studentId: account.studentId });
    navigate('/dashboard');
  };

  return (
    <div className="bg-site min-h-screen">
      <StudentLogin
        students={students}
        backLabel="Back to home"
        onBack={() => navigate('/')}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default Login;
