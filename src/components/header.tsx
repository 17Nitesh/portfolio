"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        <Link href="/" className="text-2xl font-bold text-white hover:text-primary transition-colors">
          N<span className="text-primary">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
            <Button onClick={handleContactClick} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <MessageCircle className="mr-2 h-4 w-4" />
                Contact Me
            </Button>
        </nav>
        <div className="md:hidden">
            <Button onClick={handleContactClick} size="icon" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <MessageCircle className="h-5 w-5" />
                <span className="sr-only">Contact Me</span>
            </Button>
        </div>
      </div>
    </header>
  );
}
