"use client";
import { useState } from "react";
import { RadioGroup, Radio, Label } from "@headlessui/react";
import { questions } from "../data/questions.js";
import clsx from 'clsx'

/**
 * Example usage:
 * <OptionSelector
 *    question="What's your favorite frontend framework?"
 *    options={['React', 'Vue', 'Svelte', 'Angular']}
 * />
 */

// const subjects = []

export default function OptionSelector({question, options, onChange}) {

const [selected, setSelected] = useState(options[0]);

const handleSelect = (value) => {
 setSelected(value);
 onChange?.(value)
}

console.log(question);

return (
   <section className="question__wrapper">
       <RadioGroup value={selected} onChange={handleSelect}>
        <Label className="sr-only">{question}</Label>
        <div className="space-y-2">
          {options.map((opt) => (
            <Radio key={opt} value={opt} as="div" className="rounded-lg  w-3/4 ml-auto">
              {({ active, checked }) => (
                <button
                  className={

                clsx(
                    " px-4 py-2 text-left border rounded-lg transition w-full text-xl ",
                    active && "ring-2 ring-offset-2 ring-indigo-300",
                    checked ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-900 border-gray-300"
                
              )}
                  // className={
                  //   "w-full px-4 py-2 text-left border-2 rounded-lg transition"
                
                  // }
                >
                   {checked && <span className="size-2 rounded-full bg-white" />}
                  {opt}
                </button>
              )}
            </Radio>
          ))}
        </div>
      </RadioGroup>
    
   </section>
)
}





/* 
http://localhost:3000/quiz/WEB TECHNOLOGY
http://localhost:3000/quiz/HTML
http://localhost:3000/quiz/css
http://localhost:3000/quiz/JAVASCRIPT
http://localhost:3000/quiz/REACT
http://localhost:3000/quiz/TAILWIND
http://localhost:3000/quiz/TYPE SCRIPT
http://localhost:3000/quiz/NODE.JS


*/