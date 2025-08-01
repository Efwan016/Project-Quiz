import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions.json";

function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.answer) {
      setScore(score + 1);
    }

    setSelectedAnswer("");

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      localStorage.setItem(
        "quizScore",
        score + (selectedAnswer === currentQuestion.answer ? 1 : 0)
      );
      navigate("/quiz/result");
    }
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-container">
        <h2 className="quiz-question">Soal {currentIndex + 1} dari {questions.length}</h2>
        <p className="quiz-question">{currentQuestion.question}</p>

        <div className="quiz-options">
          {[1, 2, 3, 4].map((num) => {
            const option = currentQuestion[`option${num}`];
            return (
              <label
                key={num}
                className={`quiz-option ${selectedAnswer === option ? "selected" : ""}`}
                onClick={() => setSelectedAnswer(option)}
              >
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={() => setSelectedAnswer(option)}
                  style={{ display: "none" }}
                />
                {option}
              </label>
            );
          })}
        </div>

        <div className="quiz-footer">
          <div>Soal {currentIndex + 1} dari {questions.length}</div>
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!selectedAnswer}
          >
            {currentIndex + 1 === questions.length ? "🎉 Selesai" : "➡️ Selanjutnya"}
          </button>
        </div>
      </div>
    </div>
  );

}

export default Quiz;
