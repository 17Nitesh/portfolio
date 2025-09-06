"use client";

import { BrainCircuit, Code, Cpu, Globe, Server, Wrench } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const skillsData = [
  {
    category: "Programming",
    icon: Code,
    skills: ["C/C++", "Python", "Java", "SQL", "Bash/Shell Scripting"],
  },
  {
    category: "Tools & OS",
    icon: Wrench,
    skills: ["Git", "Jupyter Notebook", "Google Colab", "Linux", "Windows", "Docker", "Excel", "PowerBI", "MySQL", "Postman"],
  },
  {
    category: "Libraries/Frameworks",
    icon: Cpu,
    skills: ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "PySpark", "PyTest"],
  },
  {
    category: "Deep Learning",
    icon: BrainCircuit,
    skills: ["CNN", "YOLO", "Object Detection", "Feature Engineering", "Image Segmentation"],
  },
  {
    category: "Web Development",
    icon: Globe,
    skills: ["React.js", "Next.js", "Node.js", "Express.js", "Bcrypt.js", "HTML", "CSS", "JavaScript", "MongoDB"],
  },
  {
    category: "Networking and Systems",
    icon: Server,
    skills: ["Networking Protocols (TCP/IP)", "Computer Networks", "Linux (Basic Administration)", "Operating Systems"],
  },
];

const SkillCard = ({ category, icon: Icon, skills, index }: { category: string, icon: React.ElementType, skills: string[], index: number }) => {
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
            if (currentRef) observer.disconnect();
        };
    }, []);
    
    return (
        <div 
            ref={ref} 
            className={cn(
                "bg-gray-900/50 border border-primary/20 rounded-2xl p-6 shadow-lg shadow-primary/10 transition-all duration-500 ease-out",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <div className="flex items-center gap-4 mb-4">
                <Icon className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-bold text-white">{category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill} className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
};


export function Skills() {
    return (
        <section id="skills" className="py-24 sm:py-32 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                    Technical <span className="text-primary">Skills</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {skillsData.map((skillGroup, index) => (
                        <SkillCard key={skillGroup.category} {...skillGroup} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
