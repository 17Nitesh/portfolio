import { ProjectCard } from "./project-card";

const projectsData = [
  {
    title: "Online Code Compiler",
    description: "Developed a secure online compiler supporting C++, Python, and Java with real-time execution using Docker sandboxing.",
    image: "https://picsum.photos/id/1/500/300",
    imageHint: "code terminal",
    github: "https://github.com/",
    live: null,
  },
  {
    title: "WebSocket Multiplayer Game Backend",
    description: "Built a real-time multiplayer server supporting up to 4 players per room, optimizing latency and socket communication.",
    image: "https://picsum.photos/id/2/500/301",
    imageHint: "network nodes",
    github: "https://github.com/",
    live: null,
  },
  {
    title: "Machine Learning Algorithms Library",
    description: "Implemented core ML algorithms (Linear Regression, Logistic Regression, KNN, KMeans) from scratch for benchmarking.",
    image: "https://picsum.photos/id/3/500/302",
    imageHint: "data graph",
    github: "https://github.com/",
    live: null,
  },
  {
    title: "Online Pictionary Game",
    description: "Real-time multiplayer drawing & guessing game using React, Node.js, and Socket.IO. Deployed on Vercel.",
    image: "https://picsum.photos/id/4/500/303",
    imageHint: "drawing canvas",
    github: null,
    live: "https://vercel.com",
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
