import { ProjectCard } from "./project-card";

const projectsData = [
  {
    title: "Online Code Compiler",
    description: "Developed a secure online compiler supporting C++, Python, and Java with real-time execution using Docker sandboxing.",
    github: "https://github.com/17Nitesh/code-compiler",
    live: null,
  },
  {
    title: "WebSocket Multiplayer Game Backend",
    description: "Built a real-time multiplayer server supporting up to 4 players per room, optimizing latency and socket communication.",
    github: "https://github.com/17Nitesh/ws-server-game",
    live: null,
  },
  {
    title: "Machine Learning Algorithms Library",
    description: "Implemented core ML algorithms (Linear Regression, Logistic Regression, KNN, KMeans) from scratch for benchmarking.",
    github: "https://github.com/17Nitesh/ml-lib",
    live: null,
  },
  {
    title: "Online Pictionary Game",
    description: "Real-time multiplayer drawing & guessing game using React, Node.js, and Socket.IO. Deployed on Vercel.",
    github: null,
    live: "https://sketch-scribe.vercel.app/",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          My <span className="text-primary">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
