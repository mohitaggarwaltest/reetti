/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * REETTI RIWAAJ — GOOGLE APPS SCRIPT API CLIENT LAYER
 * Shadi Aapki, Sajawat Hamari!
 * 
 * Provides unified, typed communication with the Google Apps Script Web App backend.
 * 
 * NOTE ON SECURITY & SESSION STORAGE:
 * Google Apps Script Web Apps run across Google's infrastructure and return 302 redirects
 * to script.googleusercontent.com. Because Apps Script cannot set HttpOnly cookies on third-party
 * domains, session tokens are securely stored in sessionStorage (cleared upon tab closure).
 * Requests use 'text/plain' to prevent CORS preflight OPTIONS failures on Apps Script endpoints.
 */

import {
  UserProfile,
  ServiceItem,
  GalleryItem,
  ReviewItem,
  EnquiryItem,
  WebsiteSettings,
  SiteContent
} from '../types/index.ts';

const TOKEN_STORAGE_KEY = 'rr_session_token';
const USER_STORAGE_KEY = 'rr_cached_user';

// Production Google Apps Script Web App fallback URL
export const DEFAULT_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzAtTE_wZECpllOeNICsZ4PsKCD4E73ftPlb2Q3NgQHGgTInOFU3c1lBKg7fsuXwxPL/exec';

// Read API URL from environment, localStorage settings, or production default
export const getApiUrl = (): string => {
  const envUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL;
  if (envUrl && envUrl.trim() !== '') {
    return envUrl.trim();
  }
  try {
    const saved = localStorage.getItem('rr_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.googleSheetsWebhookUrl && parsed.googleSheetsWebhookUrl.trim() !== '') {
        return parsed.googleSheetsWebhookUrl.trim();
      }
    }
  } catch {}
  return DEFAULT_APPS_SCRIPT_URL;
};

export const getSessionToken = (): string | null => {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY);
};

