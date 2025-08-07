"use client"

import Image from "next/image"
import { Switch } from "@headlessui/react"
import { useEffect, useState } from "react"
import QuizRedirect from "./quizRedirect.js"
import SubjectSelector from "./topicSelector"
import QuestionCountSelector from "./amountSelector"
import { questions } from "@/data/questions"

export default function Home() {
  const questionList = Object.keys(questions)

  return (
    <>
      <Navbar></Navbar>

      <section className="main__section grid  px-16 items-center min-h-9/10 bg-red">
        <section className="main__hero-text flex  flex-col ">
          <h1 className="text-5xl font-black heading-text mb-5 hero-text">
            Master Frontend Development - One Quiz at a Time
          </h1>
          <p className="text-md main__hero-description">
            Pick your subject to begin your journey toward becoming a sharper
            developer.
          </p>
        </section>
        <section className="main__question-section w-full">
          <QuizSetup></QuizSetup>
          {/* 
            {questions.map((q, i) => (
        <div key={i}>
          <h2>{q.question}</h2>
        </div>
      ))} 
        
      <OptionSelector
        question="What’s the capital of France?"
        options={["Paris", "London", "Berlin", "Rome"]}
        // onChange={handleAnswer}
      /> */}
        </section>
      </section>
    </>
  )
}

// export default function Navbar() {

// }

export function Navbar() {
  return (
    <nav className="navbar bg-teal-600 flex justify-between px-6 h-1/10 items-center border-b-2 border-b-zinc-900 ">
      <section className="navbar__left flex gap-3 items-center">
        {/* <Image className="navbar__logo" src="/logo.svg" alt="" width={50} height={20}/> */}
        <Image
          className="navbar__logo"
          src="/logo.svg"
          alt=""
          width={40}
          height={15}
        />
        <p className="navbar__text text-3xl text-zinc-900 font-bold">
          Brain Burst
        </p>
      </section>
      <section className="navbar__right">
        <DarkMode></DarkMode>
      </section>
    </nav>
  )
}

export const DarkMode = () => {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark")
    } else {
      document.body.classList.remove("dark")
    }
  }, [isDark])

  return (
    <Switch
      checked={isDark}
      onChange={setIsDark}
      className={`${
        isDark ? "bg-gray-700" : "bg-yellow-200"
      } relative inline-flex h-6 w-16 items-center rounded-full ease-in-out outline-zinc-900
     outline-2 focus:outline-2 focus:outline-zinc-900
    transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-zinc-900`}
    >
      <span className="sr-only">Toggle dark mode</span>
      <span
        aria-hidden="true"
        className={`${
          isDark ? "translate-x-10" : "translate-x-1"
        } inline-block h-5 w-5 transform rounded-full bg-white border-2 border-zinc-900 shadow-xl transition-transform duration-300`}
      />
      <span
        className={`absolute left-1 top-1/2 -translate-y-1/2 text-sm transition-opacity duration-300 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
      >
        🌕
      </span>
      <span
        className={`absolute right-1 top-1/2 -translate-y-1/2 text-sm transition-opacity duration-300 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
      >
        🔆
      </span>
    </Switch>
  )
}

export function QuizSetup() {
  const [step, setStep] = useState("subject") // 'subject' | 'count' | 'quiz'
  const [subject, setSubject] = useState(null)
  const [questionCount, setQuestionCount] = useState(null)

  const handleSubjectSelect = (selected) => {
    setSubject(selected)
    setStep("count")
  }

  const handleCountSelect = (count) => {
    setQuestionCount(count)
    setStep("quiz") // or trigger quiz logic
  }

  return (
    <section className="max-w-md mx-auto py-8 transition-all duration-300">
      {step === "subject" && <SubjectSelector onSelect={handleSubjectSelect} />}
      {step === "count" && (
        <QuestionCountSelector
          subject={subject}
          onSelectCount={handleCountSelect}
        />
      )}
      {step === "quiz" && (
        <QuizRedirect subject={subject} count={questionCount} />
      )}
    </section>
  )
}

