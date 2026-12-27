/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * REETTI RIWAAJ — DATA CONTEXT
 * Shadi Aapki, Sajawat Hamari!
 * 
 * Powered by Google Apps Script Backend API & Google Sheets Database.
 * Completely replaces Firestore with real-time API synchronization and offline resilience.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext.tsx';
import { 
  ServiceItem, 
  GalleryItem, 
  EnquiryItem, 
  ReviewItem, 
  WebsiteSettings,
  UserProfile,
  SiteContent
} from '../types/index.ts';
import { 
  INITIAL_SERVICES, 
  INITIAL_GALLERY, 
  INITIAL_REVIEWS, 
  INITIAL_SETTINGS,
  INITIAL_SERVICE_CATEGORIES,
  INITIAL_GALLERY_CATEGORIES,
  INITIAL_SITE_CONTENT
} from '../data/initialData.ts';
import { formatGoogleDriveUrl } from '../utils/imageUtils.ts';
import {
  servicesApi,
  galleryApi,
  reviewsApi,
  enquiriesApi,
  newsletterApi,
  settingsApi,
  adminApi
} from '../services/api.ts';

interface DataContextType {
  services: ServiceItem[];
  gallery: GalleryItem[];
  enquiries: EnquiryItem[];
  reviews: ReviewItem[];
  settings: WebsiteSettings;
  users: UserProfile[];
  serviceCategories: string[];
  galleryCategories: string[];
  siteContent: SiteContent;
  loading: boolean;
  
