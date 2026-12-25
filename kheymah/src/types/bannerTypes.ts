export type Banner = {
  id: number;
  image: string;
  published: number;
  link: string;
  ordering: number | null;
  group: string;
  description: string | null;
  title: string | null;
};

export interface ApiResponseBanners {
  success: boolean;
  message: string | null;
  result: {
    data: Banner[];
  };
}
