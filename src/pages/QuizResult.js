import React from "react";
import { useNavigate } from "react-router-dom";

export default function QuizResult() {
  const score = localStorage.getItem("quizScore");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("registerUser");
    localStorage.removeItem("quizScore");
    navigate("/quiz/login");
  };

  const handleTryAgain = () => {
    localStorage.removeItem("quizScore");
    navigate("/quiz/start");
  };

  return (
    <div className="result-wrapper">
      <div className="result-box">
        <h2>Hasil Kuis</h2>
        <p>Skor kamu adalah:</p>
        <h1>{score} / 5</h1>

        <div className="btn-group">
          <button onClick={handleTryAgain}>Coba Lagi</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
