import { addDays, format, subHours } from 'date-fns';

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  content: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Event {
  id: string;
  title: string;
  date: Date;
  location: string;
  description: string;
  image: string;
  attendees: number;
}

export interface Testimony {
  id: string;
  authorName: string;
  content: string;
  approved: boolean;
  timestamp: string;
}

export interface BibleVerse {
  verse: string;
  reference: string;
}

export const MOCK_DATA = {
  verse: {
    verse: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.",
    reference: "Jeremiah 29:11"
  },
  events: [
    {
      id: '1',
      title: 'Sunday Worship Service',
      date: addDays(new Date(), 2),
      location: 'Main Sanctuary',
      description: 'Join us for a time of worship and the Word.',
      image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1000',
      attendees: 142
    },
    {
      id: '2',
      title: 'Community Outreach',
      date: addDays(new Date(), 5),
      location: 'City Park',
      description: 'Serving our neighbors with food and fellowship.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=1000',
      attendees: 45
    },
    {
      id: '3',
      title: 'Choir Practice',
      date: addDays(new Date(), 1),
      location: 'Choir Room',
      description: 'Preparation for Sunday service.',
      image: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&q=80&w=1000',
      attendees: 20
    }
  ],
  posts: [
    {
      id: '1',
      authorId: '2',
      authorName: 'Sarah Melody',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      title: 'Highlights from Sunday Service',
      content: 'What a blessed time we had yesterday! The spirit was truly moving. Here is a clip from the closing song.',
      image: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=1000',
      likes: 24,
      comments: 5,
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      authorId: '1',
      authorName: 'Pastor John',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      title: 'Weekly Devotional: Faith in Action',
      content: 'Faith is not just about believing; it is about stepping out. Read James 2:14-26 this week and ask yourself: How is my faith showing up in my actions?',
      likes: 45,
      comments: 12,
      timestamp: '5 hours ago'
    }
  ],
  testimonials: [
    {
      id: '1',
      authorName: 'Mary Johnson',
      content: 'I was going through a tough time, but the prayer group really lifted me up. God is good!',
      approved: true,
      timestamp: '1 day ago'
    },
    {
      id: '2',
      authorName: 'David Chen',
      content: 'Found a home here. The community is so welcoming.',
      approved: true,
      timestamp: '3 hours ago'
    }
  ],
  media: [
    { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=600' },
    { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=600' },
    { id: '3', type: 'image', url: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&q=80&w=600' },
    { id: '4', type: 'image', url: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=600' },
    { id: '5', type: 'image', url: 'https://images.unsplash.com/photo-1445445290350-12a3b8afc96c?auto=format&fit=crop&q=80&w=600' },
    { id: '6', type: 'image', url: 'https://images.unsplash.com/photo-1507692049790-de58293a469d?auto=format&fit=crop&q=80&w=600' },
  ]
};
