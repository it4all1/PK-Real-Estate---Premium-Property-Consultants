
export interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  category: 'Faisal Town' | 'DHA' | 'Faisal Hills';
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
}
