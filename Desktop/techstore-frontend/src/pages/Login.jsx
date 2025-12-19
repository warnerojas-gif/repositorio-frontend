import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    login(data.token, data.user);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* inputs */}
    </form>
  );
};

export default Login;

        

