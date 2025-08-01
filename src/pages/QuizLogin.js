import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function QuizLogin() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("registerUser"));
    if (storedUser && email === storedUser.email && password === storedUser.password) {
      navigate("/quiz/start");
    } else {
      alert("Email atau password salah");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
        <h2 className="auth-title">Login Kuis</h2>

        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>Login</button>

        <p className="text">
          Belum punya akun?{" "}
          <Link to="/quiz/register">Daftar di sini</Link>
        </p>
      </form>
    </div>
  );
}

export default QuizLogin;
