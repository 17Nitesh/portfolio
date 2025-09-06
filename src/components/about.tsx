"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/animated-counter";

const timelineData = [
  {
    title: "B.Tech in Chemical Engineering",
    date: "2022 - Present",
    description: "Studying at IIT Jammu.",
  },
  {
    title: "Head of Network Security Coding Club",
    date: "2023 - 2024",
    description: "Led the club, organized hackathons & coding sessions, mentored juniors in cybersecurity and Networking.",
  },
  {
    title: "Reliance Industries Limited",
    date: "2025",
    description: "Worked on PE pneumatic conveying system. It improved my Mechanical Operation and Fluid Mechanics skills.",
  },
];

const TimelineItem = ({ item, index }: { item: typeof timelineData[0], index: number }) => {
    const [inView, setInView] = useState(false);
    const itemRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        const currentRef = itemRef.current;
        if (currentRef) observer.observe(currentRef);
        return () => {
            if (currentRef) observer.disconnect();
        }
    }, []);

    const isOdd = index % 2 !== 0;

    return (
      <div className="flex justify-center my-6 md:my-0">
        <div ref={itemRef} className={cn(
          "relative grid md:grid-cols-2 md:gap-x-8 items-center w-full max-w-4xl transition-all duration-700 ease-out",
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          )}>
          <div className={cn("md:text-right", isOdd && "md:order-2")}>
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-primary/20 shadow-lg shadow-primary/10">
                <h3 className="font-bold text-lg text-primary">{item.title}</h3>
                <span className="text-sm text-muted-foreground">{item.date}</span>
                <p className="mt-2 text-foreground/80">{item.description}</p>
            </div>
          </div>
          <div className="hidden md:block w-4 h-4 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ring-4 ring-primary/20"></div>
          <div className="hidden md:block"></div>
        </div>
      </div>
    );
};


export function About() {
    return (
        <section id="about" className="relative py-24 sm:py-32 bg-gradient-to-b from-gray-900 via-background to-background">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 bg-primary/5 rounded-full -top-32 -left-32 animate-pulse"></div>
                <div className="absolute w-96 h-96 bg-accent/5 rounded-full -bottom-32 -right-32 animate-pulse [animation-delay:2s]"></div>
            </div>
            <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 items-start">
                <div className="md:col-span-1 md:sticky top-24">
                    <div className="relative">
                        <Image
                            src="https://picsum.photos/id/237/400/400"
                            data-ai-hint="portrait man"
                            alt="Nitesh"
                            width={400}
                            height={400}
                            className="rounded-xl shadow-2xl shadow-primary/20 transition-all duration-500 hover:scale-105 hover:shadow-primary/40"
                        />
                    </div>
                    <div className="mt-8 space-y-6 text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">About Me</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            I'm Nitesh, a passionate developer who loves building interactive and meaningful projects. With experience in Chemical Engineering, Web Development, and AI/ML, I combine creativity with technical depth.
                        </p>
                        <div className="flex justify-center md:justify-start gap-8 pt-4">
                            <div className="text-center">
                                <AnimatedCounter target={8} className="text-3xl md:text-4xl font-bold text-accent" />
                                <p className="text-sm text-muted-foreground">Projects</p>                            </div>
                            <div className="text-center">
                                <AnimatedCounter target={2} className="text-3xl md:text-4xl font-bold text-accent" />
                                <p className="text-sm text-muted-foreground">Internships</p>
                            </div>
                            <div className="text-center">
                                <AnimatedCounter target={8.1} className="text-3xl md:text-4xl font-bold text-accent" />
                                <p className="text-sm text-muted-foreground">CGPA</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 relative mt-8 md:mt-0">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-primary/20 hidden md:block"></div>
                    <div className="space-y-8">
                      {timelineData.map((item, index) => (
                          <TimelineItem key={index} item={item} index={index} />
                      ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
