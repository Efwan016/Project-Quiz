import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function QuizRegister() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !password) {
      alert("Email dan password tidak boleh kosong");
      return;
    }

    localStorage.setItem(
      "registerUser",
      JSON.stringify({ email, password })
    );
    alert("Pendaftaran berhasil! Silakan login.");
    navigate("/quiz/login");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
        <h2 className="auth-title">Daftar Akun Kuis</h2>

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

        <button className="auth-btn" onClick={handleRegister}>Daftar</button>

        <p className="text">
          Sudah punya akun?{" "}
          <Link to="/quiz/login">Login di sini</Link>
        </p>
      </form>
    </div>
  );
}

export default QuizRegister;
