import { useState } from 'react'

const INITIAL_VALUES = {
  username: '',
  email: '',
  password: '',
}

const INITIAL_ERRORS = {
  username: '',
  email: '',
  password: '',
}

function getFieldError(field, input) {
  if (input.validity.valid) return ''
  if (input.validity.valueMissing) {
    if (field === 'username') return 'Please enter a username.'
    if (field === 'email') return 'Please enter an email address.'
    return 'Please enter a password.'
  }
  if (field === 'username' && input.validity.tooShort) {
    return 'Username must be at least 3 characters.'
  }
  if (field === 'email' && input.validity.typeMismatch) {
    return 'Enter an email address in the format you@example.com.'
  }
  if (field === 'password' && input.validity.tooShort) {
    return 'Password must be at least 8 characters.'
  }
  return input.validationMessage || 'Please check this field.'
}

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('signin')
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false,
  })
  const [showPassword, setShowPassword] = useState(false)

  const isSignUp = mode === 'signup'

  function switchMode(nextMode) {
    if (nextMode === mode) return
    setMode(nextMode)
    setErrors(INITIAL_ERRORS)
    setTouched({ username: false, email: false, password: false })
    setShowPassword(false)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: getFieldError(name, event.target),
      }))
    }
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({
      ...prev,
      [name]: getFieldError(name, event.target),
    }))
  }

  function handleInvalid(event) {
    event.preventDefault()
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({
      ...prev,
      [name]: getFieldError(name, event.target),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      const nextErrors = { ...INITIAL_ERRORS }
      const nextTouched = { ...touched }
      let firstInvalid = null

      for (const field of ['username', 'email', 'password']) {
        const input = form.elements.namedItem(field)
        if (input && typeof input.checkValidity === 'function') {
          nextTouched[field] = true
          nextErrors[field] = getFieldError(field, input)
          if (!firstInvalid && !input.validity.valid) {
            firstInvalid = input
          }
        }
      }

      setTouched(nextTouched)
      setErrors(nextErrors)
      firstInvalid?.focus()
      return
    }

    onAuthSuccess?.({
      email: values.email.trim(),
      username: isSignUp ? values.username.trim() : '',
      mode,
    })
  }

  const emailErrorId = `${mode}-email-error`
  const usernameErrorId = `${mode}-username-error`
  const passwordHintId = `${mode}-password-hint`
  const passwordErrorId = `${mode}-password-error`

  const passwordDescribedBy = [
    isSignUp ? passwordHintId : null,
    errors.password ? passwordErrorId : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
        <div
          role="group"
          aria-label="Authentication mode"
          className="grid grid-cols-2 gap-1 rounded-xl bg-slate-950/80 p-1 border border-slate-800"
        >
          <button
            type="button"
            aria-pressed={!isSignUp}
            onClick={() => switchMode('signin')}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
              !isSignUp
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            aria-pressed={isSignUp}
            onClick={() => switchMode('signup')}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
              isSignUp
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        <header className="mt-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {isSignUp ? 'Create an account' : 'Welcome back'}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {isSignUp
              ? 'Enter your username, email, and password to sign up.'
              : 'Enter your email and password to sign in.'}
          </p>
        </header>

        <form
          key={mode}
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-5"
        >
          {isSignUp && (
            <div>
              <label
                htmlFor="signup-username"
                className="block text-sm font-medium text-slate-200"
              >
                Username
              </label>
              <input
                id="signup-username"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                required
                minLength={3}
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                onInvalid={handleInvalid}
                aria-invalid={errors.username ? 'true' : 'false'}
                aria-describedby={errors.username ? usernameErrorId : undefined}
                placeholder="johndoe"
                className="auth-input mt-1.5 block w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              />
              {errors.username && (
                <p
                  id={usernameErrorId}
                  className="mt-1.5 text-xs text-rose-300"
                >
                  {errors.username}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor={`${mode}-email`}
              className="block text-sm font-medium text-slate-200"
            >
              Email
            </label>
            <input
              id={`${mode}-email`}
              name="email"
              type="email"
              autoComplete={isSignUp ? 'email' : 'username'}
              spellCheck={false}
              enterKeyHint="next"
              required
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              onInvalid={handleInvalid}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? emailErrorId : undefined}
              placeholder="you@example.com"
              className="auth-input mt-1.5 block w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            />
            {errors.email && (
              <p id={emailErrorId} className="mt-1.5 text-xs text-rose-300">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`${mode}-password`}
                className="block text-sm font-medium text-slate-200"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="min-h-7 rounded px-2 text-xs font-medium text-indigo-300 hover:text-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                {showPassword ? 'Hide' : 'Show'} password
              </button>
            </div>
            {isSignUp && (
              <p id={passwordHintId} className="mt-1 text-xs text-slate-400">
                Use at least 8 characters.
              </p>
            )}
            <input
              id={`${mode}-password`}
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              enterKeyHint="done"
              required
              minLength={isSignUp ? 8 : undefined}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              onInvalid={handleInvalid}
              aria-invalid={errors.password ? 'true' : 'false'}
              aria-describedby={passwordDescribedBy || undefined}
              placeholder="••••••••"
              className="auth-input mt-1.5 block w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            />
            {errors.password && (
              <p id={passwordErrorId} className="mt-1.5 text-xs text-rose-300">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-11 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            {isSignUp ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => switchMode(isSignUp ? 'signin' : 'signup')}
            className="font-semibold text-indigo-400 hover:text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 rounded"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </div>
    </main>
  )
}
