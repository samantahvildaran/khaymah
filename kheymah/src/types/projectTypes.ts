export interface ProjectCategory {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  name: string;
  category: ProjectCategory;
  start_date: string;
  end_date: string;
  description: string;
  image: string;
}

export interface ApiResponseProjects {
  result: Project[];
  status: "success" | "error";
}

export interface ApiResponseProjectsCategories {
  result: ProjectCategory[];
  status: "success" | "error";
}
