import InfiniteCarousel from "./InfiniteCarousel";
import ProjectCard from "./ProjectCard";

export default function ProjectCarousel({ projects, onOpen }) {
  return (
    <InfiniteCarousel prevLabel="Previous project" nextLabel="Next project">
      {projects.map((project) => (
        <div
          key={project.id}
          className="flex-[0_0_100%] shrink-0 px-4 py-3 md:flex-[0_0_50%]"
        >
          <ProjectCard project={project} onOpen={onOpen} />
        </div>
      ))}
    </InfiniteCarousel>
  );
}
