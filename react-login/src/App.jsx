import './App.css'

function App() {
  return (
    <div className="page">
      <div className="login-card">
        <div className="brand">
          <div className="logo" aria-hidden="true" />
          <div>
            <h1>Welcome back</h1>
            <p>Sign in to continue</p>
          </div>
        </div>

        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <label className="field">
            <span>Email</span>
            <input type="email" placeholder="you@example.com" required />
          </label>

          <label className="field">
            <span>Password</span>
            <input type="password" placeholder="••••••••" required />
          </label>

          <div className="row">
            <label className="checkbox">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <button type="button" className="link">Forgot password?</button>
          </div>

          <button className="primary" type="submit">Sign in</button>

          <div className="divider">
            <span>or continue with</span>
          </div>

          <div className="socials">
            <button type="button" className="social">Google</button>
            <button type="button" className="social">GitHub</button>
          </div>
        </form>

        <p className="footnote">
          New here? <button className="link" type="button">Create an account</button>
        </p>
      </div>
    </div>
  )
}

export default App
