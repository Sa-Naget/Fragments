import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from '../lib/api';
import { useAuth } from '../lib/AuthContent';
import './AdminLogin.css';

export default function AdminLogin() {
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    navigate('/admin/dashboard');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await apiPost('/login.php', { email, password });
      refresh();
      navigate('/admin/dashboard');
    } catch {
      setError('Failed. Sure you are a part of the Archive?');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <p className="admin-login-label">Staff Entrance</p>
        <h1 className="admin-login-title">Enter Archive</h1>

        <label className="admin-field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
            disabled={submitting}
          />
        </label>

        <label className="admin-field">
          <span>Pass</span>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            disabled={submitting}
          />
        </label>

        {error && <p className="admin-submit">{error}</p>}

        <button type="submit" className="admin-submit" disabled={submitting}>
          {submitting ? 'Opening the Archive' : 'Sign In'}
        </button>
        <p className="admin-hint">... Please stop loitering around.</p>
      </form>
    </div>
  );
}
