import { Project } from "./projectTypes";

export interface LandingAttribute {
  name: string;
  value: string;
  id: string;
}

export interface Landing {
  id: number;
  title: string;
  slug: string;
  project_id: number;
  user_id: number;
  image: string;
  video: string;
  phone_number: string;
  short_description: string;
  content: string;
  published: boolean;
  is_show_main: number;
  attributes: LandingAttribute[];
  projects: Project[];
}

export interface ApiResponseLanding {
  success: boolean;
  message: string | null;
  result: {
    data: Landing[];
  };
}
