"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import clsx from "clsx"
import { questions } from "@/data/questions"

export default function SubjectSelector({ perPage = 4, onSelect }) {
  const subjects = Object.keys(questions)
  const total = Math.ceil(subjects.length / perPage)
  const [page, setPage] = useState(0)
  // ["html", "css", "js", ...]
  const router = useRouter()

  const start = page * perPage
  const current = subjects.slice(start, start + perPage)

  return (
    <section className="max-w-md mx-auto py-8">
      {/* <h2 className="text-2xl font-semibold mb-4">Choose a Subject</h2> */}
      <div className="grid gap-5">
        {current.map((subj) => (
          <button
            key={subj}
            onClick={() => onSelect(subj)}
            // onClick={() =>
            //   router.push(
            //     `/quiz/${subj
            //       .toLowerCase()
            //       .replace(/\s+/g, "-")
            //       .replace(/\./g, "")}`,
            //   )
            // }
            // className={clsx(
            //   "px-4 py-2 rounded-lg text-lg font-medium border transition",
            //   "bg-white hover:bg-teal-50",
            //   "dark:bg-gray-800 dark:hover:bg-gray-700"
            // )}
            className="relative inline-block px-6 py-2 text-lg font-bold text-black dark:text-gray-300 bg-gray-300 dark:bg-gray-900 border-2 border-black dark:border-gray-600 rounded-md shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[2px] active:translate-y-[2px] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer">
 
          
            {subj.replace(/-/g, " ").toUpperCase()}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 disabled:opacity-50 rounded border-2 border-black dark:border-gray-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px] disabled:cursor-auto
          
          "
          // className="px-4 py-2 bg-gray-300 disabled:opacity-50 rounded border-2 border-black  shadow-[4px_4px_0_0_rgba(0,0,0,1)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px]
          // disabled:cursor-auto
          
          
          // "
        >
          Prev
        </button>
        <span className="self-center font-black text-gray-900 dark:text-gray-300">
          Page {page + 1} of {total}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, total - 1))}
          disabled={page === total - 1}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 disabled:opacity-50 rounded border-2 border-black dark:border-gray-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px] disabled:cursor-auto
          "
          // className="px-4 py-2 bg-gray-300 disabled:opacity-50 rounded border-2 border-black  shadow-[4px_4px_0_0_rgba(0,0,0,1)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px]
          // disabled:cursor-auto
          // "
        >
          Next
        </button>
      </div>
    </section>
  )
}

// relative inline-block px-6 py-2 text-lg font-bold text-black dark:text-white bg-gray-300 dark:bg-gray-700 border-2 border-black dark:border-white rounded-md shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.5)] duration-200 transition-transform active:translate-x-[2px] active:translate-y-[2px] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer">
 


// import { questions } from "@/data/questions";

// export default function SubjectSelector({ onSelect }) {
//   const subjects = Object.keys(questions);

//   return (
//     <div className="space-y-4 text-center">
//       <h2 className="text-2xl font-bold mb-4">Choose a Subject</h2>
//       <div className="grid grid-cols-2 gap-4">
//         {subjects.map((subj) => (
//           <button
//             key={subj}
//             onClick={() => onSelect(subj)}
//             className="px-4 py-2 rounded-lg text-lg font-semibold bg-gray-100 hover:bg-teal-100 transition duration-200"
//           >
//             {subj.toUpperCase()}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }
