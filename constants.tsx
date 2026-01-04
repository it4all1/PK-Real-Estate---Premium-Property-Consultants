
import React from 'react';
import { Project, Testimonial, GalleryImage } from './types';

export const BUSINESS_DETAILS = {
  name: "PK Real Estate",
  rating: 4.7,
  reviewsCount: 58,
  phone: "0312-4334000",
  whatsapp: "+923124334000",
  address: "Office No 2, AJ Tower, 2 Riverview Commercial, Phase 7 Bahria Town, Islamabad",
  hours: "Opens at 2 PM",
  locationIn: "Umar Plaza",
  email: "info@pkrealestate.com.pk"
};

export const PROJECTS: Project[] = [
  {
    id: 'ft-p1',
    title: 'Faisal Town Phase 1',
    location: 'Near Tarnol Interchange, M-1',
    description: 'A premium lifestyle destination featuring modern amenities and high-value residential plots.',
    image: 'https://picsum.photos/seed/ft1/800/600',
    category: 'Faisal Town'
  },
  {
    id: 'ft-p2',
    title: 'Faisal Town Phase 2',
    location: 'Thalian Interchange, Motorway',
    description: 'The next big thing in Islamabad real estate with unprecedented development speed.',
    image: 'https://picsum.photos/seed/ft2/800/600',
    category: 'Faisal Town'
  },
  {
    id: 'fh-1',
    title: 'Faisal Hills',
    location: 'Taxila, GT Road',
    description: 'Surrounded by nature with majestic mountain views and world-class living standards.',
    image: 'https://picsum.photos/seed/fh/800/600',
    category: 'Faisal Hills'
  },
  {
    id: 'dha-1-9',
    title: 'DHA Phase 1–9',
    location: 'Islamabad & Rawalpindi',
    description: 'The epitome of secure and luxurious living. We deal in all phases of DHA Islamabad.',
    image: 'https://picsum.photos/seed/dha/800/600',
    category: 'DHA'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    rating: 5,
    comment: 'Most transparent deals I have ever done. PK Real Estate is highly professional.',
    date: '2 months ago'
  },
  {
    id: '2',
    name: 'Sara Malik',
    rating: 4,
    comment: 'Best consultant for Faisal Town. They helped me get a plot at a great price.',
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Imran Qureshi',
    rating: 5,
    comment: 'Honest advice and timely response. Their knowledge of DHA market is impressive.',
    date: '3 weeks ago'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  url: `https://picsum.photos/seed/pkre${i}/800/600`,
  alt: `PK Real Estate Property ${i + 1}`
}));
