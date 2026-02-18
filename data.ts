
import { Alumni, Event, NewsItem, Milestone } from './types';

export const MOCK_ALUMNI: Alumni[] = [
  {
    id: '1',
    name: 'Juan Dela Cruz',
    gradYear: 2015,
    course: 'BS Information Technology',
    college: 'College of Computing Education',
    company: 'Tech Solutions Ph',
    position: 'Senior Software Engineer',
    location: 'Davao City',
    bio: 'Passionate about building scalable web applications and mentoring junior developers.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    email: 'juan.delacruz@example.com',
    socials: { linkedin: 'https://linkedin.com' }
  },
  {
    id: '2',
    name: 'Maria Clara',
    gradYear: 2018,
    course: 'BS Accountancy',
    college: 'College of Accounting Education',
    company: 'Global Bank Inc.',
    position: 'Financial Analyst',
    location: 'Manila',
    bio: 'Finance professional with a heart for community service and sustainable investing.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    email: 'maria.clara@example.com',
    socials: { twitter: 'https://twitter.com' }
  },
  {
    id: '3',
    name: 'Jose Rizalina',
    gradYear: 2012,
    course: 'BS Civil Engineering',
    college: 'College of Engineering Education',
    company: 'Build-It Davao',
    position: 'Project Manager',
    location: 'Davao City',
    bio: 'Specializing in sustainable urban infrastructure and green building design.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    email: 'jose.r@example.com',
    socials: { linkedin: 'https://linkedin.com' }
  },
  {
    id: '4',
    name: 'Elena Santos',
    gradYear: 2020,
    course: 'AB English',
    college: 'College of Arts and Sciences Education',
    company: 'Mindanao Times',
    position: 'Editorial Head',
    location: 'Davao City',
    bio: 'Storyteller and advocate for regional literature and investigative journalism.',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    email: 'elena.santos@example.com',
    socials: { twitter: 'https://twitter.com' }
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Grand Alumni Homecoming 2024',
    date: '2024-12-15',
    location: 'UM Main Campus, Matina',
    description: 'A night of nostalgia, awards, and networking as we celebrate our heritage.',
    type: 'Homecoming',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=400&fit=crop',
    isPast: false
  },
  {
    id: 'e2',
    title: 'Digital Marketing Webinar',
    date: '2024-11-20',
    location: 'Online (Zoom)',
    description: 'Learn the latest trends in digital marketing from successful UM alumni in the industry.',
    type: 'Webinar',
    image: 'https://images.unsplash.com/photo-1540575861501-7ad0582373f1?w=800&h=400&fit=crop',
    isPast: false
  },
  {
    id: 'e3',
    title: 'Engineering Batch 2010 Reunion',
    date: '2023-08-10',
    location: 'Royal Mandaya Hotel',
    description: 'Celebrating 13 years of professional excellence and brotherhood.',
    type: 'Reunion',
    image: 'https://images.unsplash.com/photo-1523580494863-6f30312248fd?w=800&h=400&fit=crop',
    isPast: true
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'UM Alumni Tops 2024 CPA Board Exam',
    summary: 'Congratulations to our very own for achieving the top spot in the recent licensure examination.',
    content: 'The University of Mindanao once again proves its academic excellence as one of its graduates topped the 2024 Certified Public Accountant Licensure Examination. This achievement highlights the quality of education and dedication of the College of Accounting Education...',
    date: '2024-10-05',
    category: 'Achievement',
    image: 'https://images.unsplash.com/photo-1523050335392-93851179ae22?w=800&h=400&fit=crop',
    author: 'Admin'
  },
  {
    id: 'n2',
    title: 'New Alumni Hub Launched',
    summary: 'The UM Alumni Association officially launches its digital portal to connect graduates worldwide.',
    content: 'In an effort to bring our community closer, the new digital hub features a comprehensive directory, event management, and news portal tailored for UM alumni. Graduates can now update their profiles and stay in touch with their alma mater from anywhere in the world.',
    date: '2024-09-15',
    category: 'University Update',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=400&fit=crop',
    author: 'Communications Office'
  }
];

export const MOCK_MILESTONES: Milestone[] = [
  {
    year: '1946',
    title: 'Founding of UM',
    description: 'The University of Mindanao was established as the Mindanao Colleges.'
  },
  {
    year: '1966',
    title: 'University Status',
    description: 'Mindanao Colleges achieved University Status, becoming the University of Mindanao.'
  },
  {
    year: '1980',
    title: 'First Alumni Grand Reunion',
    description: 'The first major gathering of graduates was organized to foster lifelong connections.'
  },
  {
    year: '2021',
    title: 'Diamond Jubilee',
    description: 'Celebrating 75 years of providing quality education to the region.'
  }
];
