import type { Metadata } from "next";
import { generateSeoMetadata } from "@/utils/seo";
import { fetchProjects } from "@/libs/api/dataFetcher";
import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/laoding";
import TitleSection from "@/components/common/TitleSection";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: "Maryam Abadi Tent House Projects",
    description: "List of Maryam Abadi Tent House projects",
    url: "https://kheymah.com/projects",
  });
}

export default async function ProjectsPage() {
  const [projects] = await Promise.all([fetchProjects()]);

  if (!projects?.result?.length) {
    return <div className="py-12 text-center">No projects found</div>;
  }

  return (
    <div className="bg-white">
      <div className="mx-auto container px-4 sm:px-6 lg:px-8 pt-10">
        <TitleSection title="Domestic Projects" />
        <section aria-labelledby="projects-heading" className="pt-6 pb-24">
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectsGallery projects={projects.result} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
