"use client";

import { Contact } from "@/components/Contact";
import { ProjectSection } from "@/components/ProjectSection";
import SkillsSection from "@/components/SkillsSection";
import Github_Calender from "@/components/Github_Calender";
import { AboutMeSection } from "@/components/AboutMe";
import { useEffect, useState } from "react";
import Loader from "@/components/Mainloader";
import { Highlighter } from "@/components/ui/highlighter";

export default function Home() {
  const [show, setShow] = useState(true);
  const [repeat, setRepeat] = useState(true)

  useEffect(() => {
    const id = setInterval(()=>{
      setRepeat((repeat)=> !repeat)
    },3000)

    return () =>{
      clearInterval(id)
    }
  },[])

  return (
    <>
      {show && <Loader onLoadComplete={() => setShow(false)} />}
      <div id="main" className="flex flex-col relative w-full items-center justify-center h-full">
        
        {/* <img className='absolute transition ease-in-out z-20' src="Dog-unscreen.gif"></img> */}
        <img
          src="/Screenshot 2024-06-02 210438.png"
          height="200px"
          width="200px"
          className="object-cover rounded-full mt-5"
        />
        <section>
          <div className="flex flex-col items-center transform-all ease-in-out duration-200 justify-center h-fit mt-5 w-full">
            <h1
              className={`font-bold text-xl md:text-4xl p-2 border border-border rounded-md font-mono text-[hsl(216,38%,72%)]`}
            >
              NEERAJ KOMATISHETTI
            </h1>
            <br></br>
            <p className="text-lg">Lets Build Together!</p>
            {repeat ?<p className="w-[80%] sm:w-[40vw] my-2 text-center p-2 text-md/8 text-gray-400 border border-border rounded-md">
              Hi, I am Neeraj,{" "}
              <Highlighter action="underline" color="#FF9800">
                I like building things that last!
              </Highlighter>{" "}
              if you too then,{" "}
              <Highlighter action="highlight" color="#87CEFA">
                <span className="text-black">let's collaborate!</span>
              </Highlighter>
            </p>:
            <p className="w-[80%] sm:w-[40vw] my-2 text-center p-2 text-gray-400 border border-border rounded-md">
            Hi, I am Neeraj,I like building things that last! if you too then,let's collaborate!
          </p>
            }
          </div>
        </section>

        <AboutMeSection />

        <SkillsSection />

        <ProjectSection />

        <Github_Calender />

        <Contact />
      </div>
    </>
  );
}
