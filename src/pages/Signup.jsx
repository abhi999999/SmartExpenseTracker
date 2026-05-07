import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function Signup() {
  const { currentUser, signup, setAuthError, authError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await signup(form.email, form.password);
      navigate('/dashboard');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card">
      <p className="eyebrow">Start tracking</p>
      <h1>Create your account</h1>
      <ErrorMessage message={authError} />

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input name="email" onChange={handleChange} required type="email" value={form.email} />
        </label>
        <label>
          Password
          <input
            minLength="6"
            name="password"
            onChange={handleChange}
            required
            type="password"
            value={form.password}
          />
        </label>
        <button type="submit" className="button primary full-width" disabled={loading}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

export default Signup;
