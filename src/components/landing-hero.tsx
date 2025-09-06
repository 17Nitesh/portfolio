"use client";

import { ArrowDown, Github, Linkedin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TypingAnimation } from "./typing-animation";
import Link from "next/link";

export function LandingHero() {

  const handleScrollClick = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full flex justify-center items-center text-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-background to-gray-900/50"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-primary/10 rounded-full shadow-[0_0_80px_20px] shadow-primary/50 animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite] z-0"></div>
      
      <div className="relative z-10 max-w-4xl p-4">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter">
          Hi, I&apos;m <span className="text-primary">Nitesh</span>
        </h1>
        <h2 className="mt-4 text-lg md:text-2xl text-muted-foreground">
          <TypingAnimation />
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild variant="outline" className="group w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-primary/50">
            <Link href="https://github.com/17Nitesh" target="_blank">
              <Github className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" /> GitHub
            </Link>
          </Button>
          <Button asChild variant="outline" className="group w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-primary/50">
            <Link href="https://www.linkedin.com/in/nitesh-bhardwaj-87294a252/" target="_blank">
              <Linkedin className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" /> LinkedIn
            </Link>
          </Button>
          <Button asChild variant="outline" className="group w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-primary/50">
            <Link href="/IIT_Jammu__Copy_.pdf" target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-12"/> Resume
            </Link>
          </Button>
        </div>
      </div>

      <button onClick={handleScrollClick} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary animate-bounce opacity-80 hover:opacity-100 transition-opacity" aria-label="Scroll to next section">
        <ArrowDown className="h-8 w-8" />
      </button>
    </section>
  );
}
