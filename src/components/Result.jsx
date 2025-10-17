import React from "react";

function Result({ score, total, handleRestart }) {
  return (
    <div className="text-center bg-white p-6 rounded shadow w-80">
      <h2 className="text-2xl font-semibold mb-4">
        You got {score} out of {total} correct!
      </h2>

      <p className="text-gray-600 mb-6">
        {score === total
          ? "Perfect score! Great job!"
          : "Good effort — try again to improve your score."}
      </p>

      <button
        onClick={handleRestart}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
