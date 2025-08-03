"use client";
import { useState } from "react";
import clsx from "clsx";


const letters = ["a", "b", "c", "d"];

export default function OptionSelector({ choices, onChange, selected }) {
  return (
    <div className="flex flex-col gap-4">
      {choices.map((choice, index) => {
        const letter = letters[index];
        const isSelected = selected === letter;

        return (
          <button
            key={index}
            onClick={() => onChange(letter)}
            className={`relative inline-block w-full px-6 py-3 text-lg font-bold border-2 rounded-md shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] transition duration-200 ease-in-out cursor-pointer
              
              ${
  isSelected
    ? "bg-purple-950 text-gray-300 border-purple-900"
    : "hover:bg-purple-100 dark:hover:bg-purple-500 dark:text-gray-300 bg-gray-300 dark:bg-gray-900 border-black dark:border-gray-600 hover:-translate-x-[2px] hover:-translate-y-[2px] active:translate-x-[2px] active:translate-y-[2px]  text-black"
}`}
// Make purple box shadow
            // className={`border px-4 py-2 rounded text-left ${
            //   isSelected
            //     ? "bg-blue-500 text-white"
            //     : "bg-white dark:bg-gray-800"
            // }`}
          >
            {choice}
          </button>
        );
      })}
    </div>
  );
// I have 3 blocks of code. THe first one is my actual code I want to edit. THe second one I want you to copy all the transition styles. THe third one I want you to coopy the general appearance the border, bg color and the light dark styles also for the slected and hover bg colors change it from that bright blue to an accent color you think would rhyme with the background color 

  // className={clsx(
//               "w-full px-6 py-3 text-lg font-semibold border-2 rounded-md transition shadow-md",
//               selected === option
//                 ? "bg-indigo-600 text-white border-indigo-600"
//                 : "bg-white text-gray-900 border-gray-300",
//               "hover:-translate-x-[2px] hover:-translate-y-[2px] duration-200 ease-in-out focus:outline-none",
//               selected === option && "ring-2 ring-indigo-300 ring-offset-2"
//             )}

  // relative inline-block px-6 py-2 text-lg font-bold text-black dark:text-gray-300 bg-gray-300 dark:bg-gray-900 border-2 border-black dark:border-gray-600 rounded-md shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(106,114,130,0.4)] duration-200 transition-transform active:translate-x-[2px] active:translate-y-[2px] hover:-translate-x-[2px] hover:-translate-y-[2px] cursor-pointer
}



// "use client";
// import { useState } from "react";
// import { RadioGroup, Radio, Label } from "@headlessui/react";
// import { questions } from "../data/questions.js";
// import clsx from 'clsx'

// /**
//  * Example usage:
//  * <OptionSelector
//  *    question="What's your favorite frontend framework?"
//  *    options={['React', 'Vue', 'Svelte', 'Angular']}
//  * answer=
//  * />
//  */

// // const subjects = []

// export default function OptionSelector({question, options, onChange}) {

// const [selected, setSelected] = useState(options[0]);

// const handleSelect = (value) => {
//  setSelected(value);
//  onChange?.(value)
// }

// console.log(question);

// return (
//    <section className="question__wrapper">
//        <RadioGroup value={selected} onChange={handleSelect}>
//         <Label className="sr-only">{question}</Label>
//         <div className="space-y-2">
//           {options.map((opt) => (
//             <Radio key={opt} value={opt} as="div" className="rounded-lg  w-3/4 ml-auto">
//               {({ active, checked }) => (
//                 <button
//                   className={

//                 clsx(
//                     " px-4 py-2 text-left border rounded-lg transition w-full text-xl ",
//                     active && "ring-2 ring-offset-2 ring-indigo-300",
//                     checked ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-900 border-gray-300"
                
//               )}
//                   // className={
//                   //   "w-full px-4 py-2 text-left border-2 rounded-lg transition"
                
//                   // }
//                 >
//                    {checked && <span className="size-2 rounded-full bg-white" />}
//                   {opt}
//                 </button>
//               )}
//             </Radio>
//           ))}
//         </div>
//       </RadioGroup>
    
//    </section>
// )
// }





// /* 
// http://localhost:3000/quiz/Web Technology
// http://localhost:3000/quiz/html
// http://localhost:3000/quiz/css
// http://localhost:3000/quiz/Javascript
// http://localhost:3000/quiz/react
// http://localhost:3000/quiz/TAILWIND
// http://localhost:3000/quiz/TYPE SCRIPT
// http://localhost:3000/quiz/NODE.JS


// */






// export default function OptionSelector({  options = [], onChange }) {
//   const [selected, setSelected] = useState(options[0]);

//   const handleSelect = (value) => {
//     setSelected(value);
//     onChange?.(value);
//   };

//   return (
//     <section className="max-w-xl mx-auto py-10 px-4">
     

//       <div className="grid gap-4">
//         {options.map((option) => (
//           <button
//             key={option}
//             onClick={() => handleSelect(option)}
//             className={clsx(
//               "w-full px-6 py-3 text-lg font-semibold border-2 rounded-md transition shadow-md",
//               selected === option
//                 ? "bg-indigo-600 text-white border-indigo-600"
//                 : "bg-white text-gray-900 border-gray-300",
//               "hover:-translate-x-[2px] hover:-translate-y-[2px] duration-200 ease-in-out focus:outline-none",
//               selected === option && "ring-2 ring-indigo-300 ring-offset-2"
//             )}
//           >
//             {option}
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }
