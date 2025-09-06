"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-muted-foreground py-6">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <p className="text-sm mb-4 sm:mb-0">
          © {new Date().getFullYear()} Nitesh Bhardwaj. All Rights Reserved.
        </p>
        <div className="flex gap-6">
          <Link href="https://github.com/17Nitesh" target="_blank" className="hover:text-primary transition-colors">
            <Github className="h-6 w-6" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link href="https://www.linkedin.com/in/nitesh-bhardwaj-87294a252/" target="_blank" className="hover:text-primary transition-colors">
            <Linkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
