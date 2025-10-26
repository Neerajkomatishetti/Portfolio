"use client";

import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";

type ProjectProps = {
  title: string;
  Description: string;
  link: string;
  github: string;
  img: string;
};

export function ThreeDCard(Project: ProjectProps) {
  return (
    <CardContainer className="mx-4">
      <CardBody className="bg-gray-50 relative dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-fit md:max-w-[20vw] sm:w-[30rem] h-fit rounded-xl p-2 border  ">
        <CardItem translateZ="100" className="w-full transition-all ease-in-out duration-500 hover:scale-125 origin-bottom">
          <Image
            width={1000}
            height={1000}
            src={Project.img}
            className="h-[200px] w-full z-50 object-cover hover:object-contain rounded-t-lg transition-all ease-in-out rounded-b-sm group-hover/card:shadow-xl"
            alt="thumbnail"
          />
        </CardItem>
        <CardItem
          translateZ="50"
          className="text-xl font-bold block h-10 text-neutral-600 dark:text-white"
        >
          {Project.title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 h-10 max-h-10 overflow-y-scroll pr-2 scroll-hidden text-sm max-w-sm mt-2 dark:text-neutral-300"
        >
          {Project.Description}
        </CardItem>
        <CardItem
          translateZ={20}
          as="a"
          href={Project.link}
          target="__blank"
          className="px-2 flex items-center hover:cursor-pointer pt-5 rounded-xl text-xs font-normal dark:text-white"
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
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
