import { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';

export default function Signup() {
  const { login } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('interviewee');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('/api/auth/register', { name, email, role, password });
      // auto-login after signup
      const res = await axios.post('/api/auth/login', { email, password });
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />
      <select value={role} onChange={e => setRole(e.target.value)} className="border p-2 w-full mb-2">
        <option value="interviewee">Interviewee</option>
        <option value="interviewer">Interviewer</option>
      </select>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">Sign Up</button>
      <div className="mt-2 text-center">
        <span>Already have an account? </span>
        <Link to="/login" className="text-blue-600 underline">Login</Link>
      </div>
    </form>
  );
}
