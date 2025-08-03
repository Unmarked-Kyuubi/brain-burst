"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function QuizRedirect({ subject, count }) {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push(
        `/quiz/${subject
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/\./g, "-")}/${count}`,
      )
    }, 2000)

    return () => clearTimeout(timer)
  }, [router, subject])

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold">Quiz Starting...</h2>
      <p className="mt-4 text-lg">Subject: {subject.replace(/-/g, " ").toUpperCase()}</p>
      <p>Number of Questions: {count}</p>
    </div>
  )
}

// import { useRouter } from "next/navigation"
// export default function Quiz({ subject, count }) {

//    const router = useRouter()
//        router.push(
//                 `/quiz/${subject
//                   .toLowerCase()
//                   .replace(/\s+/g, "-")
//                   .replace(/\./g, "")}`,
//               )
//    return (
//     <div className="text-center">
//       <h2 className="text-2xl font-bold">Quiz Starting</h2>
//       <p className="mt-4 ">Subject: {subject}</p>
//       <p>Number of Questions: {count}</p>

//     </div>
//   );
// }
