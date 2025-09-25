import { bungeeFont } from "@/app/page"
import { ProjectCard } from "./ProjectCard"


const Projects = [{
  title: "Medium Clone",
  Description: "A FullStack Medium Clone built with React, Hono, Cloudflare and PostgresSQL ",
  link: "https://medium-9c8n.vercel.app/",
  github: "https://github.com/Neerajkomatishetti/Medium",
  img: "/Screenshot 2025-09-16 132603.png"
},{
  title: "Todo",
  Description: "A FullStack Todo App built with React, Express, Nodejs and MongoDb",
  link: "https://full-stack-todo-jet-seven.vercel.app/",
  github: "https://github.com/Neerajkomatishetti/paytm-clone",
  img: "Todo.png"
},{
  title: "Paytm",
  Description: "A FullStack Paytm Clone built with React, Express and MongoDb ",
  link: "https://paytm-clone-h5wv.onrender.com",
  github: "https://github.com/Neerajkomatishetti/Full-stack-Todo",
  img: "/Paytm.png"
},{
  title: "Neecli",
  Description: "A Command line Ai Chat interface",
  link: "https://pypi.org/project/neecli/",
  github: "https://github.com/Neerajkomatishetti/NeeCLI",
  img: "/Neecli.png"
}
]

export const ProjectSection = () => {
    return <>
           <div className='w-auto flex  flex-col justify-center items-center'>
              <h2 className={` ${bungeeFont.className}`}>Projects</h2>
              <br />
              <div id="Projects" className='flex w-[70vw] justify-center h-fit flex-wrap'>
                {Projects.map((Project) => {
    
                  return<div className='flex w-70 card-hover h-auto max-h-80 m-3 mb-8'  key={Project.title}>
                      <ProjectCard {...Project}/>
                    </div> 
                })}
              </div> 
           </div>
    </>
}