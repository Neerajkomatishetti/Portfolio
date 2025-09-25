import { Contact } from '@/components/Contact';
import { ProjectSection } from '@/components/ProjectSection';
import SkillsSection from '@/components/SkillsSection';
import { Bungee_Spice, Press_Start_2P } from 'next/font/google';

export const bungeeFont = Bungee_Spice({
  subsets: ['latin-ext'],
  weight: '400'
});

const Press_Font = Press_Start_2P({
  subsets: ['latin-ext'],
  weight: '400'
});


export default function Home() {
  return (
    <div className="w-screen h-full">
      <section>
       <div className="flex flex-col items-center justify-center h-[40vh] w-full">
         <h1 className={`${Press_Font.className} text-emerald-300 font-bold md:text-4xl animate-pulse `}>NEERAJ KOMATISHETTI</h1>
         <br></br>
         <p className={`${bungeeFont.className} text-2xl `} >Lets Build Together!</p>
       </div>
      </section>
      <section>
        <SkillsSection/>
      </section>
      <section>
         <ProjectSection/>
      </section>
      <section id="contact-me">
        <Contact/>
      </section>
    </div>
  );
}
