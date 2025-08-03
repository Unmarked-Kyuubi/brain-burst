// "use client"
// import { useRouter } from "next/navigation"
// import { useState } from "react"
// import clsx from "clsx"
// import { questions } from "@/data/questions"

// export default function AmountSelector({ perPage = 4 }) {
// //   const subjects = Object.keys(questions)
// // const total = Math.ceil(subjects.length / perPage)
// // const [page, setPage] = useState(0)
// // ["html", "css", "js", ...]

//   // const start = page * perPage
//   // const current = subjects.slice(start, start + perPage)

// const questionAmount = ['5', '10', '15', '20']
//   const router = useRouter()

//   return (
//     <section className="max-w-md mx-auto py-8">
//       {/* <h2 className="text-2xl font-semibold mb-4">Choose a Subject</h2> */}
//       <div className="grid gap-5">
//         {questionAmount.map((amnt) => (
//           <button
//             key={amnt}
//             onClick={() =>
//               router.push(
//                 `/quiz/${amnt
//                   .toLowerCase()
//                   .replace(/\s+/g, "-")
//                   .replace(/\./g, "")}`,
//               )
//             }
//             // className={clsx(
//             //   "px-4 py-2 rounded-lg text-lg font-medium border transition",
//             //   "bg-white hover:bg-teal-50",
//             //   "dark:bg-gray-800 dark:hover:bg-gray-700"
//             // )}
//             className=" relative inline-block px-6 py-2 text-lg font-bold text-black bg-gray-300 border-2 border-black rounded-md shadow-[4px_4px_0_0_rgba(0,0,0,1)] duration-200 transition-transform active:translate-x-[2px] active:translate-y-[2px] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer"
//           >
//             {amnt}
//           </button>
//         ))}
//       </div>

//        {/* <div className="flex justify-between mt-8">
//         <button
//           onClick={() => setPage((p) => Math.max(p - 1, 0))}
//           disabled={page === 0}
//           className="px-4 py-2 bg-gray-300 disabled:opacity-50 rounded border-2 border-black  shadow-[4px_4px_0_0_rgba(0,0,0,1)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px]
//           disabled:cursor-auto
          
          
//           "
//         >
//           Prev
//         </button>
//         <span className="self-center font-black text-gray-900 ">
//           Page {page + 1} of {total}
//         </span>
//         <button
//           onClick={() => setPage((p) => Math.min(p + 1, total - 1))}
//           disabled={page === total - 1}
//           className="px-4 py-2 bg-gray-300 disabled:opacity-50 rounded border-2 border-black  shadow-[4px_4px_0_0_rgba(0,0,0,1)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px]
//           disabled:cursor-auto
//           "
//         >
//           Next
//         </button>
//       </div> */}
//     </section>
//   )
// }






export const options = [5, 10, 15, 20];
export default function QuestionCountSelector({ subject, onSelectCount }) {


  return (
    <div className="text-center space-y-6">
      <h2 className="text-xl font-bold">How many questions for {subject.replace(/-/g, " ").toUpperCase()}?</h2>
      <div className="flex justify-center gap-4">
        {options.map((num) => (
          <button
            key={num}
            onClick={() => onSelectCount(num)}
           
            className="px-4 py-2 bg-gray-300 dark:bg-gray-900 text-black dark:text-gray-300 disabled:opacity-50 rounded border-2 border-black dark:border-gray-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[1px] active:translate-y-[1px] hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer disabled:active:translate-x-[0px] disabled:active:translate-y-[0px] disabled:hover:-translate-x-[0px] disabled:hover:-translate-y-[0px] disabled:cursor-auto
          
          "
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}
