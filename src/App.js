import { Routes, Route, Navigate } from "react-router-dom";
import QuizLogin from "./pages/QuizLogin";
import Quiz from "./pages/Quiz";
import QuizResult from "./pages/QuizResult";
import QuizRegister from "./pages/QuizRegister";
import PrivateRoute from "./components/PrivateRoute";
import "../src/css/layout.css";

function App() {
  return (
    <Routes>
      <Route path="/quiz/register" element={<QuizRegister />} />
      <Route path="/" element={<Navigate to="/quiz/login" />} />
      <Route path="/quiz/login" element={<QuizLogin />} />
      <Route
        path="/quiz/start"
        element={
          <PrivateRoute>
            <Quiz />
          </PrivateRoute>
        }
      />
      <Route
        path="/quiz/result"
        element={
          <PrivateRoute>
            <QuizResult />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
