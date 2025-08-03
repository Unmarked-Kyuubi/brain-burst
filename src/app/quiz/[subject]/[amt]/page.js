"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import OptionSelector from "@/app/optionSelector";
import { Navbar } from "@/app/page";
import { options } from "@/app/amountSelector";

export default function QuizPage() {
  const { subject, amt } = useParams();
  const router = useRouter();

  const subjectFormatted = subject.replace(/-/g, " ");
  const count = parseInt(amt, 10);
    const allowedCounts = options;

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isDark, setIsDark] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  // useEffect(() => {
  //   const subjectKey = subjectFormatted.toLowerCase(); // match your data key format
  //   const subjectQuestions = questions[subjectKey] || [];

  //   // if (subjectQuestions.length === 0 || isNaN(count) || count < 1) {
  //   if (!subjectKey || !allowedCounts.includes(count)) {
  //     // Invalid subject or amount
  //     router.replace("/404");
  //     return;
  //   }



  //   const shuffled = subjectQuestions.sort(() => 0.5 - Math.random());
  //   const selected = shuffled.slice(0, count);

  //   setQuizQuestions(selected);
  //   setAnswers(new Array(selected.length).fill(null));
  //   setIsLoading(false);
  // }, [subjectFormatted, count]);

useEffect(() => {
  const subjectKey = subject.toLowerCase(); // use subject directly without replace
  const count = parseInt(amt, 10);

  if (!questions[subjectKey] || !allowedCounts.includes(count)) {
    router.replace("/404");
    return;
  }

  const subjectQuestions = questions[subjectKey];
  const shuffled = [...subjectQuestions].sort(() => 0.5 - Math.random()); 
const selected = shuffled.slice(0, count); // no need to duplicate




  setQuizQuestions(selected);
  setAnswers(new Array(selected.length).fill(null));
  setIsLoading(false);
}, [subject, amt]);




  const handleAnswer = (value) => {
    const updated = [...answers];
    updated[current] = value;
    setAnswers(updated);
  };

  const goNext = () =>
    setCurrent((c) => Math.min(c + 1, quizQuestions.length - 1));
  const goPrev = () => setCurrent((c) => Math.max(c - 1, 0));

  const endQuiz = () => {
 
  let correct = 0;
  quizQuestions.forEach((q, i) => {
    if (answers[i] === q.answer) correct++;
  });
  alert(`You got ${correct} out of ${quizQuestions.length} correct!`);


  };

  if (isLoading) {
    return <p className="text-center py-10">Loading questions...</p>;
  }

  const currentQuestion = quizQuestions[current];
  console.log("Current Options:", currentQuestion.choices);

  console.log("Selected Answer:", answers[current]);
console.log("Correct Answer:", currentQuestion.answer);


  return (
    <>
      <Navbar />

      <section className="main__section grid px-16 items-center  min-h-9/10">
        <section className="main__hero-text flex flex-col mb-6 ">
          <h1 className="text-md question__counter mb-3">
             Question {current + 1} of {quizQuestions.length}
          </h1>

          <p className="text-sm italic text-gray-400 mb-1">
  Topic: {subject.replace(/-/g, " ").toUpperCase()}
</p>

          <p className="text-3xl font-black heading-text mb-2 main__question">
          {currentQuestion.question}
          </p>
        </section>

        <section className="main__question-section w-full">
          

           <OptionSelector
  choices={currentQuestion.choices}
  selected={answers[current]}
  onChange={handleAnswer}
/>


            <div className="mt-6 flex justify-between">
              <button
                onClick={goPrev}
                disabled={current === 0}
                className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
              >
                Previous
              </button>
              {current === quizQuestions.length - 1 ? (
                <button
                  onClick={endQuiz}
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Finish Quiz
                </button>
              ) : (
                <button
  onClick={goNext}
  className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
  disabled={answers[current] == null}
>

                  Next
                </button>
              )}
            </div>
        </section>
        
          </section> 
        
    </>
  );
}
