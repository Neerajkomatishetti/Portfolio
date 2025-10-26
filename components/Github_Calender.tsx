"use client"
import GitHubCalendar from "react-github-calendar";

export const Github_Calender = () => {


  return (
    <section className="flex flex-col [&>*]:my-2 w-full h-auto items-center m-4 p-2">
      <a href="https://github.com/Neerajkomatishetti" className="text-blue-50 font-semibold font-mono underline " >Checkout my github</a>
      <div
        id="cont-graph"
        className="flex justify-center w-[90%] sm:w-[60%]  relative items-center p-3 border-2 rounded-md shadow shadow-secondary"
      >
        <GitHubCalendar username="Neerajkomatishetti" />
      </div>
    </section>
  );
};

export default Github_Calender;