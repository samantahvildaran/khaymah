import { Project } from "@/types/projectTypes";
import Image from "next/image";

function ProjectCard({
  project,
  isHome,
}: {
  project: Project;
  isHome?: boolean;
}) {
  return (
    <article
      className={`relative shadow-md shadow-gray-200 border border-gray-300 rounded-[25px] ${
        isHome ? "lg:h-[450px]" : "lg:h-[420px]"
      } h-[330px] w-full overflow-hidden text-white group cursor-pointer`}
    >
      <Image
        src={project.image}
        alt={project.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 33vw"
        unoptimized={true}
      />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[95%] bg-[#ba8819]/90 text-white text-center rounded-2xl p-4 transition-all duration-300 group-hover:-translate-y-2">
        <h3 className="font-semibold">{project.name}</h3>
        <p className="text-xs mt-2 line-clamp-2">{project.description}</p>
      </div>
    </article>
  );
}

export default ProjectCard;
