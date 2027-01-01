import type { SiteData } from './types';

export const siteData: SiteData = {
  brandName: 'NEFFEX EDITZ',
  monogram: 'NE',
  tagline: 'Two Creators. One Creative Vision.',
  heroHeadline: 'We Turn Ideas Into Visual Experiences.',
  heroAccentWord: 'Visual',
  availability: 'Open to freelance projects and creative collaborations',
  introShort:
    'NEFFEX EDITZ is a two-member creative video editing team formed by Tushar and Ankit, bringing two years of editing experience each with CapCut.',
  introFull:
    'NEFFEX EDITZ is a creative video editing team formed by Tushar and Ankit. Both members bring two years of video editing experience and work together to create engaging short-form and long-form video content using CapCut. Their skills include Reels and Shorts editing, YouTube editing, transitions and effects, text animation, sound effects, subtitles, storytelling, and commercial advertisements. The team is open to freelance projects and creative collaborations.',
  softwareConfirmed: 'CapCut',
  softwareNote:
    'Both Tushar and Ankit use CapCut for video editing and creative content production. No unconfirmed software or invented proficiency percentages are listed.',
  collaborationNote:
    'Both members work together on editing and creative tasks and are open to freelance projects and creative collaborations.',
  resumePdfPath: '/assets/resume/Tushar_Professional_Resume.pdf',
  resumeOwner: 'Tushar',
  contact: {
    email: 'neffexofficial001@gmail.com',
    emailHref: 'mailto:neffexofficial001@gmail.com',
    instagramHandle: '@tusharr04_',
    instagramUrl: 'https://www.instagram.com/tusharr04_/',
  },
  skills: [
    {
      id: 'reels-shorts',
      name: 'Reels and Shorts Editing',
      category: 'Short-Form & Long-Form',
      description: 'Editing vertical short-form videos for Reels and Shorts.',
      iconKey: 'clapperboard',
    },
    {
      id: 'youtube-editing',
      name: 'YouTube Video Editing',
      category: 'Short-Form & Long-Form',
      description: 'Editing YouTube videos focused on clear pacing and structure.',
      iconKey: 'youtube',
    },
    {
      id: 'transitions-effects',
      name: 'Transitions and Effects',
      category: 'Creative Editing',
      description: 'Applying transitions and visual effects suited to each edit.',
      iconKey: 'sparkles',
    },
    {
      id: 'text-animation',
      name: 'Text Animation',
      category: 'Audio & Text',
      description: 'Animating on-screen text and titles to support the edit.',
      iconKey: 'type',
    },
    {
      id: 'sound-effects',
      name: 'Sound Effects',
      category: 'Audio & Text',
      description: 'Adding sound effects to complement cuts, motion, and pacing.',
      iconKey: 'volume',
    },
    {
      id: 'subtitles-captions',
      name: 'Subtitles and Captions',
      category: 'Audio & Text',
      description: 'Creating clear subtitles and captions for viewer readability.',
      iconKey: 'captions',
    },
    {
      id: 'storytelling',
      name: 'Storytelling',
      category: 'Creative Editing',
      description: 'Structuring clips to communicate a clear flow and story.',
      iconKey: 'book',
    },
    {
      id: 'commercial-ads',
      name: 'Commercial Ads',
      category: 'Brand Content',
      description: 'Editing promotional and commercial advertisement videos.',
      iconKey: 'megaphone',
    },
  ],
  seo: {
    title: 'NEFFEX EDITZ | Video Editing & Creative Portfolio',
    description:
      'Explore NEFFEX EDITZ, a two-member creative video editing team featuring Tushar and Ankit. Watch their real video editing projects, review confirmed skills, and connect for freelance collaborations.',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
};