export const setSessionToken = (token: string): void => {
  sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const clearSessionToken = (): void => {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(USER_STORAGE_KEY);
  localStorage.removeItem('rr_user_session'); // Legacy cleanup
};

export const getCachedUser = (): UserProfile | null => {
  try {
    const cached = sessionStorage.getItem(USER_STORAGE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
};

export const setCachedUser = (user: UserProfile): void => {
  sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
};

export interface ApiResponse<T = any> {
  success: boolean;
  status?: 'success' | 'error';
  message: string;
  data: T;
}

/**
 * Core HTTP dispatcher for Google Apps Script Web App
 */
export async function apiRequest<T = any>(
  action: string,
  payload: Record<string, any> = {},
  customUrl?: string
): Promise<ApiResponse<T>> {
  const url = customUrl || getApiUrl();

  if (!url) {
    console.warn('Google Apps Script Web App URL is not configured. Operating in local-fallback mode.');
    return {
      success: false,
      message: 'Backend API URL not configured. Please set VITE_GOOGLE_APPS_SCRIPT_URL.',
      data: null as any
    };
  }

  const sessionToken = getSessionToken() || '';
  const body = JSON.stringify({
    action,
    sessionToken,
    ...payload
  });

  try {
    // Note: Content-Type: text/plain prevents browser CORS preflight errors with Apps Script
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
    }

    const json: ApiResponse<T> = await response.json();
    return json;
  } catch (error: any) {
    console.error(`API Error [${action}]:`, error);
    return {
      success: false,
      message: error?.message || 'Network request failed. Please check your internet connection.',
      data: null as any
    };
  }
}

// ============================================================================
// AUTHENTICATION API
// ============================================================================

export const authApi = {
  async register(fullName: string, email: string, phone: string, password: string) {
    const res = await apiRequest<{ sessionToken: string; user: UserProfile }>('register', {
      fullName,
      email,
      phone,
      password
    });
    if (res.success && res.data) {
      setSessionToken(res.data.sessionToken);
      setCachedUser(res.data.user);
    }
    return res;
  },

  async login(email: string, password: string) {
    const res = await apiRequest<{ sessionToken: string; user: UserProfile }>('login', {
      email,
      password
    });
    if (res.success && res.data) {
      setSessionToken(res.data.sessionToken);
      setCachedUser(res.data.user);
    }
    return res;
  },

  async logout() {
    try {
      await apiRequest('logout');
    } finally {
      clearSessionToken();
    }
  },

  async verifySession(): Promise<UserProfile | null> {
    const token = getSessionToken();
    if (!token) return null;

    const res = await apiRequest<{ user: UserProfile }>('verifySession');
    if (res.success && res.data?.user) {
      setCachedUser(res.data.user);
      return res.data.user;
    }
    clearSessionToken();
    return null;
  },

  async updateProfile(updatedData: { fullName?: string; phone?: string }) {
    const res = await apiRequest<{ user: UserProfile }>('updateUserProfile', updatedData);
    if (res.success && res.data?.user) {
      setCachedUser(res.data.user);
    }
    return res;
  },

  async requestPasswordReset(email: string) {
    return apiRequest('requestPasswordReset', { email });
  },

  async resetPassword(resetToken: string, newPassword: string) {
    return apiRequest('resetPassword', { resetToken, newPassword });
  }
};

// ============================================================================
// SERVICES API
// ============================================================================

export const servicesApi = {
  async getAll(): Promise<ServiceItem[]> {
    const res = await apiRequest<ServiceItem[]>('getServices');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async create(service: Partial<ServiceItem>) {
    return apiRequest<{ id: string }>('createService', { service });
  },

  async update(id: string, service: Partial<ServiceItem>) {
    return apiRequest('updateService', { id, service });
  },

  async delete(id: string) {
    return apiRequest('deleteService', { id });
  }
};

// ============================================================================
// GALLERY API
// ============================================================================

export const galleryApi = {
  async getAll(): Promise<GalleryItem[]> {
    const res = await apiRequest<GalleryItem[]>('getGallery');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async create(item: Partial<GalleryItem>) {
    return apiRequest<{ id: string }>('createGalleryItem', { item });
  },

  async update(id: string, item: Partial<GalleryItem>) {
    return apiRequest('updateGalleryItem', { id, item });
  },

  async delete(id: string) {
    return apiRequest('deleteGalleryItem', { id });
  }
};

// ============================================================================
// REVIEWS API
// ============================================================================

export const reviewsApi = {
  async getAll(): Promise<ReviewItem[]> {
    const res = await apiRequest<ReviewItem[]>('getReviews');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async submit(review: {
    customerName: string;
    rating: number;
    reviewText: string;
    eventContext?: string;
    userId?: string;
  }) {
    return apiRequest<{ id: string }>('submitReview', review);
  },

  async updateStatus(id: string, status: 'approved' | 'rejected' | 'pending') {
    return apiRequest('updateReviewStatus', { id, status });
  },

  async delete(id: string) {
    return apiRequest('deleteReview', { id });
  }
};

// ============================================================================
// CONTACT ENQUIRIES API
// ============================================================================

export const enquiriesApi = {
  async submit(enquiry: Omit<EnquiryItem, 'id' | 'createdAt' | 'status'> & { id?: string }) {
    return apiRequest<{ enquiryId: string }>('submitEnquiry', enquiry);
  },

  async getAll(): Promise<EnquiryItem[]> {
    const res = await apiRequest<EnquiryItem[]>('getEnquiries');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async updateStatus(id: string, status: EnquiryItem['status'], adminNotes?: string) {
    return apiRequest('updateEnquiryStatus', { id, status, adminNotes });
  },

  async delete(id: string) {
    return apiRequest('deleteEnquiry', { id });
  }
};

// ============================================================================
// NEWSLETTER API
// ============================================================================

export const newsletterApi = {
  async subscribe(email: string) {
    return apiRequest('subscribeNewsletter', { email });
  },

  async getSubscribers() {
    const res = await apiRequest<{ id: string; email: string; status: string; subscribedAt: string }[]>(
      'getNewsletterSubscribers'
    );
    return res.success && Array.isArray(res.data) ? res.data : [];
  }
};

// ============================================================================
// SETTINGS & SITE CONTENT API
// ============================================================================

export const settingsApi = {
  async getSettings(): Promise<Partial<WebsiteSettings>> {
    const res = await apiRequest<Partial<WebsiteSettings>>('getSettings');
    return res.success && res.data ? res.data : {};
  },

  async updateSettings(settings: Partial<WebsiteSettings>) {
    return apiRequest('updateSettings', { settings });
  },

  async getSiteContent(): Promise<Partial<SiteContent>> {
    const res = await apiRequest<Partial<SiteContent>>('getSiteContent');
    return res.success && res.data ? res.data : {};
  },

  async updateSiteContent(content: Partial<SiteContent>) {
    return apiRequest('updateSiteContent', { content });
  },

  async getCategories(): Promise<{ serviceCategories: string[]; galleryCategories: string[] }> {
    const res = await apiRequest<{ serviceCategories: string[]; galleryCategories: string[] }>('getCategories');
    return res.success && res.data
      ? res.data
      : { serviceCategories: [], galleryCategories: [] };
  },

  async updateCategories(serviceCategories: string[], galleryCategories: string[]) {
    return apiRequest('updateCategories', { serviceCategories, galleryCategories });
  }
};

// ============================================================================
// ADMIN USER MANAGEMENT & STATS API
// ============================================================================

export const adminApi = {
  async getUsers(): Promise<UserProfile[]> {
    const res = await apiRequest<UserProfile[]>('getUsers');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async updateUserStatus(userId: string, accountStatus: 'active' | 'suspended', role?: 'user' | 'admin') {
    return apiRequest('updateUserStatus', { userId, accountStatus, role });
  },

  async deleteUser(userId: string) {
    return apiRequest('deleteUser', { userId });
  },

  async getStats() {
    return apiRequest('getAdminDashboardStats');
  },

  async initDatabase(seedInitialData: boolean = false) {
    return apiRequest('initDatabase', { seedInitialData });
  }
};

