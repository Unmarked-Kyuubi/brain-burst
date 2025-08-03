// "use client";
// import React, { useEffect, useState } from "react";
// import { useSearchParams, useRouter } from "next/navigation";

// export default function ResultPage() {
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const [questions, setQuestions] = useState([]);
//   const [results, setResults] = useState({ correct: 0, wrong: 0 });

//   useEffect(() => {
//     const stored = localStorage.getItem("quizData");
//     if (!stored) {
//       router.replace("/"); // fallback if no data
//       return;
//     }

//     const { quizQuestions, answers } = JSON.parse(stored);
//     let correct = 0;

//     const processedQuestions = quizQuestions.map((q, i) => {
//       const isCorrect = answers[i] === q.answer;
//       if (isCorrect) correct++;
//       return {
//         question: q.question,
//         choices: q.choices,
//         selected: q.choices.indexOf(answers[i]),
//         correct: q.choices.indexOf(q.answer),
//       };
//     });

//     setQuestions(processedQuestions);
//     setResults({ correct, wrong: quizQuestions.length - correct });
//   }, []);

//   const onRetry = () => {
//     localStorage.removeItem("quizData");
//     router.replace("/");
//   };

//   return (
//     <div className="min-h-screen p-8 bg-gray-100 dark:bg-black text-black dark:text-white">
//       <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow mb-10">
//         <h2 className="text-2xl font-bold mb-4 text-center">Quiz Completed</h2>
//         <div className="flex justify-around text-lg">
//           <div>
//             <p className="font-semibold">Correct</p>
//             <p className="text-green-600">{results.correct}</p>
//           </div>
//           <div>
//             <p className="font-semibold">Wrong</p>
//             <p className="text-red-600">{results.wrong}</p>
//           </div>
//           <div>
//             <p className="font-semibold">Total</p>
//             <p>{questions.length}</p>
//           </div>
//         </div>
//         <button
//           onClick={onRetry}
//           className="mt-6 block mx-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
//         >
//           Try Again
//         </button>
//       </div>

//       <div className="max-w-3xl mx-auto space-y-6">
//         {questions.map((q, index) => (
//           <div
//             key={index}
//             className="bg-white dark:bg-gray-800 p-4 rounded shadow"
//           >
//             <h3 className="font-semibold mb-2">
//               {index + 1}. {q.question}
//             </h3>
//             <ul className="space-y-1">
//               {q.choices.map((choice, i) => {
//                 const isSelected = q.selected === i;
//                 const isAnswer = q.correct === i;
//                 const colorClass = isAnswer
//                   ? "text-green-600 font-semibold"
//                   : isSelected && !isAnswer
//                   ? "text-red-600"
//                   : "";

//                 return (
//                   <li
//                     key={i}
//                     className={`border px-3 py-2 rounded ${
//                       isAnswer
//                         ? "border-green-500"
//                         : isSelected
//                         ? "border-red-500"
//                         : "border-gray-300"
//                     } ${colorClass}`}
//                   >
//                     {choice}
//                     {isAnswer && <span> ✔</span>}
//                     {isSelected && !isAnswer && <span> ✖</span>}
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [questions, setQuestions] = useState([]);
  const [results, setResults] = useState({ correct: 0, wrong: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("quizData");
    if (!stored) {
      router.replace("/");
      return;
    }

    const { quizQuestions, answers } = JSON.parse(stored);
    let correct = 0;

    const processedQuestions = quizQuestions.map((q, i) => {
      const isCorrect = answers[i] === q.answer;
      if (isCorrect) correct++;
      return {
        question: q.question,
        explanation: q.explanation || "No explanation provided.",
        choices: q.choices,
        selected: q.choices.indexOf(answers[i]),
        correct: q.choices.indexOf(q.answer),
      };
    });

    setQuestions(processedQuestions);
    setResults({ correct, wrong: quizQuestions.length - correct });
  }, []);

  const total = questions.length;
  const percentage = total > 0 ? Math.round((results.correct / total) * 100) : 0;

  const onRetry = () => {
    localStorage.removeItem("quizData");
    router.replace("/");
  };

  const goToSlide = (index) => {
    if (index >= 0 && index < questions.length) setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-black text-black dark:text-white">
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow mb-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Quiz Completed</h2>
        <div className="flex justify-around text-lg flex-wrap gap-4 text-center">
          <div>
            <p className="font-semibold">Correct</p>
            <p className="text-green-600">{results.correct}</p>
          </div>
          <div>
            <p className="font-semibold">Wrong</p>
            <p className="text-red-600">{results.wrong}</p>
          </div>
          <div>
            <p className="font-semibold">Total</p>
            <p>{total}</p>
          </div>
          <div>
            <p className="font-semibold">Score</p>
            <p className="text-blue-600">{percentage}%</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="mt-6 block mx-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        >
          Try Again
        </button>
      </div>

      {questions.length > 0 && (
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
              <h3 className="font-semibold mb-2">
                {currentSlide + 1}. {questions[currentSlide].question}
              </h3>
              <ul className="space-y-2">
                {questions[currentSlide].choices.map((choice, i) => {
                  const isSelected = questions[currentSlide].selected === i;
                  const isAnswer = questions[currentSlide].correct === i;
                  const isCorrect = isSelected && isAnswer;

                  const colorClass = isCorrect
                    ? "text-green-600 font-semibold border-green-500"
                    : isAnswer
                    ? "text-green-600 font-semibold border-green-500"
                    : isSelected
                    ? "text-red-600 border-red-500"
                    : "border-gray-300";

                  return (
                    <li
                      key={i}
                      className={`border px-3 py-2 rounded ${colorClass}`}
                    >
                      {choice}
                      {isCorrect && <span> ✔</span>}
                      {isSelected && !isAnswer && <span> ✖</span>}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                <strong>Explanation:</strong> {questions[currentSlide].explanation}
              </p>
            </div>

            <div className="flex justify-between mt-4">
              <button
                disabled={currentSlide === 0}
                onClick={() => goToSlide(currentSlide - 1)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50"
              >
                Previous
              </button>
              <button
                disabled={currentSlide === questions.length - 1}
                onClick={() => goToSlide(currentSlide + 1)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>

            <div className="flex justify-center gap-2 mt-4">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full ${
                    currentSlide === index ? "bg-blue-500" : "bg-gray-400"
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
