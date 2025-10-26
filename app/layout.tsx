import type { Metadata } from "next";
import "./globals.css";
// import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/theme-provider"
// import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";




export const metadata: Metadata = {
  title: "Neeraj Komatishetti",
  description: "This is Portfolio website for the developer Neeraj Komatishetti"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          {/* <Navbar/> */}
          {/* <BackgroundBeamsWithCollision> */}
          {children}
          {/* </BackgroundBeamsWithCollision> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
