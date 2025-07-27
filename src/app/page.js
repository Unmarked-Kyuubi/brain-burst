import Image from "next/image"
import toggle from "react-toggl"
import React, {useState} from "react"

export default function Home() {
  return (<>
 <nav className="navbar flex justify-between p-7">
   <section className="navbar__left flex gap-4 items-center">
    
     {/* <Image className="navbar__logo" src="/logo.svg" alt="" width={50} height={20}/> */}
     <Image className="navbar__logo" src="/logo.svg" alt="" width={42} height={16}/>
      <p className="navbar__text text-4xl font-bold">
          Brain Burst
        </p>
   </section>
    <section className="navbar__right">
       <p>navbar</p>
      </section>

   </nav>

<h1>My header</h1>

{/* <img src="https://loading.io/asset/792629" alt="Loading"/> */}

</>

  )
}

// export default function Navbar() {
   
   
// }

export const DarkMode = () => {

const [isdark, setIsDark] = useState(true)

}