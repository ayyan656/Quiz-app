// QuestionCard.jsx
import React from "react";

function QuestionCard({ questionData, handleAnswer, current, total }) {
  return (
    <div className="w-96 bg-white p-6 rounded shadow">
      {/* Question text */}
      <h2 className="text-xl font-semibold mb-4">
        {questionData.question}
      </h2>

      {/* Render all the options as buttons */}
      <div className="space-y-2">
        {questionData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            className="w-full text-left border border-gray-300 px-4 py-2 rounded hover:bg-blue-100 transition"
          >
            {option}
          </button>
        ))}
      </div>

      {/* Show current question number */}
      <p className="text-sm mt-4 text-gray-500">
        Question {current + 1} of {total}
      </p>
    </div>
  );
}

export default QuestionCard;
