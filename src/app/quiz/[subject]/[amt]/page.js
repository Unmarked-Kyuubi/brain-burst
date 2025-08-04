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

  // const endQuiz = () => {
 
  // let correct = 0;
  // quizQuestions.forEach((q, i) => {
  //   if (answers[i] === q.answer) correct++;
  // });
  // router.push(`/results?score=${correct}&total=${quizQuestions.length}`);
  // console.log(`You got ${correct} out of ${quizQuestions.length} correct!`);

  // };
  const endQuiz = () => {
 
const quizData = {
    quizQuestions,
    answers,
  };

  localStorage.setItem("quizData", JSON.stringify(quizData));
  router.push("/results");
  
  // console.log(`You got ${correct} out of ${quizQuestions.length} correct!`);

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
    className={`px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 rounded border-2 border-black dark:border-gray-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:opacity-50 disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px] disabled:cursor-auto`}
  >
    Previous
  </button>

  {current === quizQuestions.length - 1 ? (
    <button
      onClick={endQuiz}
      className={`px-4 py-2 bg-purple-600 text-gray-300 rounded border-2 border-purple-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer`}
    >
      Finish Quiz
    </button>
  ) : (
    <button
      onClick={goNext}
      disabled={answers[current] == null}
      className={`px-4 py-2 bg-purple-900 text-gray-300 rounded border-2 border-purple-800 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:opacity-50 disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px] disabled:cursor-auto`}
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
