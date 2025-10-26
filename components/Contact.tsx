"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Label } from "./ui/label";

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

export const Contact = () => {
  const [formData, setFormData] = useState({
    subject: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 💡 FIX 1: Make event optional (e?) and check for its existence before calling preventDefault
  const sendEmail = (e?: React.FormEvent) => {
    // If the event exists (i.e., triggered by form submit), prevent default.
    // If it's undefined (i.e., triggered by keydown), do nothing.
    e?.preventDefault(); 

    emailjs
      .send(
        serviceId!,
        templateId!,
        formData,
        publicKey! 
      )
      .then(
        () => {
          alert("email sent successfully");
          // Reset form data upon successful send
          setFormData({ subject: "", email: "", message: "" });
        },
        (error) => {
            // It's good practice to handle the error case as well
            console.error("Email failed to send:", error);
            alert("Email failed to send. Please try again.");
        }
      );
  };

  const handlekeydown = (
    e: React.KeyboardEvent<HTMLTextAreaElement> // 💡 Type the event for textarea
  ) => {
    // 💡 FIX 2: Key value is "Enter" (capital E).
    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault(); // Prevent a newline character from being added
      sendEmail(); // Call without arguments, using the new safe sendEmail
    }
  };

  return (
    <>
      <section id="contact-me">
        <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center text-white">
            Contact Me: It works!, not a show piece
          </h2>
          <p className="mb-8 lg:mb-16 font-light text-center text-gray-400 sm:text-xl">
            Want to Contact me, write an email here
          </p>
          <form onSubmit={sendEmail} className="space-y-8">
            {/* ... other form fields (email, subject) are here ... */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Your email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="shadow-sm border text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 bg-[#4745454a] border-gray-600 placeholder-gray-400 text-white shadow-sm-light"
                placeholder="name@gmail.com"
                required
              />
            </div>
            <div>
              <label
                htmlFor="subject"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Subject
              </label>
              <input
                type="text"
                name="subject"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                className="block p-3 w-full text-sm rounded-lg border shadow-sm focus:ring-primary-500 focus:border-primary-500 bg-[#4745454a] border-gray-600 placeholder-gray-400 text-white focus:ring-primary-500 focus:border-primary-500 shadow-sm-light"
                placeholder="Let me Know"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block mb-2 text-sm text-white font-medium"
              >
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                // Attaching the keydown handler to the textarea
                onKeyDown={handlekeydown} 
                value={formData.message}
                onChange={handleChange}
                className="block p-2.5 w-full text-sm rounded-lg shadow-sm border bg-[#4745454a] border-gray-600 placeholder-gray-400 text-white focus:ring-white focus:border-primary-500"
                placeholder="Leave a comment..."
              ></textarea>
            </div>
            <Label htmlFor="submit-button"><kbd>Enter</kbd> + <kbd>shift</kbd> key to Send or Press this button!</Label>
            <button
              type="submit"
              name="submit-button"
              className="py-3 px-5 text-sm font-medium text-center bg-[#4745454a] hover:cursor-pointer text-white rounded-lg bg-primary-700 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
            >
              Send message
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact; // Added export default for consistency