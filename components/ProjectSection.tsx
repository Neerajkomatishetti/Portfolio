
// import { ProjectCard } from "./ProjectCard"
import { ThreeDCard } from "./3dCard";

const Projects = [
  {
    title: "DonateOS",
    Description:
      "A FullStack Donation Registraton Platfomr built with NEXTjs, Hono, Cloudflare and PostgresSQL ",
    link: "https://donate-seas.vercel.app/",
    github: "https://github.com/Neerajkomatishetti/Donate-Seas",
    img: "/Screenshot 2025-10-22 104250.png",
  },
  {
    title: "Medium",
    Description:
      "A FullStack Medium App built with React, Tailwind, Hono and PostgresSQL",
    link: "https://medium-9c8n.vercel.app/",
    github: "https://github.com/Neerajkomatishetti/Medium",
    img: "/Screenshot 2025-09-16 132603.png",
  },
  {
    title: "Todo",
    Description:
      "A FullStack Todo App built with React, Express, Nodejs and MongoDb",
    link: "https://full-stack-todo-jet-seven.vercel.app/",
    github: "https://github.com/Neerajkomatishetti/paytm-clone",
    img: "/Todo.png",
  },
  {
    title: "Paytm",
    Description:
      "A FullStack Paytm Clone built with React, Express and MongoDb ",
    link: "https://paytm-clone-h5wv.onrender.com",
    github: "https://github.com/Neerajkomatishetti/Full-stack-Todo",
    img: "/Paytm.png",
  },
  {
    title: "Neecli",
    Description: "A Command line Ai Chat interface",
    link: "https://pypi.org/project/neecli/",
    github: "https://github.com/Neerajkomatishetti/NeeCLI",
    img: "/Neecli.png",
  },
  {
    title: "Financial adviser Agent ",
    Description:
      "A n8n agent that sends financial suggestions with Interesting stories on email ",
    link: "",
    github: "",
    img: "/n8n.png",
  },
];

export const ProjectSection = () => {
  return (
    <section>
      <div className="w-full max-w-6xl mx-auto flex flex-col justify-center items-center">
        <h2 className="font-mono text-lg font-bold">Projects</h2>
        <div
          id="Projects"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-[80vw] md:w-[65vw]"
        >
          {Projects.map((Project) => (
            <ThreeDCard {...Project} key={Project.title} />
          ))}
        </div>
      </div>
    </section>
  );
};
