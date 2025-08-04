"use client"
import React, { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"

export default function ResultPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [quizQuestions, setQuizQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [detailedResults, setDetailedResults] = useState([])
  const [results, setResults] = useState({ correct: 0, wrong: 0 })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [score, setScore] = useState(null)

  const letterToIndex = { a: 0, b: 1, c: 2, d: 3 }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("quizData")

      if (stored) {
        const { quizQuestions, answers } = JSON.parse(stored)
        setQuizQuestions(quizQuestions)
        setAnswers(answers)

        const evaluated = quizQuestions.map((q, i) => {
          const selected = answers[i]
          const correct = q.answer

          return {
            question: q.question,
            selectedChoice: q.choices[letterToIndex[selected]],
            correctChoice: q.choices[letterToIndex[correct]],
            isCorrect: selected === correct,
            explanation: q.explanation
          }
        })

        const correctCount = evaluated.filter(res => res.isCorrect).length
        setResults({ correct: correctCount, wrong: quizQuestions.length - correctCount })
        setDetailedResults(evaluated)
      }

      const savedScore = localStorage.getItem("score")
      if (savedScore) setScore(savedScore)
    }
  }, [])

  if (!quizQuestions.length) {
    return <p className="text-center py-10">Loading results...</p>
  }

  const total = quizQuestions.length
  const percentage = total > 0 ? Math.round((results.correct / total) * 100) : 0

  const onRetry = () => {
    localStorage.removeItem("quizData")
    router.replace("/")
  }

  const goToSlide = (index) => {
    if (index >= 0 && index < quizQuestions.length) setCurrentSlide(index)
  }

  const currentQuestion = quizQuestions[currentSlide]
  const currentSelectedLetter = answers[currentSlide]
  const currentSelectedIndex = letterToIndex[currentSelectedLetter]
  const currentCorrectIndex = letterToIndex[currentQuestion.answer]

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
            <p className="text-teal-500">{percentage}%</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="mt-6 block mx-auto bg-purple-800 font-bold hover:bg-purple-700 text-gray-300 py-2 px-4 rounded border-2 border-purple-900 transition-transform duration-200 active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer"
        >
          Try Again
        </button>
      </div>

      <div className="max-w-3xl mx-auto"> 
        <div className="relative">
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <h3 className="font-semibold mb-2">
              {currentSlide + 1}. {currentQuestion.question}
            </h3>
            <ul className="space-y-2">
              {currentQuestion.choices.map((choice, i) => {
                const isSelected = i === currentSelectedIndex
                const isCorrect = i === currentCorrectIndex

                const colorClass = isCorrect
                  ? "text-green-600 font-semibold border-green-500"
                  : isSelected
                  ? "text-red-600 border-red-500"
                  : "border-gray-300"

                return (
                  <li key={i} className={`border px-3 py-2 rounded ${colorClass}`}>
                    {choice}
                    {isCorrect && <span> ✔</span>}
                    {isSelected && !isCorrect && <span> ✖</span>}
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              <strong>Explanation:</strong> {currentQuestion.explanation}
            </p>
          </div>

          <div className="flex justify-between mt-4">
            <button
              disabled={currentSlide === 0}
              onClick={() => goToSlide(currentSlide - 1)}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 rounded border-2 border-black dark:border-gray-600 shadow duration-200 transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-50 cursor-pointer"
            >
              Previous
            </button>
            <button
              disabled={currentSlide === quizQuestions.length - 1}
              onClick={() => goToSlide(currentSlide + 1)}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 rounded border-2 border-black dark:border-gray-600 shadow duration-200 transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-50 cursor-pointer"
            >
              Next
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {quizQuestions.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  currentSlide === index ? "bg-purple-700" : "bg-gray-400"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
