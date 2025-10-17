import React, { useState } from "react";
import QuestionCard from "./QuestionCard";
import Result from "./Result";
import quizData from "../Data/QuizData";

function Quiz() {
  // Keep track of which question the user is currently on
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Keep track of the user’s score
  const [score, setScore] = useState(0);

  // Show results when the quiz is finished
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // This function runs when the user clicks on an answer
  const handleAnswerClick = (selectedOption) => {
    // Check if the selected answer is correct
    const current = quizData[currentQuestion];
    if (selectedOption === current.answer) {
         setScore(score + 1)
    }


    // Move to the next question
    const nextQuestion = currentQuestion + 1;

    // If there are still questions left, show the next one
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      // Otherwise, show the result screen
      setIsQuizFinished(true);
    }
  };

  // Restart the quiz from the beginning
  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setIsQuizFinished(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-900">
      <h1 className="text-3xl font-bold mb-6">Simple Quiz App</h1>

      {/* Show result if quiz is finished */}
      {isQuizFinished ? (
        <Result
          score={score}
          total={quizData.length}
          handleRestart={handleRestartQuiz}
        />
      ) : (
        // Show question card if quiz is not finished
        <QuestionCard
          questionData={quizData[currentQuestion]}
          handleAnswer={handleAnswerClick}
          current={currentQuestion}
          total={quizData.length}
        />
      )}
    </div>
  );
}

export default Quiz;
