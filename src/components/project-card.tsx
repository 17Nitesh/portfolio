"use client"

import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Project = {
  title: string;
  description: string;
  image: string;
  imageHint: string;
  github: string | null;
  live: string | null;
}

export const ProjectCard = ({ project, index }: { project: Project, index: number }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if(currentRef) observer.disconnect();
    }
  }, []);

  return (
    <div 
      ref={ref}
      className={cn(
        "bg-gray-900/50 border border-primary/20 rounded-2xl overflow-hidden shadow-lg shadow-primary/10 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/30",
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative w-full h-48">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={project.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
        <p className="text-muted-foreground mb-4 text-sm h-20">{project.description}</p>
        <div className="flex gap-4 mt-4">
          {project.github && (
            <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link href={project.github} target="_blank">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Link>
            </Button>
          )}
          {project.live && (
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href={project.live} target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                Website
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
