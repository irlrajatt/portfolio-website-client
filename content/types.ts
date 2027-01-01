export type CreatorType = 'Pending' | 'Individual' | 'Collaborative';

export type ProjectVideoKind = 'pending' | 'file' | 'embed';

export type SkillCategory =
  | 'Short-Form & Long-Form'
  | 'Creative Editing'
  | 'Audio & Text'
  | 'Brand Content';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  iconKey:
    | 'clapperboard'
    | 'youtube'
    | 'sparkles'
    | 'type'
    | 'volume'
    | 'captions'
    | 'book'
    | 'megaphone';
}

export interface TeamMember {
  id: 'tushar' | 'ankit';
  name: string;
  initials: string;
  role: string;
  education: string;
  educationStatus: string;
  experience: string;
  software: string;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  instagramHandle?: string;
  instagramUrl?: string;
  photoSrc?: string;
  photoAlt: string;
  resumePdfPath?: string;
  resumeLabel?: string;
  summary: string;
}

export interface ProjectRecord {
  id: number;
  slug: string;
  code: string;
  title: string;
  isTitlePending: boolean;
  category: string;
  isCategoryPending: boolean;
  shortDescription: string;
  isDescriptionPending: boolean;
  purpose: string;
  video: {
    kind: ProjectVideoKind;
    src: string;
    expectedLocalPath: string;
    previewTimestamp?: number;
    orientation?: 'vertical' | 'landscape';
    mimeType?: 'video/mp4' | 'video/webm';
    captionsSrc?: string;
  };
  thumbnailSrc?: string;
  thumbnailAlt: string;
  expectedThumbnailPath: string;
  software: string;
  editingTechniques: string;
  workflowSteps: string[];
  features: string[];
  creatorType: CreatorType;
  tusharContribution: string;
  ankitContribution: string;
  completionDate: string;
  publicDisplayPermission: string;
}

export interface SiteData {
  brandName: string;
  monogram: string;
  tagline: string;
  heroHeadline: string;
  heroAccentWord: string;
  availability: string;
  introShort: string;
  introFull: string;
  softwareConfirmed: string;
  softwareNote: string;
  collaborationNote: string;
  resumePdfPath: string;
  resumeOwner: string;
  contact: {
    email: string;
    emailHref: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  skills: SkillItem[];
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };
}
