export interface SliderItem {
  id: number;
  title: string;
  image: string;
  description?: string;
  link?: string;
}

export interface SliderApiResponse {
  result: SliderItem[];
}