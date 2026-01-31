import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../firebase/auth";
import "../styles/Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInLink, setSignInLink] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { login, signInWithGoogle, sendSignInLinkToEmail } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);
    if (result.success) {
      setSuccess("Login successful!");
      setTimeout(() => navigate("/"), 1500);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);

    const result = await signInWithGoogle();
    if (result.success) {
      setSuccess("Google sign-in successful!");
      setTimeout(() => navigate("/"), 1500);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleEmailLinkSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await sendSignInLinkToEmail(email);
    if (result.success) {
      setSuccess("Sign-in link sent! Check your email.");
      setEmail("");
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {signInLink ? (
          <form onSubmit={handleEmailLinkSignIn}>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Sign-in Link"}
            </button>
            <button
              type="button"
              className="link-button"
              onClick={() => setSignInLink(false)}
              disabled={loading}
            >
              Back to Password Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

        <div className="separator">OR</div>

        <button
          type="button"
          className="google-button"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          Sign in with Google
        </button>

        <div className="auth-links">
          <button
            type="button"
            className="link-button"
            onClick={() => setSignInLink(!signInLink)}
            disabled={loading}
          >
            {signInLink ? "Use Password" : "Sign in with Email Link"}
          </button>
          <Link to="/forgot-password">Forgot Password?</Link>
          <p>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
