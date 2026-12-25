import { generateSeoMetadata } from "@/utils/seo";
import { fetchProjects } from "@/libs/api/dataFetcher";
import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/laoding";
import TitleSection from "@/components/common/TitleSection";
import { Project } from "@/types/projectTypes";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return generateSeoMetadata({
    title: "مشاريع خيمة سراي مريم‌آبادي",
    description: "قائمة مشاريع خيمة سراي مريم‌آبادي",
    url: `https://kheymah.com/project-categories/${id}`,
    type: "website",
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [projects] = await Promise.all([fetchProjects()]);

  if (!projects?.result?.length) {
    return <div className="py-12 text-center">لم يتم العثور على أي مشروع</div>;
  }
  const projectList: Project[] = projects?.result?.filter(
    (item) => item?.id === parseInt(id),
  );
  console.log(projects);

  return (
    <div className="bg-white">
      <div className="mx-auto container px-4 sm:px-6 lg:px-8 pt-10">
        <TitleSection title={projectList[0]?.category?.name || "المشاريع"} />
        <section aria-labelledby="projects-heading" className="pt-6 pb-24">
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectsGallery projects={projectList} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
