import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

type ProjectProps = {
  title: string;
  Description: string;
  link: string;
  github: string;
  img: string;
};

export const ProjectCard = (Project: ProjectProps) => {
  return (
    // <Card className="w-full relative shadow shadow-secondary flex flex-col justify-between max-w-sm">
    //   <div className="w-full h-[50%] overflow-clip">
    //     <Image src={Project.img} width={500} height={300} alt="Image" />
    //   </div>
    //   <CardHeader className="h-auto">
    //     <CardTitle>{Project.title}</CardTitle>
    //   </CardHeader>
    //   <CardContent className="h-[30%] overflow-clip">
    //     <p>{Project.Description}</p>
    //   </CardContent>
    //   <CardFooter className="flex absolute -bottom-8 h-auto gap-2">
    //     <a href={Project.link}>Live</a>
    //     <a href={Project.github}>Github</a>
    //   </CardFooter>
    // </Card>

    <div className="max-w-sm bg-white h-fit border border-gray-200 rounded-lg shadow-sm dark:bg-card dark:border-gray-700">
      <a href="#">
        <img
          className="rounded-t-lg"
          src={Project.img}
          alt="Project Image"
        />
      </a>
      <div className="p-5">
        <a href="#">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {Project.title}
          </h5>
        </a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          {Project.Description}
        </p>
        <a
          href={Project.link}
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Live
          <svg
            className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};
