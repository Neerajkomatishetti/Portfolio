
import React from "react";


export const Navbar = () =>{
    return (
    <nav className="sticky  bg-blend-color text-secondary md:top-0 w-full h-20 z-50">
        <div className=" flex h-full w-full justify-center  md:justify-between">
            <div className="hidden md:flex items-center pl-5 text-white">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
            </div>

            <div className="flex h-full w-auto items-center text-white justify-between pr-2 nav-bar-menu">
                <a href="#contact-me">Get in Touch</a>
                <a href="#Projects">Projects</a>
                <a href="/Resume/NEERAJ-KOMATISHETTI-FlowCV-Resume-20250916.pdf">Resume</a>
            </div>
        </div>
    </nav>

    )
}


export default Navbar;
