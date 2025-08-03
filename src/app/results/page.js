import React from "react";

export default function ResultPage({ results, questions, onRetry }) {
  const { correct, wrong } = results;
  const total = questions.length;

  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-black text-black dark:text-white">
      {/* Score Summary */}
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow mb-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Quiz Completed</h2>
        <div className="flex justify-around text-lg">
          <div>
            <p className="font-semibold">Correct</p>
            <p className="text-green-600">{correct}</p>
          </div>
          <div>
            <p className="font-semibold">Wrong</p>
            <p className="text-red-600">{wrong}</p>
          </div>
          <div>
            <p className="font-semibold">Total</p>
            <p>{total}</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="mt-6 block mx-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        >
          Try Again
        </button>
      </div>

      {/* Review Questions */}
      <div className="max-w-3xl mx-auto space-y-6">
        {questions.map((q, index) => {
          const isCorrect = q.selected === q.correct;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-4 rounded shadow"
            >
              <h3 className="font-semibold mb-2">
                {index + 1}. {q.question}
              </h3>
              <ul className="space-y-1">
                {q.choices.map((choice, i) => {
                  const isSelected = q.selected === i;
                  const isAnswer = q.correct === i;
                  const colorClass = isAnswer
                    ? "text-green-600 font-semibold"
                    : isSelected && !isAnswer
                    ? "text-red-600"
                    : "";

                  return (
                    <li
                      key={i}
                      className={`border px-3 py-2 rounded ${
                        isAnswer
                          ? "border-green-500"
                          : isSelected
                          ? "border-red-500"
                          : "border-gray-300"
                      } ${colorClass}`}
                    >
                      {choice}
                      {isAnswer && <span> ✔</span>}
                      {isSelected && !isAnswer && <span> ✖</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
