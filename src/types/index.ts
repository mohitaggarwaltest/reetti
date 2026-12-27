/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  createdAt: string;
  accountStatus: 'active' | 'suspended';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  startingPrice?: string;
  inclusions?: string[];
  isPublished: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  category: string;
  imageUrl: string;
  featured?: boolean;
  createdAt: string;
}

export interface EnquiryItem {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  service: string;
  eventDate: string;
  location: string;
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Confirmed' | 'Completed' | 'Cancelled';
  adminNotes?: string;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  userId?: string;
  customerName: string;
  rating: number; // 1 to 5
  reviewText: string;
  status: 'pending' | 'approved' | 'rejected';
  eventContext?: string;
  createdAt: string;
}

export interface WebsiteSettings {
  brandName: string;
  hindiName: string;
  primaryTagline: string;
  secondaryTagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  supportEmail?: string;
  consultationHours?: string;
  businessAddress: string;
  cityState?: string;
  mapEmbedUrl: string;
  mapDirectionsUrl?: string;
  instagramUrl: string;
  facebookUrl: string;
  pinterestUrl: string;
  youtubeUrl: string;
  whatsappUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  googleSheetsWebhookUrl?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TimelineStep {
  id: string;
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface TeamMemberItem {
  id: string;
  role: string;
  title: string;
  hindiRole: string;
  name: string;
  initials: string;
  quote: string;
  bio: string;
  skills: string[];
  badgeColor?: string;
  icon?: string;
}

export interface AnnouncementBar {
  enabled: boolean;
  text: string;
  linkText?: string;
  linkUrl?: string;
}

export interface SectionVisibility {
  announcement: boolean;
  hero: boolean;
  welcome: boolean;
  services: boolean;
  whyChooseUs: boolean;
  gallery: boolean;
  reviews: boolean;
  ctaBanner: boolean;
}

export interface SiteContent {
  announcement: AnnouncementBar;
  sectionVisibility: SectionVisibility;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    backgroundImage: string;
  };
  welcome: {
    badge: string;
    title: string;
    hindiSubtitle: string;
    paragraph1: string;
    paragraph2: string;
    visionTitle: string;
    visionText: string;
    closingNote: string;
    imageUrl: string;
    badgeTitle: string;
    badgeSubtitle: string;
    ctaText: string;
  };
  servicesSection: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  whyChooseUs: {
    badge: string;
    title: string;
    subtitle: string;
    features: FeatureItem[];
  };
  gallerySection: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  reviewsSection: {
    badge: string;
    title: string;
    subtitle: string;
  };
  ctaBanner: {
    badge: string;
    title: string;
    subtitle: string;
    primaryButtonText: string;
    secondaryButtonText: string;
  };
  aboutPage: {
    badge: string;
    title: string;
    subtitle: string;
    introLead: string;
    introEnglish: string;
    introHindi: string;
    timeline: TimelineStep[];
    team: TeamMemberItem[];
  };
  contactPage: {
    badge: string;
    title: string;
    subtitle: string;
    studioTitle: string;
    studioTagline: string;
    consultationHours: string;
  };
}
