import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { STAGE_DESCRIPTIONS } from '../utils/formatters';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [educationStage, setEducationStage] = useState('Class 12');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        education_stage: educationStage
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
            Create Your Free Student Account
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Personalized for Class 10, Class 12 &amp; UG students in India.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="reg-name"
              className="block text-sm font-bold text-slate-800 dark:text-slate-200"
            >
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ananya Verma"
              className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-sm font-bold text-slate-800 dark:text-slate-200"
            >
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ananya@example.com"
              className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="block text-sm font-bold text-slate-800 dark:text-slate-200"
            >
              Password (minimum 6 characters)
            </label>
            <div className="relative mt-1.5">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 pl-4 pr-12 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-slate-800 dark:text-slate-200">
              Current Education Stage
            </span>
            <div className="mt-2 space-y-2">
              {['Class 10', 'Class 12', 'UG'].map((st) => {
                const active = educationStage === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEducationStage(st)}
                    className={`flex w-full flex-col rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/50'
                        : 'border-slate-200 bg-slate-50/70 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800/50'
                    }`}
                  >
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {st}
                    </span>
                    <span className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {STAGE_DESCRIPTIONS[st]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-base font-bold text-white transition hover:bg-blue-800 disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-blue-700 hover:underline dark:text-blue-400">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
