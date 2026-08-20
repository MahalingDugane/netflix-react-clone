import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../services/auth";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  function handleLogin(event) {

    event.preventDefault();

    setError("");

    try {

      loginUser(email, password);

      navigate("/");

    } catch (error) {

      setError(error.message);

    }

  }

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1>Sign In</h1>

        <p className="auth-subtitle">
          Sign in to continue watching
        </p>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
          />

          <button type="submit">
            Sign In
          </button>

        </form>

        <p className="auth-footer">

          New to Netflix?{" "}

          <Link to="/register">
            Sign up now
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;