/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Image as ImageIcon, 
  Star, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  Check, 
  X, 
  Search, 
  Filter, 
  Eye, 
  EyeOff, 
  Save, 
  Copy, 
  ExternalLink,
  ShieldAlert,
  Sparkles,
  FileCode,
  CheckCircle2,
  Calendar,
  Phone,
  Mail,
  MapPin,
  FolderTree,
  Sliders,
  Layers,
  Crown,
  Palette,
  Heart,
  Clock,
  RotateCcw,
  Share2,
  BellRing,
  Globe,
  Tag,
  CheckSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { useData } from '../context/DataContext.tsx';
import { 
  ServiceItem, 
  GalleryItem, 
  EnquiryItem, 
  ReviewItem, 
  FeatureItem, 
  TimelineStep, 
  TeamMemberItem,
  SiteContent
} from '../types/index.ts';
import { DriveImageInput } from '../components/DriveImageInput.tsx';
import { formatImageUrl } from '../utils/imageUtils.ts';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, logout, isAdmin } = useAuth();
  const { 
    services, addService, updateService, deleteService,
    gallery, addGalleryItem, updateGalleryItem, deleteGalleryItem,
    enquiries, updateEnquiryStatus, deleteEnquiry,
    reviews, addAdminReview, updateReview, updateReviewStatus, deleteReview,
    users, updateUserStatus, updateUserRole,
    settings, updateSettings,
    serviceCategories, addServiceCategory, updateServiceCategory, deleteServiceCategory,
    galleryCategories, addGalleryCategory, updateGalleryCategory, deleteGalleryCategory,
    siteContent, updateSiteContent, resetSiteContentToDefaults
  } = useData();

  const [activeSection, setActiveSection] = useState<
    'overview' | 'sections' | 'categories' | 'services' | 'gallery' | 'reviews' | 'enquiries' | 'users' | 'settings' | 'appsscript'
  >('overview');

  // Sub-tab for Sections Editor
  const [contentTab, setContentTab] = useState<'announcement' | 'hero' | 'welcome' | 'whyChooseUs' | 'headers' | 'about' | 'contact' | 'visibility'>('announcement');

  // Search & Filter States
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('All');
  const [userSearch, setUserSearch] = useState('');
  const [serviceSearch, setServiceSearch] = useState('');
  const [serviceCategoryFilter, setServiceCategoryFilter] = useState('All');
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState('All');

  // Service Edit / Create State
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [serviceForm, setServiceForm] = useState<{
    title: string;
    category: string;
    description: string;
    imageUrl: string;
    startingPrice: string;
    inclusions: string[];
    isPublished: boolean;
  }>({
    title: '',
    category: serviceCategories[0] || 'PREMIUM PACKING & HAMPERS',
    description: '',
    imageUrl: '',
    startingPrice: '',
    inclusions: [],
    isPublished: true
  });
  const [newInclusionText, setNewInclusionText] = useState('');
  const [newCustomCategoryInput, setNewCustomCategoryInput] = useState('');

  // Gallery Item Add/Edit State
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: galleryCategories[0] || 'Haldi',
    description: '',
    imageUrl: '',
    featured: true
  });

  // Review Add/Edit State
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [reviewForm, setReviewForm] = useState({
    customerName: '',
    rating: 5,
    eventContext: '',
    reviewText: '',
    status: 'approved' as ReviewItem['status']
  });

  // Feature Card Modal (Why Choose Us)
  const [featureModalOpen, setFeatureModalOpen] = useState(false);
  const [editingFeatureIndex, setEditingFeatureIndex] = useState<number | null>(null);
  const [featureForm, setFeatureForm] = useState<FeatureItem>({
    id: '',
    title: '',
    description: '',
    icon: 'Sparkles'
  });

  // Timeline Step Modal (About Page)
  const [timelineModalOpen, setTimelineModalOpen] = useState(false);
  const [editingTimelineIndex, setEditingTimelineIndex] = useState<number | null>(null);
  const [timelineForm, setTimelineForm] = useState<TimelineStep>({
    id: '',
    step: '01',
    title: '',
    desc: '',
    icon: '💍'
  });

  // Team Member Modal (About Page)
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [editingTeamIndex, setEditingTeamIndex] = useState<number | null>(null);
  const [teamForm, setTeamForm] = useState<TeamMemberItem>({
    id: '',
    name: '',
    role: '',
    title: '',
    hindiRole: '',
    initials: '',
    quote: '',
    bio: '',
    skills: []
  });
  const [teamSkillsInput, setTeamSkillsInput] = useState('');

  // Category Management Inputs
  const [newServiceCatInput, setNewServiceCatInput] = useState('');
  const [newGalleryCatInput, setNewGalleryCatInput] = useState('');
  const [editingCatName, setEditingCatName] = useState<{ type: 'service' | 'gallery'; old: string; val: string } | null>(null);

  // Settings State
  const [settingsForm, setSettingsForm] = useState({ ...settings });
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [contentSaved, setContentSaved] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Keep settings form synced when settings change
  useEffect(() => {
    setSettingsForm({ ...settings });
  }, [settings]);

  // Security check: Only admins allowed
  if (!currentUser || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#FFF9F0] pt-32 pb-20 flex items-center justify-center px-4">
        <div className="text-center p-8 bg-white rounded-3xl border-2 border-rose-300 shadow-xl max-w-md space-y-4">
          <ShieldAlert className="w-12 h-12 text-rose-600 mx-auto" />
          <h2 className="font-serif text-xl font-bold text-[#4B0718]">Administrator Privileges Required</h2>
          <p className="text-xs text-stone-600">
            This management console is restricted to verified Reetti Riwaaj administrators.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/login?tab=admin"
              className="px-5 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg hover:bg-[#4B0718] transition-colors"
            >
              Sign In with Admin Account
            </Link>
            <Link
              to="/"
              className="px-4 py-2 border border-stone-300 text-xs rounded-lg"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // KPI Statistics
  const totalServices = services.length;
  const totalGallery = gallery.length;
  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter((e) => e.status === 'New' || e.status === 'Contacted').length;
  const totalReviews = reviews.length;
  const pendingReviews = reviews.filter((r) => r.status === 'pending').length;
  const totalUsers = users.length;

  // Filtered Enquiries
  const filteredEnquiries = enquiries
    .filter((e) => {
      if (enquiryStatusFilter === 'All') return true;
      return e.status === enquiryStatusFilter;
    })
    .filter((e) => {
      if (!enquirySearch) return true;
      const q = enquirySearch.toLowerCase();
      return (
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.service.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q)
      );
    });

  // Filtered Services
  const filteredServices = services
    .filter((s) => {
      if (serviceCategoryFilter === 'All') return true;
      return s.category === serviceCategoryFilter;
    })
    .filter((s) => {
      if (!serviceSearch) return true;
      const q = serviceSearch.toLowerCase();
      return s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
    });

  // Filtered Gallery
  const filteredGallery = gallery.filter((g) => {
    if (galleryCategoryFilter === 'All') return true;
    return g.category === galleryCategoryFilter;
  });

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    if (!userSearch) return true;
    const q = userSearch.toLowerCase();
    return u.fullName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.phone && u.phone.includes(q));
  });

  // ==========================================
  // HANDLERS: SERVICES
  // ==========================================
  const handleOpenAddService = () => {
    setEditingService(null);
    setServiceForm({
      title: '',
      category: serviceCategories[0] || 'PREMIUM PACKING & HAMPERS',
      description: '',
      imageUrl: '/images/trousseau_packing_hamper_1793530651439.jpg',
      startingPrice: '₹1,999 onwards',
      inclusions: ['Custom Royal Theme Packaging', 'Premium Velvet Base Trays', 'Aesthetic Ribbon Detailing'],
      isPublished: true
    });
    setNewInclusionText('');
    setNewCustomCategoryInput('');
    setServiceModalOpen(true);
  };

  const handleOpenEditService = (srv: ServiceItem) => {
    setEditingService(srv);
    setServiceForm({
      title: srv.title,
      category: srv.category,
      description: srv.description,
      imageUrl: srv.imageUrl,
      startingPrice: srv.startingPrice || '',
      inclusions: srv.inclusions || [],
      isPublished: srv.isPublished
    });
    setNewInclusionText('');
    setNewCustomCategoryInput('');
    setServiceModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetCategory = newCustomCategoryInput.trim() || serviceForm.category;

    const payload = {
      ...serviceForm,
      category: targetCategory
    };

    if (editingService) {
      await updateService(editingService.id, payload);
    } else {
      await addService(payload);
    }
    setServiceModalOpen(false);
  };

  const handleAddInclusion = () => {
    const trimmed = newInclusionText.trim();
    if (trimmed && !serviceForm.inclusions.includes(trimmed)) {
      setServiceForm({
        ...serviceForm,
        inclusions: [...serviceForm.inclusions, trimmed]
      });
      setNewInclusionText('');
    }
  };

  const handleRemoveInclusion = (idx: number) => {
    setServiceForm({
      ...serviceForm,
      inclusions: serviceForm.inclusions.filter((_, i) => i !== idx)
    });
  };

  // ==========================================
  // HANDLERS: GALLERY
  // ==========================================
  const handleOpenAddGallery = () => {
    setEditingGalleryItem(null);
    setGalleryForm({
      title: '',
      category: galleryCategories[0] || 'Haldi',
      description: '',
      imageUrl: '/images/haldi_mehendi_setup_1793530653738.jpg',
      featured: true
    });
    setNewCustomCategoryInput('');
    setGalleryModalOpen(true);
  };

  const handleOpenEditGallery = (item: GalleryItem) => {
    setEditingGalleryItem(item);
    setGalleryForm({
      title: item.title,
      category: item.category,
      description: item.description || '',
      imageUrl: item.imageUrl,
      featured: item.featured ?? true
    });
    setNewCustomCategoryInput('');
    setGalleryModalOpen(true);
  };

  const handleSaveGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetCategory = newCustomCategoryInput.trim() || galleryForm.category;

    const payload = {
      ...galleryForm,
      category: targetCategory
    };

    if (editingGalleryItem) {
      await updateGalleryItem(editingGalleryItem.id, payload);
    } else {
      await addGalleryItem(payload);
    }
    setGalleryModalOpen(false);
  };

  // ==========================================
  // HANDLERS: REVIEWS
  // ==========================================
  const handleOpenAddReview = () => {
    setEditingReview(null);
    setReviewForm({
      customerName: '',
      rating: 5,
      eventContext: 'Home Haldi & Mehendi Celebration',
      reviewText: '',
      status: 'approved'
    });
    setReviewModalOpen(true);
  };

  const handleOpenEditReview = (rev: ReviewItem) => {
    setEditingReview(rev);
    setReviewForm({
      customerName: rev.customerName,
      rating: rev.rating,
      eventContext: rev.eventContext || '',
      reviewText: rev.reviewText,
      status: rev.status
    });
    setReviewModalOpen(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingReview) {
      await updateReview(editingReview.id, reviewForm);
    } else {
      await addAdminReview(reviewForm);
    }
    setReviewModalOpen(false);
  };

  // ==========================================
  // HANDLERS: CATEGORIES
  // ==========================================
  const handleCreateServiceCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newServiceCatInput.trim()) {
      await addServiceCategory(newServiceCatInput.trim());
      setNewServiceCatInput('');
    }
  };

  const handleCreateGalleryCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newGalleryCatInput.trim()) {
      await addGalleryCategory(newGalleryCatInput.trim());
      setNewGalleryCatInput('');
    }
  };

  const handleSaveRenamedCategory = async () => {
    if (!editingCatName || !editingCatName.val.trim()) return;
    if (editingCatName.type === 'service') {
      await updateServiceCategory(editingCatName.old, editingCatName.val.trim());
    } else {
      await updateGalleryCategory(editingCatName.old, editingCatName.val.trim());
    }
    setEditingCatName(null);
  };

  // ==========================================
  // HANDLERS: SECTIONS & SITE CONTENT
  // ==========================================
  const handleSaveSiteContent = async (updatedSubset: Partial<SiteContent>) => {
    await updateSiteContent(updatedSubset);
    setContentSaved(true);
    setTimeout(() => setContentSaved(false), 3000);
  };

  // Feature Card Handlers
  const handleOpenAddFeature = () => {
    setEditingFeatureIndex(null);
    setFeatureForm({
      id: 'feat-' + Date.now(),
      title: '',
      description: '',
      icon: 'Sparkles'
    });
    setFeatureModalOpen(true);
  };

  const handleOpenEditFeature = (feat: FeatureItem, idx: number) => {
    setEditingFeatureIndex(idx);
    setFeatureForm({ ...feat });
    setFeatureModalOpen(true);
  };

  const handleSaveFeature = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentFeatures = [...(siteContent.whyChooseUs?.features || [])];
    if (editingFeatureIndex !== null) {
      currentFeatures[editingFeatureIndex] = featureForm;
    } else {
      currentFeatures.push(featureForm);
    }
    await handleSaveSiteContent({
      whyChooseUs: {
        ...siteContent.whyChooseUs,
        features: currentFeatures
      }
    });
    setFeatureModalOpen(false);
  };

  const handleDeleteFeature = async (idx: number) => {
    const currentFeatures = [...(siteContent.whyChooseUs?.features || [])].filter((_, i) => i !== idx);
    await handleSaveSiteContent({
      whyChooseUs: {
        ...siteContent.whyChooseUs,
        features: currentFeatures
      }
    });
  };

  // Timeline Step Handlers
  const handleOpenAddTimeline = () => {
    setEditingTimelineIndex(null);
    setTimelineForm({
      id: 'time-' + Date.now(),
      step: String((siteContent.aboutPage?.timeline?.length || 0) + 1).padStart(2, '0'),
      title: '',
      desc: '',
      icon: '💍'
    });
    setTimelineModalOpen(true);
  };

  const handleOpenEditTimeline = (step: TimelineStep, idx: number) => {
    setEditingTimelineIndex(idx);
    setTimelineForm({ ...step });
    setTimelineModalOpen(true);
  };

  const handleSaveTimeline = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentTimeline = [...(siteContent.aboutPage?.timeline || [])];
    if (editingTimelineIndex !== null) {
      currentTimeline[editingTimelineIndex] = timelineForm;
    } else {
      currentTimeline.push(timelineForm);
    }
    await handleSaveSiteContent({
      aboutPage: {
        ...siteContent.aboutPage,
        timeline: currentTimeline
      }
    });
    setTimelineModalOpen(false);
  };

  const handleDeleteTimeline = async (idx: number) => {
    const currentTimeline = [...(siteContent.aboutPage?.timeline || [])].filter((_, i) => i !== idx);
    await handleSaveSiteContent({
      aboutPage: {
        ...siteContent.aboutPage,
        timeline: currentTimeline
      }
    });
  };

  // Team Member Handlers
  const handleOpenAddTeam = () => {
    setEditingTeamIndex(null);
    setTeamForm({
      id: 'team-' + Date.now(),
      name: '',
      role: '',
      title: '',
      hindiRole: '',
      initials: '',
      quote: '',
      bio: '',
      skills: []
    });
    setTeamSkillsInput('');
    setTeamModalOpen(true);
  };

  const handleOpenEditTeam = (member: TeamMemberItem, idx: number) => {
    setEditingTeamIndex(idx);
    setTeamForm({ ...member });
    setTeamSkillsInput(member.skills.join(', '));
    setTeamModalOpen(true);
  };

  const handleSaveTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSkills = teamSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const memberPayload = {
      ...teamForm,
      initials: teamForm.initials || teamForm.name.slice(0, 2).toUpperCase(),
      skills: parsedSkills
    };

    const currentTeam = [...(siteContent.aboutPage?.team || [])];
    if (editingTeamIndex !== null) {
      currentTeam[editingTeamIndex] = memberPayload;
    } else {
      currentTeam.push(memberPayload);
    }
    await handleSaveSiteContent({
      aboutPage: {
        ...siteContent.aboutPage,
        team: currentTeam
      }
    });
    setTeamModalOpen(false);
  };

  const handleDeleteTeam = async (idx: number) => {
    const currentTeam = [...(siteContent.aboutPage?.team || [])].filter((_, i) => i !== idx);
    await handleSaveSiteContent({
      aboutPage: {
        ...siteContent.aboutPage,
        team: currentTeam
      }
    });
  };

  // Handlers for Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleCopyAppsScript = () => {
    const code = `/**
 * REETTI RIWAAJ - GOOGLE APPS SCRIPT WEBHOOK
 * Deploy as Web App -> Execute as Me -> Anyone has access
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    var data = JSON.parse(e.postData.contents);
    var action = data.action || "enquiry";
    var sheet = SpreadsheetApp.getActiveSpreadsheet();

    if (action === "newsletter") {
      var newsSheet = sheet.getSheetByName("Newsletter") || sheet.insertSheet("Newsletter");
      if (newsSheet.getLastRow() === 0) {
        newsSheet.appendRow(["Timestamp", "Email", "Subscription Status"]);
      }
      newsSheet.appendRow([new Date().toISOString(), data.email, "Active"]);
      return ContentService.createTextOutput(JSON.stringify({ status: "success" })).setMimeType(ContentService.MimeType.JSON);
    }

    var enquirySheet = sheet.getSheetByName("Contact Enquiries") || sheet.insertSheet("Contact Enquiries");
    if (enquirySheet.getLastRow() === 0) {
      enquirySheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Event Type", "Service", "Event Date", "Location", "Budget", "Message"]);
    }
    enquirySheet.appendRow([
      new Date().toISOString(), data.name, data.email, data.phone, data.eventType,
      data.service, data.eventDate, data.location, data.budget, data.message
    ]);
    return ContentService.createTextOutput(JSON.stringify({ status: "success" })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-24 pb-16 flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        
        {/* Admin Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[#B8863B]/30 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#790D25] text-white">
                <Sparkles className="w-5 h-5 text-[#D6B36A]" />
              </span>
              <h1 className="font-serif text-2xl font-bold text-[#4B0718]">
                {settings.brandName} · Master Admin Center
              </h1>
            </div>
            <p className="text-xs text-stone-500 mt-1">
              Complete visual control console: edit categories, any section, social media, maps, services, portfolio, and settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#790D25] bg-white hover:bg-[#F7EBDD] px-3 py-1.5 rounded-lg border border-[#B8863B]/40 flex items-center gap-1.5 transition-colors font-medium shadow-xs"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <span className="text-xs text-stone-600 bg-white px-3 py-1.5 rounded-lg border border-[#B8863B]/30 hidden md:inline-block">
              Admin: <strong>{currentUser.fullName}</strong>
            </span>

            <button
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="px-3.5 py-1.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Dashboard Layout: Sidebar + Main Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* SIDEBAR NAVIGATION (3 cols) */}
          <aside className="lg:col-span-3 bg-white border border-[#B8863B]/35 rounded-2xl p-3 shadow-md space-y-1">
            <button
              onClick={() => setActiveSection('overview')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'overview'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className="w-4 h-4" />
                <span>Overview</span>
              </div>
            </button>

            {/* NEW: Edit Sections & Content */}
            <button
              onClick={() => setActiveSection('sections')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'sections'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4" />
                <span>Sections & Content</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400 text-[#4B0718] font-bold">
                Live
              </span>
            </button>

            {/* NEW: Manage Categories */}
            <button
              onClick={() => setActiveSection('categories')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'categories'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FolderTree className="w-4 h-4" />
                <span>Manage Categories</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/10">
                {serviceCategories.length + galleryCategories.length}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('services')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'services'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                <span>Manage Services</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/10">
                {totalServices}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('gallery')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'gallery'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ImageIcon className="w-4 h-4" />
                <span>Manage Gallery</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/10">
                {totalGallery}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('enquiries')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'enquiries'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4" />
                <span>Manage Enquiries</span>
              </div>
              {pendingEnquiries > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-[#4B0718] font-bold">
                  {pendingEnquiries}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveSection('reviews')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'reviews'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Star className="w-4 h-4" />
                <span>Manage Reviews</span>
              </div>
              {pendingReviews > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-[#4B0718] font-bold">
                  {pendingReviews}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveSection('users')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'users'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                <span>Manage Users</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/10">
                {totalUsers}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('settings')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'settings'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4" />
                <span>Settings, Social & Maps</span>
              </div>
            </button>

            <button
              onClick={() => setActiveSection('appsscript')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeSection === 'appsscript'
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-[#4B0718] hover:bg-[#F7EBDD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileCode className="w-4 h-4" />
                <span>Google Apps Script</span>
              </div>
            </button>
          </aside>

          {/* MAIN STAGE (9 cols) */}
          <main className="lg:col-span-9 bg-white border border-[#B8863B]/35 rounded-3xl p-6 md:p-8 shadow-md">
            
            {/* ============================================================ */}
            {/* 1. OVERVIEW */}
            {/* ============================================================ */}
            {activeSection === 'overview' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">
                      Celebration Management Overview
                    </h2>
                    <p className="text-xs text-stone-500">Live Synchronized Database · Instant Website Reflection</p>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Real-time Active</span>
                  </span>
                </div>

                {/* 8 Metric KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-1">
                    <span className="text-xs text-stone-500">Services</span>
                    <div className="text-2xl font-serif font-bold text-[#790D25]">{totalServices}</div>
                    <span className="text-[10px] text-stone-400">{serviceCategories.length} Categories</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-1">
                    <span className="text-xs text-stone-500">Gallery Items</span>
                    <div className="text-2xl font-serif font-bold text-[#790D25]">{totalGallery}</div>
                    <span className="text-[10px] text-stone-400">{galleryCategories.length} Categories</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-1">
                    <span className="text-xs text-stone-500">Enquiries</span>
                    <div className="text-2xl font-serif font-bold text-[#790D25]">{totalEnquiries}</div>
                    <span className="text-[10px] text-amber-700 font-semibold">{pendingEnquiries} Pending</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-1">
                    <span className="text-xs text-stone-500">Client Reviews</span>
                    <div className="text-2xl font-serif font-bold text-[#790D25]">{totalReviews}</div>
                    <span className="text-[10px] text-stone-400">{pendingReviews} Pending Approval</span>
                  </div>
                </div>

                {/* Quick Action Shortcuts */}
                <div className="p-6 rounded-2xl bg-[#F7EBDD]/50 border border-[#B8863B]/25 space-y-4">
                  <h3 className="font-serif text-base font-bold text-[#4B0718]">Direct Editorial Controls</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => { setActiveSection('sections'); setContentTab('hero'); }}
                      className="px-4 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs hover:bg-[#4B0718] transition-colors"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Edit Home Hero & Banners</span>
                    </button>
                    <button
                      onClick={() => setActiveSection('categories')}
                      className="px-4 py-2 bg-[#B8863B] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs hover:bg-[#9e702c] transition-colors"
                    >
                      <FolderTree className="w-4 h-4" />
                      <span>Add / Update Categories</span>
                    </button>
                    <button
                      onClick={handleOpenAddService}
                      className="px-4 py-2 bg-white border border-[#B8863B] text-[#790D25] text-xs font-semibold rounded-lg hover:bg-[#FFF9F0] flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Service</span>
                    </button>
                    <button
                      onClick={handleOpenAddGallery}
                      className="px-4 py-2 bg-white border border-[#B8863B] text-[#790D25] text-xs font-semibold rounded-lg hover:bg-[#FFF9F0] flex items-center gap-1.5 transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Add Gallery Photo</span>
                    </button>
                    <button
                      onClick={() => setActiveSection('settings')}
                      className="px-4 py-2 bg-white border border-stone-300 text-stone-700 text-xs font-semibold rounded-lg hover:bg-stone-50 flex items-center gap-1.5 transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-[#B8863B]" />
                      <span>Update Maps & Social Links</span>
                    </button>
                  </div>
                </div>

                {/* Section Status Overview */}
                <div className="border border-[#B8863B]/20 rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#790D25]">
                    Current Section Visibility on Live Website
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {Object.entries(siteContent.sectionVisibility || {}).map(([key, val]) => (
                      <div key={key} className="flex items-center gap-2 p-2 bg-[#FFF9F0] rounded-xl border border-stone-200">
                        <span className={`w-2.5 h-2.5 rounded-full ${val ? 'bg-emerald-500' : 'bg-stone-300'}`} />
                        <span className="capitalize font-medium text-stone-700">{key}</span>
                        <span className="text-[10px] text-stone-400 ml-auto">{val ? 'Visible' : 'Hidden'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 2. SECTIONS & SITE CONTENT EDITOR */}
            {/* ============================================================ */}
            {activeSection === 'sections' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Visual Section & Content Editor</h2>
                    <p className="text-xs text-stone-500">Edit every headline, paragraph, feature card, story, and banner across the entire site</p>
                  </div>

                  {contentSaved && (
                    <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded border border-emerald-200 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Changes Saved & Live!</span>
                    </span>
                  )}
                </div>

                {/* Sub-navigation tabs */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 text-xs">
                  <button
                    onClick={() => setContentTab('announcement')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'announcement' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Top Announcement
                  </button>
                  <button
                    onClick={() => setContentTab('hero')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'hero' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Home Hero Banner
                  </button>
                  <button
                    onClick={() => setContentTab('welcome')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'welcome' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Home Welcome Story
                  </button>
                  <button
                    onClick={() => setContentTab('whyChooseUs')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'whyChooseUs' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Why Choose Us (Cards)
                  </button>
                  <button
                    onClick={() => setContentTab('headers')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'headers' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Section Titles & CTA
                  </button>
                  <button
                    onClick={() => setContentTab('about')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'about' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    About Page & Team
                  </button>
                  <button
                    onClick={() => setContentTab('contact')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'contact' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Contact Page Content
                  </button>
                  <button
                    onClick={() => setContentTab('visibility')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      contentTab === 'visibility' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/50'
                    }`}
                  >
                    Show / Hide Sections
                  </button>
                </div>

                {/* --- A. TOP ANNOUNCEMENT BAR --- */}
                {contentTab === 'announcement' && (
                  <div className="space-y-4 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-serif text-base font-bold text-[#4B0718]">Header Announcement Ribbon</h3>
                        <p className="text-xs text-stone-500">Display top promotional notices (e.g. Wedding Season 15% discount)</p>
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={siteContent.announcement?.enabled ?? true}
                          onChange={(e) => handleSaveSiteContent({
                            announcement: { ...siteContent.announcement, enabled: e.target.checked }
                          })}
                          className="w-4 h-4 accent-[#790D25]"
                        />
                        <span className="text-xs font-semibold text-[#4B0718]">Enable Announcement</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Announcement Message Text</label>
                      <input
                        type="text"
                        value={siteContent.announcement?.text || ''}
                        onChange={(e) => updateSiteContent({
                          announcement: { ...siteContent.announcement, text: e.target.value }
                        })}
                        placeholder="e.g. 🌸 Special Season Offer: 15% Savings on Home Decor Combos!"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Link Button Text (Optional)</label>
                        <input
                          type="text"
                          value={siteContent.announcement?.linkText || ''}
                          onChange={(e) => updateSiteContent({
                            announcement: { ...siteContent.announcement, linkText: e.target.value }
                          })}
                          placeholder="e.g. Claim Offer or Book Now"
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Destination URL</label>
                        <input
                          type="text"
                          value={siteContent.announcement?.linkUrl || ''}
                          onChange={(e) => updateSiteContent({
                            announcement: { ...siteContent.announcement, linkUrl: e.target.value }
                          })}
                          placeholder="e.g. /contact or /services"
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ announcement: siteContent.announcement })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save Announcement
                      </button>
                    </div>
                  </div>
                )}

                {/* --- B. HOME HERO BANNER --- */}
                {contentTab === 'hero' && (
                  <div className="space-y-4 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <h3 className="font-serif text-base font-bold text-[#4B0718]">Home Hero Banner Section</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hindi Badge / Pill</label>
                        <input
                          type="text"
                          value={siteContent.hero?.badge || ''}
                          onChange={(e) => updateSiteContent({
                            hero: { ...siteContent.hero, badge: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hero Subheading (Hindi Quote)</label>
                        <input
                          type="text"
                          value={siteContent.hero?.subtitle || ''}
                          onChange={(e) => updateSiteContent({
                            hero: { ...siteContent.hero, subtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Primary Hero Headline</label>
                      <input
                        type="text"
                        value={siteContent.hero?.title || ''}
                        onChange={(e) => updateSiteContent({
                          hero: { ...siteContent.hero, title: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-serif font-bold text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hero Description Paragraph</label>
                      <textarea
                        rows={3}
                        value={siteContent.hero?.description || ''}
                        onChange={(e) => updateSiteContent({
                          hero: { ...siteContent.hero, description: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>

                    <DriveImageInput
                      label="Hero Background Image (Google Drive Link or Image URL)"
                      value={siteContent.hero?.backgroundImage || ''}
                      onChange={(newUrl) => updateSiteContent({
                        hero: { ...siteContent.hero, backgroundImage: newUrl }
                      })}
                      placeholder="Paste Google Drive share link, web URL, or /images/... path"
                      helpText="This is the full-width luxury backdrop on the homepage hero section."
                      aspectRatio="video"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Primary CTA Button Text</label>
                        <input
                          type="text"
                          value={siteContent.hero?.primaryCtaText || ''}
                          onChange={(e) => updateSiteContent({
                            hero: { ...siteContent.hero, primaryCtaText: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Primary CTA Link</label>
                        <input
                          type="text"
                          value={siteContent.hero?.primaryCtaLink || ''}
                          onChange={(e) => updateSiteContent({
                            hero: { ...siteContent.hero, primaryCtaLink: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Secondary CTA Button Text</label>
                        <input
                          type="text"
                          value={siteContent.hero?.secondaryCtaText || ''}
                          onChange={(e) => updateSiteContent({
                            hero: { ...siteContent.hero, secondaryCtaText: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ hero: siteContent.hero })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save Hero Banner
                      </button>
                    </div>
                  </div>
                )}

                {/* --- C. HOME WELCOME STORY --- */}
                {contentTab === 'welcome' && (
                  <div className="space-y-4 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <h3 className="font-serif text-base font-bold text-[#4B0718]">Home Welcome Story Section</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Badge</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.badge || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, badge: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Section Title</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.title || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, title: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hindi Subtitle</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.hindiSubtitle || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, hindiSubtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Introductory Paragraph 1</label>
                      <textarea
                        rows={2}
                        value={siteContent.welcome?.paragraph1 || ''}
                        onChange={(e) => updateSiteContent({
                          welcome: { ...siteContent.welcome, paragraph1: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Introductory Paragraph 2</label>
                      <textarea
                        rows={2}
                        value={siteContent.welcome?.paragraph2 || ''}
                        onChange={(e) => updateSiteContent({
                          welcome: { ...siteContent.welcome, paragraph2: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-[#F7EBDD]/60 border border-[#B8863B]/30 space-y-3">
                      <h4 className="text-xs font-bold text-[#790D25] uppercase tracking-wider">Vision Box Callout</h4>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Vision Box Title</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.visionTitle || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, visionTitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Vision Box Description</label>
                        <textarea
                          rows={2}
                          value={siteContent.welcome?.visionText || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, visionText: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Closing Note (Italic)</label>
                      <textarea
                        rows={2}
                        value={siteContent.welcome?.closingNote || ''}
                        onChange={(e) => updateSiteContent({
                          welcome: { ...siteContent.welcome, closingNote: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white italic"
                      />
                    </div>

                    <DriveImageInput
                      label="Welcome Story Showcase Image (Google Drive Link or Image URL)"
                      value={siteContent.welcome?.imageUrl || ''}
                      onChange={(newUrl) => updateSiteContent({
                        welcome: { ...siteContent.welcome, imageUrl: newUrl }
                      })}
                      placeholder="Paste Google Drive share link, web URL, or /images/... path"
                      helpText="This is the royal framed image displayed alongside your brand story on the homepage."
                      aspectRatio="portrait"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Overlay Badge Top Text</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.badgeTitle || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, badgeTitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Overlay Badge Bottom Text</label>
                        <input
                          type="text"
                          value={siteContent.welcome?.badgeSubtitle || ''}
                          onChange={(e) => updateSiteContent({
                            welcome: { ...siteContent.welcome, badgeSubtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ welcome: siteContent.welcome })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save Welcome Story
                      </button>
                    </div>
                  </div>
                )}

                {/* --- D. WHY CHOOSE US (FEATURE CARDS) --- */}
                {contentTab === 'whyChooseUs' && (
                  <div className="space-y-5 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-base font-bold text-[#4B0718]">"Why Celebrations Choose Us" Feature Cards</h3>
                        <p className="text-xs text-stone-500">Add, edit, or remove the value proposition cards shown on the homepage</p>
                      </div>

                      <button
                        onClick={handleOpenAddFeature}
                        className="px-4 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 hover:bg-[#4B0718] self-start"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Feature Card</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Section Badge</label>
                        <input
                          type="text"
                          value={siteContent.whyChooseUs?.badge || ''}
                          onChange={(e) => updateSiteContent({
                            whyChooseUs: { ...siteContent.whyChooseUs, badge: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Section Title</label>
                        <input
                          type="text"
                          value={siteContent.whyChooseUs?.title || ''}
                          onChange={(e) => updateSiteContent({
                            whyChooseUs: { ...siteContent.whyChooseUs, title: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Section Subtitle</label>
                        <input
                          type="text"
                          value={siteContent.whyChooseUs?.subtitle || ''}
                          onChange={(e) => updateSiteContent({
                            whyChooseUs: { ...siteContent.whyChooseUs, subtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {(siteContent.whyChooseUs?.features || []).map((feat, idx) => (
                        <div key={feat.id || idx} className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between space-y-3">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#790D25] uppercase tracking-wider bg-[#790D25]/10 px-2.5 py-0.5 rounded">
                                Icon: {feat.icon}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleOpenEditFeature(feat, idx)}
                                  className="p-1.5 text-stone-600 hover:text-[#790D25] hover:bg-stone-100 rounded"
                                  title="Edit Card"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteFeature(idx)}
                                  className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded"
                                  title="Delete Card"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <h4 className="font-serif font-bold text-sm text-[#4B0718]">{feat.title}</h4>
                            <p className="text-xs text-stone-600 leading-relaxed">{feat.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ whyChooseUs: siteContent.whyChooseUs })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save Why Choose Us Headers
                      </button>
                    </div>
                  </div>
                )}

                {/* --- E. SECTION TITLES & CTA BANNER --- */}
                {contentTab === 'headers' && (
                  <div className="space-y-6">
                    {/* Services Section Header */}
                    <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Services Preview Section Text</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Badge</label>
                          <input
                            type="text"
                            value={siteContent.servicesSection?.badge || ''}
                            onChange={(e) => updateSiteContent({
                              servicesSection: { ...siteContent.servicesSection, badge: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Title</label>
                          <input
                            type="text"
                            value={siteContent.servicesSection?.title || ''}
                            onChange={(e) => updateSiteContent({
                              servicesSection: { ...siteContent.servicesSection, title: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Subtitle</label>
                        <input
                          type="text"
                          value={siteContent.servicesSection?.subtitle || ''}
                          onChange={(e) => updateSiteContent({
                            servicesSection: { ...siteContent.servicesSection, subtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">View All Button Text</label>
                        <input
                          type="text"
                          value={siteContent.servicesSection?.ctaText || ''}
                          onChange={(e) => updateSiteContent({
                            servicesSection: { ...siteContent.servicesSection, ctaText: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    {/* Gallery Section Header */}
                    <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Gallery Section Text</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Badge</label>
                          <input
                            type="text"
                            value={siteContent.gallerySection?.badge || ''}
                            onChange={(e) => updateSiteContent({
                              gallerySection: { ...siteContent.gallerySection, badge: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Title</label>
                          <input
                            type="text"
                            value={siteContent.gallerySection?.title || ''}
                            onChange={(e) => updateSiteContent({
                              gallerySection: { ...siteContent.gallerySection, title: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* CTA Maroon Banner */}
                    <div className="p-5 rounded-2xl bg-[#4B0718] text-white border border-[#B8863B]/40 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#D6B36A]">Pre-Footer Royal Call-To-Action Banner</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-900">
                        <div>
                          <label className="block text-xs font-semibold text-white mb-1">Badge</label>
                          <input
                            type="text"
                            value={siteContent.ctaBanner?.badge || ''}
                            onChange={(e) => updateSiteContent({
                              ctaBanner: { ...siteContent.ctaBanner, badge: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white mb-1">Headline</label>
                          <input
                            type="text"
                            value={siteContent.ctaBanner?.title || ''}
                            onChange={(e) => updateSiteContent({
                              ctaBanner: { ...siteContent.ctaBanner, title: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                      </div>

                      <div className="text-stone-900">
                        <label className="block text-xs font-semibold text-white mb-1">Quote / Subtitle</label>
                        <input
                          type="text"
                          value={siteContent.ctaBanner?.subtitle || ''}
                          onChange={(e) => updateSiteContent({
                            ctaBanner: { ...siteContent.ctaBanner, subtitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-900">
                        <div>
                          <label className="block text-xs font-semibold text-white mb-1">Primary Button Text</label>
                          <input
                            type="text"
                            value={siteContent.ctaBanner?.primaryButtonText || ''}
                            onChange={(e) => updateSiteContent({
                              ctaBanner: { ...siteContent.ctaBanner, primaryButtonText: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white mb-1">Secondary Button Text</label>
                          <input
                            type="text"
                            value={siteContent.ctaBanner?.secondaryButtonText || ''}
                            onChange={(e) => updateSiteContent({
                              ctaBanner: { ...siteContent.ctaBanner, secondaryButtonText: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({
                          servicesSection: siteContent.servicesSection,
                          gallerySection: siteContent.gallerySection,
                          ctaBanner: siteContent.ctaBanner
                        })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save All Section Texts & CTA
                      </button>
                    </div>
                  </div>
                )}

                {/* --- F. ABOUT PAGE & TEAM --- */}
                {contentTab === 'about' && (
                  <div className="space-y-6">
                    {/* Header & Story texts */}
                    <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">About Page Headers & Story</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Badge</label>
                          <input
                            type="text"
                            value={siteContent.aboutPage?.badge || ''}
                            onChange={(e) => updateSiteContent({
                              aboutPage: { ...siteContent.aboutPage, badge: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Title</label>
                          <input
                            type="text"
                            value={siteContent.aboutPage?.title || ''}
                            onChange={(e) => updateSiteContent({
                              aboutPage: { ...siteContent.aboutPage, title: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#4B0718] mb-1">Subtitle (Hindi)</label>
                          <input
                            type="text"
                            value={siteContent.aboutPage?.subtitle || ''}
                            onChange={(e) => updateSiteContent({
                              aboutPage: { ...siteContent.aboutPage, subtitle: e.target.value }
                            })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">English Narrative Body</label>
                        <textarea
                          rows={3}
                          value={siteContent.aboutPage?.introEnglish || ''}
                          onChange={(e) => updateSiteContent({
                            aboutPage: { ...siteContent.aboutPage, introEnglish: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hindi Narrative Body (रीति रिवाज की जुबानी)</label>
                        <textarea
                          rows={3}
                          value={siteContent.aboutPage?.introHindi || ''}
                          onChange={(e) => updateSiteContent({
                            aboutPage: { ...siteContent.aboutPage, introHindi: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                        />
                      </div>
                    </div>

                    {/* Timeline Milestones Manager */}
                    <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-serif text-base font-bold text-[#4B0718]">Celebration Timeline Journey Steps</h4>
                          <p className="text-xs text-stone-500">Steps shown under "The Reetti Riwaaj Journey" (Roka, Haldi, Mehendi, Trousseau)</p>
                        </div>
                        <button
                          onClick={handleOpenAddTimeline}
                          className="px-3.5 py-1.5 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 hover:bg-[#4B0718]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Step</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(siteContent.aboutPage?.timeline || []).map((step, idx) => (
                          <div key={step.id || idx} className="p-3.5 bg-white rounded-xl border border-stone-200 flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xl">{step.icon}</span>
                                <span className="text-xs font-mono font-bold text-[#B8863B]">{step.step}</span>
                                <h5 className="font-serif font-bold text-xs text-[#4B0718]">{step.title}</h5>
                              </div>
                              <p className="text-[11px] text-stone-600 mt-1 line-clamp-2">{step.desc}</p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => handleOpenEditTimeline(step, idx)}
                                className="p-1 text-stone-600 hover:text-[#790D25]"
                                title="Edit"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteTimeline(idx)}
                                className="p-1 text-rose-600 hover:text-rose-800"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Team Members Manager */}
                    <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-serif text-base font-bold text-[#4B0718]">Leadership & Craft Team Pillars</h4>
                          <p className="text-xs text-stone-500">Core team cards displayed on the About Us page</p>
                        </div>
                        <button
                          onClick={handleOpenAddTeam}
                          className="px-3.5 py-1.5 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 hover:bg-[#4B0718]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Member</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(siteContent.aboutPage?.team || []).map((member, idx) => (
                          <div key={member.id || idx} className="p-4 bg-white rounded-2xl border border-stone-200 flex flex-col justify-between space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#790D25] to-[#4B0718] text-[#D6B36A] flex items-center justify-center font-bold text-xs">
                                  {member.initials || member.name.slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                  <h5 className="font-serif font-bold text-xs text-[#4B0718]">{member.name}</h5>
                                  <p className="text-[10px] text-[#B8863B] font-semibold">{member.title}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleOpenEditTeam(member, idx)}
                                  className="p-1 text-stone-600 hover:text-[#790D25]"
                                  title="Edit"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteTeam(idx)}
                                  className="p-1 text-rose-600 hover:text-rose-800"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-[11px] text-stone-600 line-clamp-2">{member.bio}</p>
                            <div className="flex flex-wrap gap-1">
                              {member.skills.map((s) => (
                                <span key={s} className="px-2 py-0.5 rounded bg-[#F7EBDD] text-[#4B0718] text-[9px] font-medium">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ aboutPage: siteContent.aboutPage })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save About Page Texts
                      </button>
                    </div>
                  </div>
                )}

                {/* --- G. CONTACT PAGE CONTENT --- */}
                {contentTab === 'contact' && (
                  <div className="space-y-4 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <h3 className="font-serif text-base font-bold text-[#4B0718]">Contact Page Presentation Content</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Header Badge</label>
                        <input
                          type="text"
                          value={siteContent.contactPage?.badge || ''}
                          onChange={(e) => updateSiteContent({
                            contactPage: { ...siteContent.contactPage, badge: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Header Title</label>
                        <input
                          type="text"
                          value={siteContent.contactPage?.title || ''}
                          onChange={(e) => updateSiteContent({
                            contactPage: { ...siteContent.contactPage, title: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Studio Card Tagline (Hindi)</label>
                        <input
                          type="text"
                          value={siteContent.contactPage?.studioTagline || ''}
                          onChange={(e) => updateSiteContent({
                            contactPage: { ...siteContent.contactPage, studioTagline: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Header Subtitle</label>
                      <textarea
                        rows={2}
                        value={siteContent.contactPage?.subtitle || ''}
                        onChange={(e) => updateSiteContent({
                          contactPage: { ...siteContent.contactPage, subtitle: e.target.value }
                        })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Studio Card Headline</label>
                        <input
                          type="text"
                          value={siteContent.contactPage?.studioTitle || ''}
                          onChange={(e) => updateSiteContent({
                            contactPage: { ...siteContent.contactPage, studioTitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4B0718] mb-1">Consultation Working Hours</label>
                        <input
                          type="text"
                          value={siteContent.contactPage?.consultationHours || ''}
                          onChange={(e) => updateSiteContent({
                            contactPage: { ...siteContent.contactPage, consultationHours: e.target.value }
                          })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleSaveSiteContent({ contactPage: siteContent.contactPage })}
                        className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg shadow-xs hover:bg-[#4B0718]"
                      >
                        Save Contact Content
                      </button>
                    </div>
                  </div>
                )}

                {/* --- H. SECTION VISIBILITY TOGGLES --- */}
                {contentTab === 'visibility' && (
                  <div className="space-y-4 p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Section Visibility Manager</h3>
                      <p className="text-xs text-stone-500">Toggle sections ON or OFF to show or hide them dynamically on the homepage</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {[
                        { key: 'announcement', label: 'Top Announcement Ribbon Bar' },
                        { key: 'hero', label: 'Full-Screen Luxury Hero Banner' },
                        { key: 'welcome', label: 'Welcome to Reetti Riwaaj Story Section' },
                        { key: 'services', label: 'Curated Services Showcase Preview' },
                        { key: 'whyChooseUs', label: 'Why Celebrations Choose Us (Feature Cards)' },
                        { key: 'gallery', label: 'Celebration Moments Gallery Preview' },
                        { key: 'reviews', label: 'Customer Reviews Carousel & Form' },
                        { key: 'ctaBanner', label: 'Pre-Footer Royal Call-To-Action Banner' }
                      ].map((item) => {
                        const currentVal = siteContent.sectionVisibility?.[item.key as keyof SiteContent['sectionVisibility']] ?? true;
                        return (
                          <div key={item.key} className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-stone-200">
                            <div>
                              <p className="text-xs font-semibold text-[#4B0718]">{item.label}</p>
                              <span className="text-[10px] text-stone-400">Status: {currentVal ? 'Visible to Visitors' : 'Hidden'}</span>
                            </div>
                            <input
                              type="checkbox"
                              checked={currentVal}
                              onChange={(e) => handleSaveSiteContent({
                                sectionVisibility: {
                                  ...siteContent.sectionVisibility,
                                  [item.key]: e.target.checked
                                }
                              })}
                              className="w-5 h-5 accent-[#790D25] cursor-pointer"
                            />
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                      <button
                        onClick={async () => {
                          if (confirm('Reset all website text and sections to initial factory defaults?')) {
                            await resetSiteContentToDefaults();
                          }
                        }}
                        className="px-4 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-lg flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Content to Defaults</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ============================================================ */}
            {/* 3. MANAGE CATEGORIES */}
            {/* ============================================================ */}
            {activeSection === 'categories' && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#4B0718]">Category Management System</h2>
                  <p className="text-xs text-stone-500">
                    Add, edit, or remove service and gallery categories. Renaming a category automatically updates all associated items.
                  </p>
                </div>

                {/* 3A: SERVICE CATEGORIES */}
                <div className="p-6 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Service Categories</h3>
                      <p className="text-xs text-stone-500">Filter tabs and categories used for all wedding decor and gifting services</p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#790D25]/10 text-[#790D25]">
                      {serviceCategories.length} Categories
                    </span>
                  </div>

                  {/* Add Service Category Form */}
                  <form onSubmit={handleCreateServiceCategory} className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={newServiceCatInput}
                      onChange={(e) => setNewServiceCatInput(e.target.value)}
                      placeholder="e.g. DESTINATION WEDDING FAVORS or BOHO MEHENDI"
                      className="flex-grow px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-xl hover:bg-[#4B0718] flex items-center gap-1.5 shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Category</span>
                    </button>
                  </form>

                  {/* Category List Table */}
                  <div className="divide-y divide-stone-200 bg-white rounded-xl border border-stone-200 overflow-hidden">
                    {serviceCategories.map((cat) => {
                      const count = services.filter((s) => s.category === cat).length;
                      const isEditing = editingCatName?.type === 'service' && editingCatName.old === cat;

                      return (
                        <div key={cat} className="p-3.5 flex items-center justify-between gap-3 hover:bg-stone-50 transition-colors">
                          <div className="flex items-center gap-3 flex-grow">
                            <Tag className="w-4 h-4 text-[#B8863B] shrink-0" />
                            {isEditing ? (
                              <input
                                type="text"
                                autoFocus
                                value={editingCatName.val}
                                onChange={(e) => setEditingCatName({ ...editingCatName, val: e.target.value })}
                                className="px-2 py-1 text-xs border border-[#790D25] rounded-md font-semibold text-[#4B0718] w-full max-w-sm"
                              />
                            ) : (
                              <div>
                                <span className="text-xs font-bold text-[#4B0718]">{cat}</span>
                                <span className="text-[11px] text-stone-500 ml-2">({count} services tagged)</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={handleSaveRenamedCategory}
                                  className="px-2.5 py-1 bg-emerald-600 text-white text-xs font-semibold rounded hover:bg-emerald-700"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => setEditingCatName(null)}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-200 text-xs rounded"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => setEditingCatName({ type: 'service', old: cat, val: cat })}
                                  className="p-1.5 text-stone-600 hover:text-[#790D25] hover:bg-stone-100 rounded"
                                  title="Rename Category"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete service category "${cat}"? Any services currently under this category will be reassigned.`)) {
                                      deleteServiceCategory(cat);
                                    }
                                  }}
                                  className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded"
                                  title="Delete Category"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3B: GALLERY CATEGORIES */}
                <div className="p-6 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Gallery Portfolio Categories</h3>
                      <p className="text-xs text-stone-500">Filter tabs used in the Real Wedding Showcase Gallery</p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#B8863B]/15 text-[#B8863B]">
                      {galleryCategories.length} Categories
                    </span>
                  </div>

                  {/* Add Gallery Category Form */}
                  <form onSubmit={handleCreateGalleryCategory} className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={newGalleryCatInput}
                      onChange={(e) => setNewGalleryCatInput(e.target.value)}
                      placeholder="e.g. Sangeet or Reception Decor"
                      className="flex-grow px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#B8863B] text-white text-xs font-bold uppercase rounded-xl hover:bg-[#9e702c] flex items-center gap-1.5 shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Category</span>
                    </button>
                  </form>

                  {/* Gallery Category List */}
                  <div className="divide-y divide-stone-200 bg-white rounded-xl border border-stone-200 overflow-hidden">
                    {galleryCategories.map((cat) => {
                      const count = gallery.filter((g) => g.category === cat).length;
                      const isEditing = editingCatName?.type === 'gallery' && editingCatName.old === cat;

                      return (
                        <div key={cat} className="p-3.5 flex items-center justify-between gap-3 hover:bg-stone-50 transition-colors">
                          <div className="flex items-center gap-3 flex-grow">
                            <Tag className="w-4 h-4 text-[#790D25] shrink-0" />
                            {isEditing ? (
                              <input
                                type="text"
                                autoFocus
                                value={editingCatName.val}
                                onChange={(e) => setEditingCatName({ ...editingCatName, val: e.target.value })}
                                className="px-2 py-1 text-xs border border-[#790D25] rounded-md font-semibold text-[#4B0718] w-full max-w-sm"
                              />
                            ) : (
                              <div>
                                <span className="text-xs font-bold text-[#4B0718]">{cat}</span>
                                <span className="text-[11px] text-stone-500 ml-2">({count} photos tagged)</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={handleSaveRenamedCategory}
                                  className="px-2.5 py-1 bg-emerald-600 text-white text-xs font-semibold rounded hover:bg-emerald-700"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => setEditingCatName(null)}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-200 text-xs rounded"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => setEditingCatName({ type: 'gallery', old: cat, val: cat })}
                                  className="p-1.5 text-stone-600 hover:text-[#790D25] hover:bg-stone-100 rounded"
                                  title="Rename Category"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete gallery category "${cat}"? Photos under it will be preserved.`)) {
                                      deleteGalleryCategory(cat);
                                    }
                                  }}
                                  className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded"
                                  title="Delete Category"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================ */}
            {/* 4. MANAGE SERVICES */}
            {/* ============================================================ */}
            {activeSection === 'services' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Services Catalog</h2>
                    <p className="text-xs text-stone-500">Manage offerings, dynamic categories, starting price, and inclusion checklists</p>
                  </div>

                  <button
                    onClick={handleOpenAddService}
                    className="px-4 py-2 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Service</span>
                  </button>
                </div>

                {/* Filter and Search Bar */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-grow w-full">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                      placeholder="Search services by title or description..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25]"
                    />
                  </div>

                  <select
                    value={serviceCategoryFilter}
                    onChange={(e) => setServiceCategoryFilter(e.target.value)}
                    className="w-full sm:w-56 px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="All">All Categories ({services.length})</option>
                    {serviceCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Services List */}
                <div className="divide-y divide-stone-200">
                  {filteredServices.map((srv) => (
                    <div key={srv.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={formatImageUrl(srv.imageUrl)}
                          alt={srv.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-stone-200"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8863B] bg-[#FFF9F0] px-2 py-0.5 rounded border border-[#B8863B]/30">
                              {srv.category}
                            </span>
                            {srv.startingPrice && (
                              <span className="text-xs font-semibold text-[#790D25]">
                                {srv.startingPrice}
                              </span>
                            )}
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                              srv.isPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                            }`}>
                              {srv.isPublished ? 'Published' : 'Draft / Hidden'}
                            </span>
                          </div>

                          <h4 className="font-serif font-bold text-sm text-[#4B0718]">{srv.title}</h4>
                          <p className="text-xs text-stone-600 line-clamp-2">{srv.description}</p>
                          {srv.inclusions && srv.inclusions.length > 0 && (
                            <p className="text-[11px] text-stone-400">
                              {srv.inclusions.length} Inclusions: {srv.inclusions.join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                        <button
                          onClick={() => updateService(srv.id, { isPublished: !srv.isPublished })}
                          className={`p-2 rounded-lg border text-xs font-semibold transition-colors ${
                            srv.isPublished 
                              ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-50' 
                              : 'border-stone-300 text-stone-600 hover:bg-stone-100'
                          }`}
                          title={srv.isPublished ? 'Unpublish' : 'Publish'}
                        >
                          {srv.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => handleOpenEditService(srv)}
                          className="p-2 border border-stone-300 hover:border-[#790D25] text-stone-700 hover:text-[#790D25] rounded-lg text-xs"
                          title="Edit Service"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`Delete service "${srv.title}"?`)) {
                              deleteService(srv.id);
                            }
                          }}
                          className="p-2 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg text-xs"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 5. MANAGE GALLERY */}
            {/* ============================================================ */}
            {activeSection === 'gallery' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Real Celebrations Gallery</h2>
                    <p className="text-xs text-stone-500">Curate photographs, categories, and homepage featured captures</p>
                  </div>

                  <button
                    onClick={handleOpenAddGallery}
                    className="px-4 py-2 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Upload Photograph</span>
                  </button>
                </div>

                {/* Filter tabs */}
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 text-xs">
                  <button
                    onClick={() => setGalleryCategoryFilter('All')}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      galleryCategoryFilter === 'All' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black'
                    }`}
                  >
                    All ({gallery.length})
                  </button>
                  {galleryCategories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setGalleryCategoryFilter(c)}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                        galleryCategoryFilter === c ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* Grid of gallery cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredGallery.map((item) => (
                    <div key={item.id} className="group relative rounded-xl overflow-hidden border border-stone-200 shadow-sm bg-white">
                      <div className="h-36 overflow-hidden bg-stone-100">
                        <img
                          src={formatImageUrl(item.imageUrl)}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-3 space-y-1">
                        <span className="text-[10px] uppercase font-bold text-[#B8863B]">{item.category}</span>
                        <p className="text-xs font-bold text-[#4B0718] truncate">{item.title}</p>
                        {item.description && (
                          <p className="text-[10px] text-stone-500 truncate">{item.description}</p>
                        )}
                      </div>

                      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenEditGallery(item)}
                          className="p-1.5 bg-black/70 hover:bg-[#790D25] text-white rounded-lg"
                          title="Edit"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete image "${item.title}"?`)) {
                              deleteGalleryItem(item.id);
                            }
                          }}
                          className="p-1.5 bg-rose-600/90 hover:bg-rose-700 text-white rounded-lg"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 6. MANAGE ENQUIRIES */}
            {/* ============================================================ */}
            {activeSection === 'enquiries' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Customer Enquiries & Bookings</h2>
                    <p className="text-xs text-stone-500">Track consultation requests, status transitions, and wedding briefs</p>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-grow w-full">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      placeholder="Search name, phone, email, service..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25]"
                    />
                  </div>

                  <select
                    value={enquiryStatusFilter}
                    onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                    className="w-full sm:w-44 px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="In Discussion">In Discussion</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Enquiries List */}
                <div className="divide-y divide-stone-200">
                  {filteredEnquiries.map((enq) => (
                    <div key={enq.id} className="py-4 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-[#4B0718]">{enq.name}</h4>
                            <span className="text-xs text-stone-400">· {enq.phone} · {enq.email}</span>
                          </div>
                          <span className="text-xs font-semibold text-[#790D25]">{enq.service}</span>
                          <span className="text-xs text-stone-500"> ({enq.eventType})</span>
                        </div>

                        {/* Status Select */}
                        <div className="flex items-center gap-2">
                          <select
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as any)}
                            className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-stone-300 bg-white"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="In Discussion">In Discussion</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>

                          <button
                            onClick={() => {
                              if (confirm(`Delete enquiry from ${enq.name}?`)) {
                                deleteEnquiry(enq.id);
                              }
                            }}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-stone-600 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                        <p><strong>Date:</strong> {enq.eventDate}</p>
                        <p><strong>Location:</strong> {enq.location}</p>
                        <p><strong>Budget:</strong> {enq.budget}</p>
                        <p><strong>Submitted:</strong> {new Date(enq.createdAt).toLocaleDateString()}</p>
                      </div>

                      {enq.message && (
                        <p className="text-xs text-stone-600 italic bg-[#FFF9F0] p-2.5 rounded-lg border border-[#B8863B]/20">
                          "Message: {enq.message}"
                        </p>
                      )}

                      {/* Admin Note Box */}
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          defaultValue={enq.adminNotes || ''}
                          onBlur={(e) => updateEnquiryStatus(enq.id, enq.status, e.target.value)}
                          placeholder="Add private notes (e.g. Sent catalogue on WhatsApp, advance token received)..."
                          className="flex-grow px-3 py-1.5 text-xs border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-[#790D25]"
                        />
                        <span className="text-[10px] text-stone-400">Autosaves</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 7. MANAGE REVIEWS */}
            {/* ============================================================ */}
            {activeSection === 'reviews' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Customer Reviews & Moderation</h2>
                    <p className="text-xs text-stone-500">Verify user submissions or add new authentic client testimonials</p>
                  </div>

                  <button
                    onClick={handleOpenAddReview}
                    className="px-4 py-2 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Review</span>
                  </button>
                </div>

                <div className="divide-y divide-stone-200">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="py-4 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-[#4B0718]">{rev.customerName}</h4>
                            <div className="flex items-center text-[#B8863B]">
                              {[...Array(rev.rating)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-[#B8863B]" />
                              ))}
                            </div>
                          </div>
                          {rev.eventContext && (
                            <p className="text-xs text-[#B8863B] font-medium">{rev.eventContext}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                            rev.status === 'approved' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : rev.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {rev.status}
                          </span>

                          {rev.status !== 'approved' && (
                            <button
                              onClick={() => updateReviewStatus(rev.id, 'approved')}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>
                          )}

                          {rev.status !== 'rejected' && (
                            <button
                              onClick={() => updateReviewStatus(rev.id, 'rejected')}
                              className="px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-semibold rounded"
                            >
                              Reject
                            </button>
                          )}

                          <button
                            onClick={() => handleOpenEditReview(rev)}
                            className="p-1 text-stone-600 hover:text-[#790D25] rounded"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              if (confirm('Delete this review?')) deleteReview(rev.id);
                            }}
                            className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-stone-700 bg-[#FFF9F0] p-3 rounded-xl border border-stone-200 italic">
                        "{rev.reviewText}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 8. MANAGE USERS */}
            {/* ============================================================ */}
            {activeSection === 'users' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Registered Patrons & Roles</h2>
                    <p className="text-xs text-stone-500">Manage user account statuses (Active / Suspended) and administrator privileges</p>
                  </div>
                </div>

                <div className="relative w-full">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search by patron name, email, or phone number..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25]"
                  />
                </div>

                {filteredUsers.length === 0 ? (
                  <div className="p-8 text-center bg-[#FFF9F0] rounded-2xl border border-[#B8863B]/20">
                    <p className="text-xs text-stone-600">No registered patron accounts found matching your query.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-stone-200">
                    {filteredUsers.map((u) => (
                      <div key={u.uid} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-[#4B0718]">{u.fullName}</h4>
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                              u.role === 'admin' ? 'bg-[#790D25] text-white' : 'bg-stone-100 text-stone-700'
                            }`}>
                              {u.role}
                            </span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                              u.accountStatus === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {u.accountStatus}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 mt-0.5">
                            {u.email} · Phone: {u.phone || 'N/A'} · Joined: {new Date(u.createdAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateUserStatus(u.uid, u.accountStatus === 'active' ? 'suspended' : 'active')}
                            className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-colors ${
                              u.accountStatus === 'active'
                                ? 'border-rose-300 text-rose-700 hover:bg-rose-50'
                                : 'border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                            }`}
                          >
                            {u.accountStatus === 'active' ? 'Suspend Account' : 'Activate Account'}
                          </button>

                          {u.email !== currentUser.email && (
                            <button
                              onClick={() => updateUserRole(u.uid, u.role === 'admin' ? 'user' : 'admin')}
                              className="px-3 py-1 text-xs font-semibold rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-700"
                            >
                              Make {u.role === 'admin' ? 'User' : 'Admin'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* 9. SETTINGS, SOCIAL MEDIA & MAPS */}
            {/* ============================================================ */}
            {activeSection === 'settings' && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Global Settings, Social & Maps</h2>
                    <p className="text-xs text-stone-500">Configure branding, contact numbers, Google Maps embed, and all social channels</p>
                  </div>

                  {settingsSaved && (
                    <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded border border-emerald-200 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Settings Saved!</span>
                    </span>
                  )}
                </div>

                {/* 1. Brand Identity */}
                <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <h3 className="font-serif text-base font-bold text-[#4B0718]">Brand Identity</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Brand Name</label>
                      <input
                        type="text"
                        value={settingsForm.brandName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hindi Brand Name</label>
                      <input
                        type="text"
                        value={settingsForm.hindiName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, hindiName: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Primary Tagline</label>
                      <input
                        type="text"
                        value={settingsForm.primaryTagline}
                        onChange={(e) => setSettingsForm({ ...settingsForm, primaryTagline: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Secondary Tagline</label>
                      <input
                        type="text"
                        value={settingsForm.secondaryTagline}
                        onChange={(e) => setSettingsForm({ ...settingsForm, secondaryTagline: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-hindi"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Contact Coordinates */}
                <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <h3 className="font-serif text-base font-bold text-[#4B0718]">Contact Coordinates</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={settingsForm.phone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">WhatsApp Number (with country code)</label>
                      <input
                        type="text"
                        value={settingsForm.whatsapp}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Email Address</label>
                      <input
                        type="email"
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Business Studio Address</label>
                      <input
                        type="text"
                        value={settingsForm.businessAddress}
                        onChange={(e) => setSettingsForm({ ...settingsForm, businessAddress: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">City / Region Label</label>
                      <input
                        type="text"
                        value={settingsForm.cityState || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, cityState: e.target.value })}
                        placeholder="e.g. Jaipur, Rajasthan & Delhi NCR"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">Consultation Working Hours</label>
                    <input
                      type="text"
                      value={settingsForm.consultationHours || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, consultationHours: e.target.value })}
                      placeholder="e.g. Monday – Sunday: 9:30 AM – 8:30 PM (IST)"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                    />
                  </div>
                </div>

                {/* 3. Google Maps Location */}
                <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#4B0718]">Google Maps Location & Embed</h3>
                      <p className="text-xs text-stone-500">Update your showroom/studio location embed displayed in the footer and contact page</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">Google Maps Embed URL (iframe src)</label>
                    <input
                      type="text"
                      value={settingsForm.mapEmbedUrl}
                      onChange={(e) => setSettingsForm({ ...settingsForm, mapEmbedUrl: e.target.value })}
                      placeholder="https://www.google.com/maps/embed?pb=..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-mono"
                    />
                    <p className="text-[11px] text-stone-500 mt-1">
                      Tip: On Google Maps, search your address → click <strong>Share</strong> → click <strong>Embed a map</strong> → copy only the URL inside <code>src="..."</code>.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">Direct Google Maps Directions Link (Optional)</label>
                    <input
                      type="text"
                      value={settingsForm.mapDirectionsUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, mapDirectionsUrl: e.target.value })}
                      placeholder="https://maps.google.com/?q=..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                    />
                  </div>

                  {/* Live Interactive Map Tester */}
                  {settingsForm.mapEmbedUrl && (
                    <div className="pt-2 space-y-1">
                      <span className="text-xs font-bold text-[#4B0718]">Live Map Embed Preview:</span>
                      <div className="h-44 w-full rounded-xl overflow-hidden border border-[#B8863B]/40 bg-stone-100">
                        <iframe
                          title="Live Map Tester"
                          src={settingsForm.mapEmbedUrl}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen={false}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. Social Media Channels */}
                <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-4">
                  <h3 className="font-serif text-base font-bold text-[#4B0718]">Social Media Profiles & Channels</h3>
                  <p className="text-xs text-stone-500">All links entered here automatically display icons across the footer, contact page, and header</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Instagram URL</label>
                      <input
                        type="url"
                        value={settingsForm.instagramUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                        placeholder="https://instagram.com/yourhandle"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Facebook URL</label>
                      <input
                        type="url"
                        value={settingsForm.facebookUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })}
                        placeholder="https://facebook.com/yourpage"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">YouTube Channel URL</label>
                      <input
                        type="url"
                        value={settingsForm.youtubeUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                        placeholder="https://youtube.com/@yourchannel"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Pinterest URL</label>
                      <input
                        type="url"
                        value={settingsForm.pinterestUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, pinterestUrl: e.target.value })}
                        placeholder="https://pinterest.com/yourprofile"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">Twitter / X URL</label>
                      <input
                        type="url"
                        value={settingsForm.twitterUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, twitterUrl: e.target.value })}
                        placeholder="https://x.com/yourhandle"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4B0718] mb-1">LinkedIn Profile / Company URL</label>
                      <input
                        type="url"
                        value={settingsForm.linkedinUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })}
                        placeholder="https://linkedin.com/company/yourcompany"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* 5. Google Sheets Integration */}
                <div className="p-5 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 space-y-3">
                  <h3 className="font-serif text-base font-bold text-[#4B0718]">Google Sheets Automation</h3>
                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Google Apps Script Webhook URL (for auto-syncing enquiries to Google Sheets)
                    </label>
                    <input
                      type="url"
                      value={settingsForm.googleSheetsWebhookUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, googleSheetsWebhookUrl: e.target.value })}
                      placeholder="https://script.google.com/macros/s/.../exec"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-mono"
                    />
                    <p className="text-[11px] text-stone-500 mt-1">
                      See the "Google Apps Script" tab on the left sidebar for the 1-click deployment script.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase rounded-lg shadow-md transition-colors"
                  >
                    Save All Settings & Social Media
                  </button>
                </div>
              </form>
            )}

            {/* ============================================================ */}
            {/* 10. GOOGLE APPS SCRIPT HELPER */}
            {/* ============================================================ */}
            {activeSection === 'appsscript' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#4B0718]">Google Sheets Integration</h2>
                    <p className="text-xs text-stone-500">Automate Contact Enquiries and Newsletter syncing into Google Sheets</p>
                  </div>

                  <button
                    onClick={handleCopyAppsScript}
                    className="px-4 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedCode ? 'Copied to Clipboard!' : 'Copy Code.gs'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#F7EBDD]/60 border border-[#B8863B]/30 text-xs text-[#4B0718] space-y-2">
                  <h4 className="font-bold">Deployment Walkthrough in 4 Steps:</h4>
                  <ol className="list-decimal pl-4 space-y-1 text-stone-700">
                    <li>Create a new Google Sheet at <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#790D25]">sheets.new</a>.</li>
                    <li>Click <strong>Extensions</strong> → <strong>Apps Script</strong>.</li>
                    <li>Paste the code below, replacing the default empty function.</li>
                    <li>Click <strong>Deploy</strong> → <strong>New deployment</strong> → Select type: <strong>Web app</strong> → Execute as: <strong>Me</strong> → Who has access: <strong>Anyone</strong>.</li>
                    <li>Copy your resulting Web App URL and paste it into the Website Settings tab!</li>
                  </ol>
                </div>

                <pre className="p-4 bg-stone-900 text-amber-200 text-xs rounded-xl overflow-x-auto font-mono max-h-96">
{`/**
 * REETTI RIWAAJ - GOOGLE APPS SCRIPT WEBHOOK
 * Deploy as Web App -> Execute as Me -> Anyone has access
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    var data = JSON.parse(e.postData.contents);
    var action = data.action || "enquiry";
    var sheet = SpreadsheetApp.getActiveSpreadsheet();

    if (action === "newsletter") {
      var newsSheet = sheet.getSheetByName("Newsletter") || sheet.insertSheet("Newsletter");
      if (newsSheet.getLastRow() === 0) {
        newsSheet.appendRow(["Timestamp", "Email", "Subscription Status"]);
      }
      newsSheet.appendRow([new Date().toISOString(), data.email, "Active"]);
      return ContentService.createTextOutput(JSON.stringify({ status: "success" })).setMimeType(ContentService.MimeType.JSON);
    }

    var enquirySheet = sheet.getSheetByName("Contact Enquiries") || sheet.insertSheet("Contact Enquiries");
    if (enquirySheet.getLastRow() === 0) {
      enquirySheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Event Type", "Service", "Event Date", "Location", "Budget", "Message"]);
    }
    enquirySheet.appendRow([
      new Date().toISOString(), data.name, data.email, data.phone, data.eventType,
      data.service, data.eventDate, data.location, data.budget, data.message
    ]);
    return ContentService.createTextOutput(JSON.stringify({ status: "success" })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`}
                </pre>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* ============================================================ */}
      {/* MODAL 1: SERVICE ADD / EDIT MODAL */}
      {/* ============================================================ */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
              <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                {editingService ? 'Edit Service Details' : 'Add New Wedding Service'}
              </h3>
              <button
                type="button"
                onClick={() => setServiceModalOpen(false)}
                className="p-1 text-stone-400 hover:text-black rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  placeholder="e.g. Saree & Trousseau Velvet Platters"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Select Category</label>
                  <select
                    value={serviceForm.category}
                    onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    {serviceCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Or Create New Category on the fly</label>
                  <input
                    type="text"
                    value={newCustomCategoryInput}
                    onChange={(e) => setNewCustomCategoryInput(e.target.value)}
                    placeholder="Type new category..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Starting Price Indicator</label>
                <input
                  type="text"
                  value={serviceForm.startingPrice}
                  onChange={(e) => setServiceForm({ ...serviceForm, startingPrice: e.target.value })}
                  placeholder="e.g. ₹1,499 per platter or ₹14,999 onwards"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <DriveImageInput
                label="Service Photograph (Google Drive Link or Image URL)"
                required
                value={serviceForm.imageUrl}
                onChange={(newUrl) => setServiceForm({ ...serviceForm, imageUrl: newUrl })}
                placeholder="Paste Google Drive share link, web URL, or /images/... path"
                helpText="Tip: You can paste any Google Drive sharing link; it will automatically convert to a direct image stream."
                aspectRatio="video"
              />

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Service Description</label>
                <textarea
                  rows={3}
                  required
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              {/* Inclusions Checklist Builder */}
              <div className="p-3.5 rounded-xl bg-[#FFF9F0] border border-[#B8863B]/20 space-y-2">
                <label className="block text-xs font-bold text-[#4B0718]">Package Inclusions / Features</label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newInclusionText}
                    onChange={(e) => setNewInclusionText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddInclusion();
                      }
                    }}
                    placeholder="Add bullet item (e.g. Handcrafted deep velvet base)..."
                    className="flex-grow px-3 py-1.5 text-xs rounded-lg border border-stone-300 bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddInclusion}
                    className="px-3 py-1.5 bg-[#790D25] text-white text-xs font-semibold rounded-lg hover:bg-[#4B0718]"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1.5 pt-1">
                  {serviceForm.inclusions.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-white px-2.5 py-1 rounded-md border border-stone-200">
                      <span className="text-stone-700">✓ {item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveInclusion(i)}
                        className="text-rose-600 hover:text-rose-800 p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <input
                  id="srv-pub"
                  type="checkbox"
                  checked={serviceForm.isPublished}
                  onChange={(e) => setServiceForm({ ...serviceForm, isPublished: e.target.checked })}
                  className="w-4 h-4 accent-[#790D25]"
                />
                <label htmlFor="srv-pub" className="ml-2 text-xs font-semibold text-stone-700">
                  Publish on live website
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  {editingService ? 'Update Service' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: GALLERY ADD / EDIT MODAL */}
      {/* ============================================================ */}
      {galleryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
              <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                {editingGalleryItem ? 'Edit Gallery Photograph' : 'Add Photograph to Gallery'}
              </h3>
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="p-1 text-stone-400 hover:text-black rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGalleryItem} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Image Title</label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="e.g. Terrace Haldi Flower Backdrop"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Select Category</label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    {galleryCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Or New Category</label>
                  <input
                    type="text"
                    value={newCustomCategoryInput}
                    onChange={(e) => setNewCustomCategoryInput(e.target.value)}
                    placeholder="New category..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <DriveImageInput
                label="Gallery Photograph (Google Drive Link or Image URL)"
                required
                value={galleryForm.imageUrl}
                onChange={(newUrl) => setGalleryForm({ ...galleryForm, imageUrl: newUrl })}
                placeholder="Paste Google Drive share link, web URL, or /images/... path"
                helpText="Tip: You can paste any Google Drive sharing link; it will automatically convert to a direct image stream."
                aspectRatio="square"
              />

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Description (Optional)</label>
                <input
                  type="text"
                  value={galleryForm.description}
                  onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                  placeholder="e.g. Shot at intimate home terrace in Jaipur"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="flex items-center">
                <input
                  id="gal-feat"
                  type="checkbox"
                  checked={galleryForm.featured}
                  onChange={(e) => setGalleryForm({ ...galleryForm, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#790D25]"
                />
                <label htmlFor="gal-feat" className="ml-2 text-xs font-medium text-stone-700">
                  Feature in homepage gallery preview
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  {editingGalleryItem ? 'Update Photo' : 'Add Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 3: REVIEW ADD / EDIT MODAL */}
      {/* ============================================================ */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
              <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                {editingReview ? 'Edit Client Review' : 'Add Verified Client Review'}
              </h3>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="p-1 text-stone-400 hover:text-black rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReview} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Customer / Couple Name</label>
                <input
                  type="text"
                  required
                  value={reviewForm.customerName}
                  onChange={(e) => setReviewForm({ ...reviewForm, customerName: e.target.value })}
                  placeholder="e.g. Ananya & Kabir Sharma"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Event Context / Celebration</label>
                <input
                  type="text"
                  value={reviewForm.eventContext}
                  onChange={(e) => setReviewForm({ ...reviewForm, eventContext: e.target.value })}
                  placeholder="e.g. Home Haldi & Mehendi Celebration"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Star Rating (1 to 5)</label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    <option value={2}>⭐⭐ (2 Stars)</option>
                    <option value={1}>⭐ (1 Star)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Approval Status</label>
                  <select
                    value={reviewForm.status}
                    onChange={(e) => setReviewForm({ ...reviewForm, status: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                  >
                    <option value="approved">Approved (Live on Site)</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Review Feedback Message</label>
                <textarea
                  rows={4}
                  required
                  value={reviewForm.reviewText}
                  onChange={(e) => setReviewForm({ ...reviewForm, reviewText: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 4: FEATURE CARD MODAL (WHY CHOOSE US) */}
      {/* ============================================================ */}
      {featureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-[#4B0718] mb-4">
              {editingFeatureIndex !== null ? 'Edit Feature Card' : 'Add Feature Card'}
            </h3>

            <form onSubmit={handleSaveFeature} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Feature Title</label>
                <input
                  type="text"
                  required
                  value={featureForm.title}
                  onChange={(e) => setFeatureForm({ ...featureForm, title: e.target.value })}
                  placeholder="e.g. Affordable Luxury"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Icon Style</label>
                <select
                  value={featureForm.icon}
                  onChange={(e) => setFeatureForm({ ...featureForm, icon: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white"
                >
                  <option value="Crown">Crown (Royal Heritage)</option>
                  <option value="Sparkles">Sparkles (Aesthetics & Radiance)</option>
                  <option value="Palette">Palette (Custom Color Themes)</option>
                  <option value="Heart">Heart (Love & Intimate Family)</option>
                  <option value="Clock">Clock (Punctual On-Time Setup)</option>
                  <option value="CheckCircle">CheckCircle (Quality Verified)</option>
                  <option value="Star">Star (Excellence)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={featureForm.description}
                  onChange={(e) => setFeatureForm({ ...featureForm, description: e.target.value })}
                  placeholder="Explain why families choose your celebration services..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFeatureModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  Save Feature
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 5: TIMELINE STEP MODAL (ABOUT PAGE) */}
      {/* ============================================================ */}
      {timelineModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-[#4B0718] mb-4">
              {editingTimelineIndex !== null ? 'Edit Journey Milestone' : 'Add Journey Milestone'}
            </h3>

            <form onSubmit={handleSaveTimeline} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Step Number</label>
                  <input
                    type="text"
                    required
                    value={timelineForm.step}
                    onChange={(e) => setTimelineForm({ ...timelineForm, step: e.target.value })}
                    placeholder="01"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Emoji / Icon Symbol</label>
                  <input
                    type="text"
                    required
                    value={timelineForm.icon}
                    onChange={(e) => setTimelineForm({ ...timelineForm, icon: e.target.value })}
                    placeholder="💍 or 🌼"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Step Title</label>
                <input
                  type="text"
                  required
                  value={timelineForm.title}
                  onChange={(e) => setTimelineForm({ ...timelineForm, title: e.target.value })}
                  placeholder="e.g. Vibrant Haldi & Genda Phool"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Step Description</label>
                <textarea
                  rows={3}
                  required
                  value={timelineForm.desc}
                  onChange={(e) => setTimelineForm({ ...timelineForm, desc: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTimelineModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 6: TEAM MEMBER MODAL (ABOUT PAGE) */}
      {/* ============================================================ */}
      {teamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 md:p-8 border border-[#B8863B]/40 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif text-lg font-bold text-[#4B0718] mb-4">
              {editingTeamIndex !== null ? 'Edit Team Pillar' : 'Add Team Pillar'}
            </h3>

            <form onSubmit={handleSaveTeam} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={teamForm.name}
                    onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Short Role (e.g. Founder, Manager)</label>
                  <input
                    type="text"
                    required
                    value={teamForm.role}
                    onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Designation Title</label>
                  <input
                    type="text"
                    required
                    value={teamForm.title}
                    onChange={(e) => setTeamForm({ ...teamForm, title: e.target.value })}
                    placeholder="Founder & Creative Director"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">Hindi Role Label</label>
                  <input
                    type="text"
                    value={teamForm.hindiRole}
                    onChange={(e) => setTeamForm({ ...teamForm, hindiRole: e.target.value })}
                    placeholder="संस्थापक एवं क्रिएटिव डायरेक्टर"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 font-hindi"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Personal Motto / Quote</label>
                <input
                  type="text"
                  value={teamForm.quote}
                  onChange={(e) => setTeamForm({ ...teamForm, quote: e.target.value })}
                  placeholder="“Bringing royal banquet aesthetics into homes.”"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Detailed Bio</label>
                <textarea
                  rows={3}
                  required
                  value={teamForm.bio}
                  onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">Core Expertise (Comma-separated)</label>
                <input
                  type="text"
                  value={teamSkillsInput}
                  onChange={(e) => setTeamSkillsInput(e.target.value)}
                  placeholder="e.g. Bespoke Trousseau Design, Creative Styling, Floral Artistry"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTeamModalOpen(false)}
                  className="px-4 py-2 text-xs text-stone-600 rounded-lg hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#4B0718]"
                >
                  Save Pillar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
