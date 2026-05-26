import { useMemo, useState } from 'react';

const initialForm = {
  email: '',
  password: '',
  confirmPassword: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const isSignup = mode === 'signup';
  const title = isSignup ? 'Create an account' : 'Welcome back';
  const buttonText = isSignup ? 'Sign Up' : 'Log In';

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!emailPattern.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!values.password) {
      nextErrors.password = 'Password is required.';
    } else if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (isSignup) {
      if (!values.confirmPassword) {
        nextErrors.confirmPassword = 'Please confirm your password.';
      } else if (values.confirmPassword !== values.password) {
        nextErrors.confirmPassword = 'Passwords do not match.';
      }
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitted(true);

    if (Object.keys(nextErrors).length === 0) {
      window.alert(`${buttonText} successful!`);
      setForm(initialForm);
      setSubmitted(false);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="page-shell">
      <div className="card">
        <div className="header">
          <div>
            <h1>{title}</h1>
            <p>Use the form below to {isSignup ? 'create a new account' : 'sign in'}.</p>
          </div>
          <div className="mode-toggle">
            <button
              type="button"
              className={mode === 'login' ? 'active' : ''}
              onClick={() => switchMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => switchMode('signup')}
            >
              Signup
            </button>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'invalid' : ''}
              aria-describedby="email-error"
              required
            />
            {errors.email && (
              <p id="email-error" className="error-message">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={errors.password ? 'invalid' : ''}
              aria-describedby="password-error"
              required
            />
            {errors.password && (
              <p id="password-error" className="error-message">
                {errors.password}
              </p>
            )}
          </div>

          {isSignup && (
            <div className="field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'invalid' : ''}
                aria-describedby="confirmPassword-error"
                required
              />
              {errors.confirmPassword && (
                <p id="confirmPassword-error" className="error-message">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {submitted && hasErrors && (
            <div className="form-summary" role="alert">
              Please fix the errors above before continuing.
            </div>
          )}

          <button type="submit" className="submit-button">
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