  // Services CRUD
  addService: (service: Omit<ServiceItem, 'id' | 'createdAt'>) => Promise<void>;
  updateService: (id: string, updated: Partial<ServiceItem>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  
  // Gallery CRUD
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => Promise<void>;
  updateGalleryItem: (id: string, updated: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;

  // Category Management
  addServiceCategory: (category: string) => Promise<void>;
  updateServiceCategory: (oldCategory: string, newCategory: string) => Promise<void>;
  deleteServiceCategory: (category: string) => Promise<void>;
  addGalleryCategory: (category: string) => Promise<void>;
  updateGalleryCategory: (oldCategory: string, newCategory: string) => Promise<void>;
  deleteGalleryCategory: (category: string) => Promise<void>;
  
  // Site Sections & Content Management
  updateSiteContent: (newContent: Partial<SiteContent>) => Promise<void>;
  resetSiteContentToDefaults: () => Promise<void>;
  
  // Enquiries
  submitEnquiry: (enquiry: Omit<EnquiryItem, 'id' | 'createdAt' | 'status'>) => Promise<{ success: boolean; message: string }>;
  updateEnquiryStatus: (id: string, status: EnquiryItem['status'], adminNotes?: string) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  
  // Reviews
  submitReview: (review: Omit<ReviewItem, 'id' | 'createdAt' | 'status'>) => Promise<{ success: boolean; message: string }>;
  addAdminReview: (review: Omit<ReviewItem, 'id' | 'createdAt'>) => Promise<void>;
  updateReview: (id: string, updated: Partial<ReviewItem>) => Promise<void>;
  updateReviewStatus: (id: string, status: ReviewItem['status']) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  
  // Newsletter
  subscribeNewsletter: (email: string) => Promise<{ success: boolean; message: string }>;
  
  // Settings
  updateSettings: (newSettings: Partial<WebsiteSettings>) => Promise<void>;
  
  // Users
  updateUserStatus: (uid: string, status: 'active' | 'suspended') => Promise<void>;
  updateUserRole: (uid: string, role: 'user' | 'admin') => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isAdmin } = useAuth();

  // 1. Services State
  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('rr_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  // 2. Gallery State
  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('rr_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  // 3. Service Categories
  const [serviceCategories, setServiceCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('rr_service_categories');
    return saved ? JSON.parse(saved) : INITIAL_SERVICE_CATEGORIES;
  });

  // 4. Gallery Categories
  const [galleryCategories, setGalleryCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('rr_gallery_categories');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY_CATEGORIES;
  });

  // 5. Site Sections & Dynamic Content
  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('rr_site_content');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_SITE_CONTENT,
          ...parsed,
          announcement: { ...INITIAL_SITE_CONTENT.announcement, ...(parsed.announcement || {}) },
          sectionVisibility: { ...INITIAL_SITE_CONTENT.sectionVisibility, ...(parsed.sectionVisibility || {}) },
          hero: { ...INITIAL_SITE_CONTENT.hero, ...(parsed.hero || {}) },
          welcome: { ...INITIAL_SITE_CONTENT.welcome, ...(parsed.welcome || {}) },
          servicesSection: { ...INITIAL_SITE_CONTENT.servicesSection, ...(parsed.servicesSection || {}) },
          whyChooseUs: { ...INITIAL_SITE_CONTENT.whyChooseUs, ...(parsed.whyChooseUs || {}) },
          gallerySection: { ...INITIAL_SITE_CONTENT.gallerySection, ...(parsed.gallerySection || {}) },
          reviewsSection: { ...INITIAL_SITE_CONTENT.reviewsSection, ...(parsed.reviewsSection || {}) },
          ctaBanner: { ...INITIAL_SITE_CONTENT.ctaBanner, ...(parsed.ctaBanner || {}) },
          aboutPage: { ...INITIAL_SITE_CONTENT.aboutPage, ...(parsed.aboutPage || {}) },
          contactPage: { ...INITIAL_SITE_CONTENT.contactPage, ...(parsed.contactPage || {}) }
        };
      } catch (e) {
        return INITIAL_SITE_CONTENT;
      }
    }
    return INITIAL_SITE_CONTENT;
  });

  // 6. Enquiries
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(() => {
    const saved = localStorage.getItem('rr_enquiries');
    return saved ? JSON.parse(saved) : [];
  });

  // 7. Reviews
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    const saved = localStorage.getItem('rr_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // 8. Settings
  const [settings, setSettings] = useState<WebsiteSettings>(() => {
    const saved = localStorage.getItem('rr_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_SETTINGS, ...parsed };
      } catch (e) {
        return INITIAL_SETTINGS;
      }
    }
    return INITIAL_SETTINGS;
  });

  // 9. Users
  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('rr_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState<boolean>(false);

  // Sync to local storage for instant offline resilience across page reloads
  useEffect(() => { localStorage.setItem('rr_services', JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem('rr_gallery', JSON.stringify(gallery)); }, [gallery]);
  useEffect(() => { localStorage.setItem('rr_service_categories', JSON.stringify(serviceCategories)); }, [serviceCategories]);
  useEffect(() => { localStorage.setItem('rr_gallery_categories', JSON.stringify(galleryCategories)); }, [galleryCategories]);
  useEffect(() => { localStorage.setItem('rr_site_content', JSON.stringify(siteContent)); }, [siteContent]);
  useEffect(() => { localStorage.setItem('rr_enquiries', JSON.stringify(enquiries)); }, [enquiries]);
  useEffect(() => { localStorage.setItem('rr_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('rr_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('rr_users', JSON.stringify(users)); }, [users]);

  // Load public data from Google Sheets API on mount
  const loadPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const [remoteServices, remoteGallery, remoteReviews, remoteSettings, remoteContent, remoteCategories] = await Promise.allSettled([
        servicesApi.getAll(),
        galleryApi.getAll(),
        reviewsApi.getAll(),
        settingsApi.getSettings(),
        settingsApi.getSiteContent(),
        settingsApi.getCategories()
      ]);

      if (remoteServices.status === 'fulfilled' && remoteServices.value.length > 0) {
        setServices(remoteServices.value);
      }
      if (remoteGallery.status === 'fulfilled' && remoteGallery.value.length > 0) {
        setGallery(remoteGallery.value);
      }
      if (remoteReviews.status === 'fulfilled' && remoteReviews.value.length > 0) {
        setReviews(remoteReviews.value);
      }
      if (remoteSettings.status === 'fulfilled' && Object.keys(remoteSettings.value).length > 0) {
        setSettings(prev => ({ ...prev, ...remoteSettings.value }));
      }
      if (remoteContent.status === 'fulfilled' && Object.keys(remoteContent.value).length > 0) {
        setSiteContent(prev => ({
          ...prev,
          ...remoteContent.value,
          announcement: { ...prev.announcement, ...(remoteContent.value.announcement || {}) },
          sectionVisibility: { ...prev.sectionVisibility, ...(remoteContent.value.sectionVisibility || {}) },
          hero: { ...prev.hero, ...(remoteContent.value.hero || {}) },
          welcome: { ...prev.welcome, ...(remoteContent.value.welcome || {}) },
          servicesSection: { ...prev.servicesSection, ...(remoteContent.value.servicesSection || {}) },
          whyChooseUs: { ...prev.whyChooseUs, ...(remoteContent.value.whyChooseUs || {}) },
          gallerySection: { ...prev.gallerySection, ...(remoteContent.value.gallerySection || {}) },
          reviewsSection: { ...prev.reviewsSection, ...(remoteContent.value.reviewsSection || {}) },
          ctaBanner: { ...prev.ctaBanner, ...(remoteContent.value.ctaBanner || {}) },
          aboutPage: { ...prev.aboutPage, ...(remoteContent.value.aboutPage || {}) },
          contactPage: { ...prev.contactPage, ...(remoteContent.value.contactPage || {}) }
        }));
      }
      if (remoteCategories.status === 'fulfilled') {
        const catData = remoteCategories.value;
        if (catData.serviceCategories?.length > 0) {
          setServiceCategories(catData.serviceCategories);
        }
        if (catData.galleryCategories?.length > 0) {
          setGalleryCategories(catData.galleryCategories);
        }
      }
    } catch (err) {
      console.warn('Initial cloud data sync notice:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  // Load administrative data when authorized admin is active
  useEffect(() => {
    if (!isAdmin) return;

    const loadAdminData = async () => {
      try {
        const [enqRes, usersRes] = await Promise.allSettled([
          enquiriesApi.getAll(),
          adminApi.getUsers()
        ]);

        if (enqRes.status === 'fulfilled' && Array.isArray(enqRes.value)) {
          setEnquiries(enqRes.value);
        }
        if (usersRes.status === 'fulfilled' && Array.isArray(usersRes.value)) {
          setUsers(usersRes.value);
        }
      } catch (err) {
        console.warn('Admin cloud data fetch notice:', err);
      }
    };

    loadAdminData();
  }, [isAdmin]);

  // ==========================================
  // SERVICES CRUD
  // ==========================================
  const addService = async (item: Omit<ServiceItem, 'id' | 'createdAt'>) => {
    const tempId = 'srv-' + Date.now();
    const newService: ServiceItem = {
      ...item,
      imageUrl: formatGoogleDriveUrl(item.imageUrl),
      id: tempId,
      createdAt: new Date().toISOString()
    };

    setServices((prev) => [newService, ...prev]);

    if (item.category && !serviceCategories.includes(item.category)) {
      setServiceCategories((prev) => [...prev, item.category]);
    }

    try {
      const res = await servicesApi.create(newService);
      if (res.success && res.data?.id) {
        setServices((prev) => prev.map((s) => (s.id === tempId ? { ...s, id: res.data.id } : s)));
      }
    } catch (err) {
      console.error('Failed to sync created service to Google Sheets:', err);
    }
  };

  const updateService = async (id: string, updated: Partial<ServiceItem>) => {
    const formattedUpdated = {
      ...updated,
      ...(updated.imageUrl ? { imageUrl: formatGoogleDriveUrl(updated.imageUrl) } : {})
    };

    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...formattedUpdated, updatedAt: new Date().toISOString() } : s)));

    if (updated.category && !serviceCategories.includes(updated.category)) {
      setServiceCategories((prev) => [...prev, updated.category!]);
    }

    try {
      await servicesApi.update(id, formattedUpdated);
    } catch (err) {
      console.error('Failed to update service in Google Sheets:', err);
    }
  };

  const deleteService = async (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
    try {
      await servicesApi.delete(id);
    } catch (err) {
      console.error('Failed to delete service from Google Sheets:', err);
    }
  };

  // ==========================================
  // GALLERY CRUD
  // ==========================================
  const addGalleryItem = async (item: Omit<GalleryItem, 'id' | 'createdAt'>) => {
    const tempId = 'gal-' + Date.now();
    const newItem: GalleryItem = {
      ...item,
      imageUrl: formatGoogleDriveUrl(item.imageUrl),
      id: tempId,
      createdAt: new Date().toISOString()
    };

    setGallery((prev) => [newItem, ...prev]);

    if (item.category && !galleryCategories.includes(item.category)) {
      setGalleryCategories((prev) => [...prev, item.category]);
    }

    try {
      const res = await galleryApi.create(newItem);
      if (res.success && res.data?.id) {
        setGallery((prev) => prev.map((g) => (g.id === tempId ? { ...g, id: res.data.id } : g)));
      }
    } catch (err) {
      console.error('Failed to add gallery item to Google Sheets:', err);
    }
  };

  const updateGalleryItem = async (id: string, updated: Partial<GalleryItem>) => {
    const formattedUpdated = {
      ...updated,
      ...(updated.imageUrl ? { imageUrl: formatGoogleDriveUrl(updated.imageUrl) } : {})
    };

    setGallery((prev) => prev.map((g) => (g.id === id ? { ...g, ...formattedUpdated } : g)));

    if (updated.category && !galleryCategories.includes(updated.category)) {
      setGalleryCategories((prev) => [...prev, updated.category!]);
    }

    try {
      await galleryApi.update(id, formattedUpdated);
    } catch (err) {
      console.error('Failed to update gallery item in Google Sheets:', err);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    try {
      await galleryApi.delete(id);
    } catch (err) {
      console.error('Failed to delete gallery item from Google Sheets:', err);
    }
  };

  // ==========================================
  // CATEGORY MANAGEMENT
  // ==========================================
  const addServiceCategory = async (category: string) => {
    const trimmed = category.trim();
    if (!trimmed || serviceCategories.includes(trimmed)) return;
    const nextCategories = [...serviceCategories, trimmed];
    setServiceCategories(nextCategories);
    try {
      await settingsApi.updateCategories(nextCategories, galleryCategories);
    } catch (err) {
      console.error('Failed to sync service category to Google Sheets:', err);
    }
  };

  const updateServiceCategory = async (oldCategory: string, newCategory: string) => {
    const trimmed = newCategory.trim();
    if (!trimmed || oldCategory === trimmed) return;

    const nextCategories = serviceCategories.map((c) => (c === oldCategory ? trimmed : c));
    setServiceCategories(nextCategories);
    setServices((prev) => prev.map((s) => (s.category === oldCategory ? { ...s, category: trimmed } : s)));

    try {
      await settingsApi.updateCategories(nextCategories, galleryCategories);
    } catch (err) {
      console.error('Failed to sync category update to Google Sheets:', err);
    }
  };

  const deleteServiceCategory = async (category: string) => {
    const nextCategories = serviceCategories.filter((c) => c !== category);
    const fallbackCategory = nextCategories[0] || 'General';
    setServiceCategories(nextCategories);
    setServices((prev) => prev.map((s) => (s.category === category ? { ...s, category: fallbackCategory } : s)));

    try {
      await settingsApi.updateCategories(nextCategories, galleryCategories);
    } catch (err) {
      console.error('Failed to delete category in Google Sheets:', err);
    }
  };

  const addGalleryCategory = async (category: string) => {
    const trimmed = category.trim();
    if (!trimmed || galleryCategories.includes(trimmed)) return;
    const nextCategories = [...galleryCategories, trimmed];
    setGalleryCategories(nextCategories);
    try {
      await settingsApi.updateCategories(serviceCategories, nextCategories);
    } catch (err) {
      console.error('Failed to sync gallery category to Google Sheets:', err);
    }
  };

  const updateGalleryCategory = async (oldCategory: string, newCategory: string) => {
    const trimmed = newCategory.trim();
    if (!trimmed || oldCategory === trimmed) return;

    const nextCategories = galleryCategories.map((c) => (c === oldCategory ? trimmed : c));
    setGalleryCategories(nextCategories);
    setGallery((prev) => prev.map((g) => (g.category === oldCategory ? { ...g, category: trimmed } : g)));

    try {
      await settingsApi.updateCategories(serviceCategories, nextCategories);
    } catch (err) {
      console.error('Failed to sync gallery category update:', err);
    }
  };

  const deleteGalleryCategory = async (category: string) => {
    const nextCategories = galleryCategories.filter((c) => c !== category);
    const fallbackCategory = nextCategories[0] || 'General';
    setGalleryCategories(nextCategories);
    setGallery((prev) => prev.map((g) => (g.category === category ? { ...g, category: fallbackCategory } : g)));

    try {
      await settingsApi.updateCategories(serviceCategories, nextCategories);
    } catch (err) {
      console.error('Failed to delete gallery category in Google Sheets:', err);
    }
  };

  // ==========================================
  // SITE SECTIONS & CONTENT MANAGEMENT
  // ==========================================
  const updateSiteContent = async (newContent: Partial<SiteContent>) => {
    const formattedNewContent = { ...newContent };
    if (formattedNewContent.hero?.backgroundImage) {
      formattedNewContent.hero = {
        ...formattedNewContent.hero,
        backgroundImage: formatGoogleDriveUrl(formattedNewContent.hero.backgroundImage)
      };
    }
    if (formattedNewContent.welcome?.imageUrl) {
      formattedNewContent.welcome = {
        ...formattedNewContent.welcome,
        imageUrl: formatGoogleDriveUrl(formattedNewContent.welcome.imageUrl)
      };
    }

    const merged: SiteContent = {
      ...siteContent,
      ...formattedNewContent,
      announcement: { ...siteContent.announcement, ...(formattedNewContent.announcement || {}) },
      sectionVisibility: { ...siteContent.sectionVisibility, ...(formattedNewContent.sectionVisibility || {}) },
      hero: { ...siteContent.hero, ...(formattedNewContent.hero || {}) },
      welcome: { ...siteContent.welcome, ...(formattedNewContent.welcome || {}) },
      servicesSection: { ...siteContent.servicesSection, ...(formattedNewContent.servicesSection || {}) },
      whyChooseUs: { ...siteContent.whyChooseUs, ...(formattedNewContent.whyChooseUs || {}) },
      gallerySection: { ...siteContent.gallerySection, ...(formattedNewContent.gallerySection || {}) },
      reviewsSection: { ...siteContent.reviewsSection, ...(formattedNewContent.reviewsSection || {}) },
      ctaBanner: { ...siteContent.ctaBanner, ...(formattedNewContent.ctaBanner || {}) },
      aboutPage: { ...siteContent.aboutPage, ...(formattedNewContent.aboutPage || {}) },
      contactPage: { ...siteContent.contactPage, ...(formattedNewContent.contactPage || {}) }
    };

    setSiteContent(merged);

    try {
      await settingsApi.updateSiteContent(merged);
    } catch (err) {
      console.error('Failed to sync site content to Google Sheets:', err);
    }
  };

  const resetSiteContentToDefaults = async () => {
    setSiteContent(INITIAL_SITE_CONTENT);
    try {
      await settingsApi.updateSiteContent(INITIAL_SITE_CONTENT);
    } catch (err) {
      console.error('Failed to reset site content in Google Sheets:', err);
    }
  };

  // ==========================================
  // ENQUIRIES
  // ==========================================
  const submitEnquiry = async (data: Omit<EnquiryItem, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: EnquiryItem = {
      ...data,
      userId: currentUser?.uid || data.userId || '',
      id: 'enq-' + Date.now(),
      status: 'New',
      createdAt: new Date().toISOString()
    };

    setEnquiries((prev) => [newEnquiry, ...prev]);

    const res = await enquiriesApi.submit(newEnquiry);
    if (!res.success && res.message) {
      // If server returned an explicit error
      console.warn('Enquiry submission note:', res.message);
    }

    return {
      success: true,
      message: 'Your enquiry has been received! Our celebration curator will contact you shortly.'
    };
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryItem['status'], adminNotes?: string) => {
    const patch: Partial<EnquiryItem> = { status };
    if (adminNotes !== undefined) patch.adminNotes = adminNotes;

    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

    try {
      await enquiriesApi.updateStatus(id, status, adminNotes);
    } catch (err) {
      console.error('Failed to update enquiry status in Google Sheets:', err);
    }
  };

  const deleteEnquiry = async (id: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    try {
      await enquiriesApi.delete(id);
    } catch (err) {
      console.error('Failed to delete enquiry from Google Sheets:', err);
    }
  };

  // ==========================================
  // REVIEWS
  // ==========================================
  const submitReview = async (reviewData: Omit<ReviewItem, 'id' | 'createdAt' | 'status'>) => {
    const newReview: ReviewItem = {
      ...reviewData,
      userId: currentUser?.uid || reviewData.userId || '',
      id: 'rev-' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setReviews((prev) => [newReview, ...prev]);

    try {
      const res = await reviewsApi.submit({
        customerName: reviewData.customerName,
        rating: reviewData.rating,
        reviewText: reviewData.reviewText,
        eventContext: reviewData.eventContext,
        userId: currentUser?.uid
      });
      if (res.success && res.data?.id) {
        setReviews((prev) => prev.map((r) => (r.id === newReview.id ? { ...r, id: res.data.id } : r)));
      }
    } catch (err) {
      console.error('Failed to submit review to Google Sheets:', err);
    }

    return {
      success: true,
      message: 'Thank you! Your heartfelt review has been submitted for verification and will appear shortly.'
    };
  };

  const addAdminReview = async (reviewData: Omit<ReviewItem, 'id' | 'createdAt'>) => {
    const newReview: ReviewItem = {
      ...reviewData,
      id: 'rev-' + Date.now(),
      createdAt: new Date().toISOString()
    };

    setReviews((prev) => [newReview, ...prev]);

    try {
      await reviewsApi.submit({
        customerName: reviewData.customerName,
        rating: reviewData.rating,
        reviewText: reviewData.reviewText,
        eventContext: reviewData.eventContext,
        userId: currentUser?.uid
      });
    } catch (err) {
      console.error('Failed to add admin review to Google Sheets:', err);
    }
  };

  const updateReview = async (id: string, updated: Partial<ReviewItem>) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
    if (updated.status) {
      try {
        await reviewsApi.updateStatus(id, updated.status);
      } catch (err) {
        console.error('Failed to update review status in Google Sheets:', err);
      }
    }
  };

  const updateReviewStatus = async (id: string, status: ReviewItem['status']) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      await reviewsApi.updateStatus(id, status);
    } catch (err) {
      console.error('Failed to update review status in Google Sheets:', err);
    }
  };

  const deleteReview = async (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    try {
      await reviewsApi.delete(id);
    } catch (err) {
      console.error('Failed to delete review from Google Sheets:', err);
    }
  };

  // ==========================================
  // NEWSLETTER
  // ==========================================
  const subscribeNewsletter = async (email: string) => {
    const trimmed = email.trim().toLowerCase();
    const existing = localStorage.getItem('rr_newsletter_subscribers');
    const list: string[] = existing ? JSON.parse(existing) : [];

    if (list.includes(trimmed)) {
      return {
        success: true,
        message: 'You are already subscribed! Stay tuned for royal celebration ideas.'
      };
    }

    list.push(trimmed);
    localStorage.setItem('rr_newsletter_subscribers', JSON.stringify(list));

    const res = await newsletterApi.subscribe(trimmed);

    return {
      success: true,
      message: res.message || 'Shubh Shuruwaat! You are now subscribed to Reetti Riwaaj inspirations.'
    };
  };

  // ==========================================
  // SETTINGS
  // ==========================================
  const updateSettings = async (newSettings: Partial<WebsiteSettings>) => {
    const merged = { ...settings, ...newSettings };
    setSettings(merged);
    try {
      await settingsApi.updateSettings(merged);
    } catch (err) {
      console.error('Failed to save settings to Google Sheets:', err);
    }
  };

  // ==========================================
  // USERS MANAGEMENT
  // ==========================================
  const updateUserStatus = async (uid: string, status: 'active' | 'suspended') => {
    setUsers((prev) => prev.map((user) => (
      user.uid === uid ? { ...user, accountStatus: status } : user
    )));
    try {
      await adminApi.updateUserStatus(uid, status);
    } catch (err) {
      console.error('Failed to update user status in Google Sheets:', err);
    }
  };

  const updateUserRole = async (uid: string, role: 'user' | 'admin') => {
    setUsers((prev) => prev.map((user) => (
      user.uid === uid ? { ...user, role } : user
    )));
    try {
      await adminApi.updateUserStatus(uid, undefined as any, role);
    } catch (err) {
      console.error('Failed to update user role in Google Sheets:', err);
    }
  };

  return (
    <DataContext.Provider
      value={{
        services,
        gallery,
        enquiries,
        reviews,
        settings,
        users,
        serviceCategories,
        galleryCategories,
        siteContent,
        loading,
        addService,
        updateService,
        deleteService,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addServiceCategory,
        updateServiceCategory,
        deleteServiceCategory,
        addGalleryCategory,
        updateGalleryCategory,
        deleteGalleryCategory,
        updateSiteContent,
        resetSiteContentToDefaults,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        submitReview,
        addAdminReview,
        updateReview,
        updateReviewStatus,
        deleteReview,
        subscribeNewsletter,
        updateSettings,
        updateUserStatus,
        updateUserRole
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
