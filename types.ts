
export interface Alumni {
  id: string;
  name: string;
  gradYear: number;
  course: string;
  college: string;
  company: string;
  position: string;
  location: string;
  bio: string;
  photo: string;
  email: string;
  socials: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'Reunion' | 'Webinar' | 'Homecoming' | 'Workshop';
  image: string;
  isPast: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: string;
  image: string;
  author: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}
