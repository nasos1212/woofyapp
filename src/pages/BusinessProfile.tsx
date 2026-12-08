import { useState, useEffect, type AnchorHTMLAttributes, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useNavigate, Link, Navigate, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MapPin, Globe, Star, Clock, Tag, Send, Pencil, ArrowLeft } from "lucide-react";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/SocialIcons";
import { ensureHttps, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { BusinessEditDialog } from "@/components/BusinessEditDialog";
import OfferDetailDialog, { type OfferWithDetails } from "@/components/OfferDetailDialog";

import Breadcrumbs from "@/components/Breadcrumbs";
import DogLoader from "@/components/DogLoader";
import { useAnalyticsTracking } from "@/hooks/useAnalyticsTracking";

type PreviewSafeLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  preview: boolean;
  children: ReactNode;
};

const PreviewSafeLink = ({ preview, children, ...props }: PreviewSafeLinkProps) => {
  if (preview) {
    return (
      <span className={props.className} aria-disabled="true">
        {children}
      </span>
    );
  }

  return <a {...props}>{children}</a>;
};

interface Business {
  id: string;
  user_id?: string; // Only available for owners
  business_name: string;
  description: string | null;
  category: string;
  phone?: string | null; // Only available for owners
  email?: string; // Only available for owners
  address: string | null;
  city: string | null;
  website: string | null;
  logo_url: string | null;
  google_maps_url: string | null;
  instagram_url?: string | null;
  facebook_url?: string | null;
  tiktok_url?: string | null;
}

interface Offer {
  id: string;
  title: string;
  description: string | null;
  discount_type: string;
  discount_value: number | null;
  terms: string | null;
  pet_type: 'dog' | 'cat' | null;
  redemption_scope?: 'per_member' | 'per_pet' | null;
  redemption_frequency?: 'one_time' | 'daily' | 'weekly' | 'monthly' | 'unlimited' | null;
  valid_from?: string | null;
  valid_until?: string | null;
  is_limited_time?: boolean | null;
  limited_time_label?: string | null;
  valid_days?: number[] | null;
  valid_hours_start?: string | null;
  valid_hours_end?: string | null;
}


interface Review {
  id: string;
  user_id: string;
  rating: number;
  review_text: string | null;
  created_at: string;
  user_name?: string;
}

interface Photo {
  id: string;
  photo_url: string;
  caption: string | null;
}

interface BusinessLocation {
  id: string;
  city: string;
  address: string | null;
  phone: string | null;
  google_maps_url: string | null;
}

interface BusinessHour {
  id: string;
  day_of_week: number;
  is_closed: boolean;
  open_time: string | null;
  close_time: string | null;
}

// Use translated category labels via hook
import { useBusinessCategoryLabel } from "@/hooks/useBusinessCategoryLabel";

export default function BusinessProfile() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const { trackBusinessView, trackSocialClick, trackContactClick } = useAnalyticsTracking();
  const { label: getCategoryLabel } = useBusinessCategoryLabel();
  const [business, setBusiness] = useState<Business | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<OfferWithDetails | null>(null);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [locations, setLocations] = useState<BusinessLocation[]>([]);
  const [businessHours, setBusinessHours] = useState<BusinessHour[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState("");
  const [existingReview, setExistingReview] = useState<Review | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  
  // Check if in preview mode (business owner viewing as member)
  const isPreviewMode = searchParams.get("preview") === "true";
  const isOwner = user && business?.user_id === user.id;
  // In preview mode, hide all owner-specific actions
  const showOwnerActions = isOwner && !isPreviewMode;

  // Track business view when data is loaded
  useEffect(() => {
    if (business && id && !isOwner && !isPreviewMode) {
      trackBusinessView(id, business.business_name);
    }
  }, [business, id, isOwner, isPreviewMode, trackBusinessView]);

  useEffect(() => {
    if (!authLoading && user && id) {
      fetchBusinessData();
    }
  }, [id, user, authLoading]);

  const fetchBusinessData = async () => {
    if (authLoading || !user) return;
    try {
      // First try to fetch from businesses_public view (safe for public access)
      // This excludes sensitive data like email, phone, user_id
      let businessData: Business | null = null;
      
      // If user is logged in, check if they're the owner or admin first
      if (user) {
        // Check if owner
        const { data: ownerCheck } = await supabase
          .from("businesses")
          .select("id, user_id, business_name, description, category, categories, phone, email, address, city, website, logo_url, google_maps_url, instagram_url, facebook_url, tiktok_url, verification_status, verified_at, created_at, updated_at")
          .eq("id", id)
          .eq("user_id", user.id)
          .maybeSingle();
        
        if (ownerCheck) {
          businessData = ownerCheck;
        } else {
          // Check if admin - admins can view all businesses including pending
          const { data: isAdmin } = await supabase.rpc("has_role", {
            _user_id: user.id,
            _role: "admin",
          });
          
          if (isAdmin) {
            const { data: adminCheck } = await supabase
              .from("businesses")
              .select("id, user_id, business_name, description, category, categories, phone, email, address, city, website, logo_url, google_maps_url, instagram_url, facebook_url, tiktok_url")
              .eq("id", id)
              .maybeSingle();
            
            if (adminCheck) {
              businessData = adminCheck;
            }
          }
        }
      }
      
      // If not owner/admin or not logged in, use the public view
      if (!businessData) {
        const { data: publicData, error: publicError } = await supabase
          .from("businesses_public")
          .select("*")
          .eq("id", id)
          .single();
        
        if (publicError) throw publicError;
        businessData = publicData;
      }
      
      setBusiness(businessData);

      // Fetch active offers
      const { data: offersData } = await supabase
        .from("offers")
        .select("*")
        .eq("business_id", id)
        .eq("is_active", true)
        .or(`valid_until.is.null,valid_until.gte.${new Date().toISOString()}`);

      setOffers((offersData as Offer[]) || []);

      // Fetch reviews with user profiles
      const { data: reviewsData } = await supabase
        .from("business_reviews")
        .select("*")
        .eq("business_id", id)
        .order("created_at", { ascending: false });

      if (reviewsData) {
        // Get user profiles for reviews
        const userIds = reviewsData.map(r => r.user_id);
        const { data: profiles } = await supabase
          .from("profiles_limited")
          .select("user_id, full_name")
          .in("user_id", userIds);

        const profileMap = new Map(profiles?.map(p => [p.user_id, p.full_name]) || []);
        
        const reviewsWithNames = reviewsData.map(review => ({
          ...review,
          user_name: profileMap.get(review.user_id) || t("businessProfile.anonymous")
        }));
        
        setReviews(reviewsWithNames);

        // Check if current user has a review
        if (user) {
          const userExistingReview = reviewsData.find(r => r.user_id === user.id);
          if (userExistingReview) {
            setExistingReview(userExistingReview);
            setUserRating(userExistingReview.rating);
            setUserReview(userExistingReview.review_text || "");
          }
        }
      }

      // Fetch photos
      const { data: photosData } = await supabase
        .from("business_photos")
        .select("*")
        .eq("business_id", id)
        .order("display_order", { ascending: true });

      setPhotos(photosData || []);

      // Fetch locations
      const { data: locationsData } = await supabase
        .from("business_locations")
        .select("*")
        .eq("business_id", id)
        .order("display_order", { ascending: true });

      setLocations(locationsData || []);

      // Fetch business hours
      const { data: hoursData } = await supabase
        .from("business_hours")
        .select("*")
        .eq("business_id", id)
        .order("day_of_week", { ascending: true });

      setBusinessHours(hoursData || []);

    } catch (error) {
      console.error("Error fetching business:", error);
      toast.error(t("businessProfile.toastLoadFailed"));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!user) {
      toast.error(t("businessProfile.toastLoginToReview"));
      return;
    }

    if (userRating === 0) {
      toast.error(t("businessProfile.toastSelectRating"));
      return;
    }

    setSubmitting(true);
    try {
      if (existingReview) {
        // Update existing review
        const { error } = await supabase
          .from("business_reviews")
          .update({
            rating: userRating,
            review_text: userReview || null
          })
          .eq("id", existingReview.id);

        if (error) throw error;
        toast.success(t("businessProfile.toastReviewUpdated"));
      } else {
        // Create new review
        const { error } = await supabase
          .from("business_reviews")
          .insert({
            business_id: id,
            user_id: user.id,
            rating: userRating,
            review_text: userReview || null
          });

        if (error) throw error;
        toast.success(t("businessProfile.toastReviewSubmitted"));
      }

      fetchBusinessData();
    } catch (error) {
      console.error("Error submitting review:", error);
      toast.error(t("businessProfile.toastReviewFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  const formatDiscount = (offer: Offer) => {
    if (offer.discount_type === "percentage") {
      return t("businessProfile.discountOffPercent", { value: offer.discount_value });
    } else if (offer.discount_type === "fixed") {
      return t("businessProfile.discountOffFixed", { value: offer.discount_value });
    }
    return offer.discount_type;
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  if (!authLoading && !user) {
    return <Navigate to="/auth" replace />;
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <DogLoader size="lg" />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">{t("businessProfile.notFound")}</h2>
          <button 
            onClick={() => navigate(-1)} 
            className="text-primary hover:underline"
          >
            {t("businessProfile.notFoundBack")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{business.business_name} | {t("businessProfile.pageTitleSuffix")}</title>
        <meta name="description" content={business.description || t("businessProfile.metaDescription", { name: business.business_name })} />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Preview Mode Banner */}
        {isPreviewMode && (
          <div className="bg-primary text-primary-foreground py-3 px-4 text-center pt-[calc(0.75rem+env(safe-area-inset-top))]">
            <p className="text-sm font-medium">
              {t("businessProfile.previewBanner")}
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              className="mt-2"
              onClick={() => navigate("/business")}
            >
              {t("businessProfile.exitPreview")}
            </Button>
          </div>
        )}

        <div className={`max-w-4xl mx-auto px-4 py-8 ${!isPreviewMode ? 'pt-[calc(2rem+env(safe-area-inset-top))]' : ''}`}>
          {!isPreviewMode && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="mb-4 gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t("businessProfile.goBack")}
            </Button>
          )}


          {/* Business Header */}
          <div className="bg-card rounded-2xl border border-border p-6 mb-6">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Logo */}
              <div className="w-24 h-24 bg-muted rounded-xl flex items-center justify-center shrink-0">
                {business.logo_url ? (
                  <img 
                    src={business.logo_url} 
                    alt={business.business_name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <span className="text-3xl font-bold text-muted-foreground">
                    {business.business_name.charAt(0)}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-1">
                      {business.business_name}
                    </h1>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {((business as any).categories && (business as any).categories.length > 0
                        ? (business as any).categories
                        : [business.category]
                      ).map((cat: string) => (
                        <Badge key={cat} variant="secondary">
                          {getCategoryLabel(cat)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Edit button for owner - hidden in preview mode */}
                    {showOwnerActions && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowEditDialog(true)}
                        className="gap-2"
                      >
                        <Pencil className="w-4 h-4" />
                        {t("businessProfile.editProfile")}
                      </Button>
                    )}
                  
                    {/* Rating */}
                    {reviews.length > 0 && (
                      <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
                        <Star className="w-4 h-4 text-primary fill-primary" />
                        <span className="font-semibold text-foreground">
                          {averageRating.toFixed(1)}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {t("businessProfile.reviews", { count: reviews.length })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {business.description && (
                  <p className="text-muted-foreground mb-4">{business.description}</p>
                )}

                {/* Contact Info */}
                <div className="flex flex-wrap gap-3">
                  {business.phone && (
                    <PreviewSafeLink preview={isPreviewMode}
                      href={`tel:${business.phone}`}
                      onClick={() => trackContactClick(business.id, business.business_name, "phone")}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                    >
                      <Phone className="w-4 h-4" />
                      {business.phone}
                    </PreviewSafeLink>
                  )}
                  {locations
                    .filter((loc) => loc.phone && loc.phone !== business.phone)
                    .map((loc) => (
                      <PreviewSafeLink preview={isPreviewMode}
                        key={loc.id}
                        href={`tel:${loc.phone}`}
                        onClick={() => trackContactClick(business.id, business.business_name, "phone")}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-primary/90 text-primary-foreground rounded-lg hover:bg-primary/80 transition-colors text-sm font-medium"
                      >
                        <Phone className="w-4 h-4" />
                        {loc.phone} <span className="text-primary-foreground/70 text-xs">({loc.city})</span>
                      </PreviewSafeLink>
                    ))}
                  
                  {business.website && (
                    <PreviewSafeLink preview={isPreviewMode}
                      href={ensureHttps(business.website)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialClick(business.id, business.business_name, "website")}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors text-sm font-medium"
                    >
                      <Globe className="w-4 h-4" />
                      {t("businessProfile.websiteBtn")}
                    </PreviewSafeLink>
                  )}
                  {business.instagram_url && (
                    <PreviewSafeLink preview={isPreviewMode}
                      href={ensureHttps(business.instagram_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialClick(business.id, business.business_name, "instagram")}
                      className="inline-flex items-center justify-center w-10 h-10 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      <InstagramIcon className="w-5 h-5" />
                    </PreviewSafeLink>
                  )}
                  {business.facebook_url && (
                    <PreviewSafeLink preview={isPreviewMode}
                      href={ensureHttps(business.facebook_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialClick(business.id, business.business_name, "facebook")}
                      className="inline-flex items-center justify-center w-10 h-10 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      <FacebookIcon className="w-5 h-5" />
                    </PreviewSafeLink>
                  )}
                  {business.tiktok_url && (
                    <PreviewSafeLink preview={isPreviewMode}
                      href={ensureHttps(business.tiktok_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialClick(business.id, business.business_name, "tiktok")}
                      className="inline-flex items-center justify-center w-10 h-10 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      <TikTokIcon className="w-5 h-5" />
                    </PreviewSafeLink>
                  )}
                </div>

                {/* Primary Address */}
                {(business.address || business.city) && locations.length === 0 && (
                  <p className="text-sm text-muted-foreground mt-3 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {[business.address, business.city].filter(Boolean).join(", ")}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Store Locations */}
          {locations.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {t("businessProfile.storeLocations")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {locations.map((location) => (
                    <div 
                      key={location.id}
                      className="p-4 bg-muted/50 rounded-xl border border-border"
                    >
                      <h3 className="font-semibold text-foreground mb-2">{location.city}</h3>
                      
                      {location.address && (
                        <p className="text-sm text-muted-foreground mb-2">
                          {location.address}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap gap-2 mt-3">
                        {location.phone && (
                          <PreviewSafeLink preview={isPreviewMode}
                            href={`tel:${location.phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                            onClick={() => trackContactClick(business.id, business.business_name, "phone")}
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {location.phone}
                          </PreviewSafeLink>
                        )}
                        
                        {location.google_maps_url && (
                          <PreviewSafeLink preview={isPreviewMode}
                            href={location.google_maps_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors text-sm font-medium"
                            onClick={() => trackContactClick(business.id, business.business_name, "google_maps")}
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            {t("businessProfile.directions")}
                          </PreviewSafeLink>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Photos Gallery */}
          {photos.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">{t("businessProfile.photos")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {photos.map((photo) => (
                    <div 
                      key={photo.id}
                      className="aspect-square rounded-lg overflow-hidden bg-muted"
                    >
                      <img
                        src={photo.photo_url}
                        alt={photo.caption || "Business photo"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Active Offers */}
          {offers.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  {t("businessProfile.availableOffers")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {offers.map((offer) => (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => {
                        if (!business) return;
                        setSelectedOffer({
                          ...offer,
                          redemption_scope: offer.redemption_scope ?? undefined,
                          redemption_frequency: offer.redemption_frequency ?? undefined,
                          is_limited_time: offer.is_limited_time ?? undefined,
                          business: {
                            id: business.id,
                            business_name: business.business_name,
                            category: business.category,
                            city: business.city,
                            logo_url: business.logo_url,
                          },
                        });
                      }}
                      className="w-full text-left p-3 sm:p-4 bg-primary/5 rounded-xl border border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-foreground min-w-0">{offer.title}</h3>
                        <Badge className="bg-primary text-primary-foreground shrink-0">
                          {formatDiscount(offer)}
                        </Badge>
                      </div>
                      {offer.description && (
                        <p className="text-sm text-muted-foreground mt-1 whitespace-pre-line">
                          {offer.description}
                        </p>
                      )}
                      {offer.terms && (
                        <p className="text-xs text-muted-foreground mt-1.5 italic whitespace-pre-line">
                          {offer.terms}
                        </p>
                      )}
                    </button>
                  ))}

                </div>
              </CardContent>
            </Card>
          )}

          {/* Reviews Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Star className="w-5 h-5" />
                {t("businessProfile.reviewsTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Write Review - hidden for business owners (including preview mode) */}
              {user && !isOwner && (
                <div className="mb-6 p-4 bg-muted/50 rounded-xl">
                  <h4 className="font-medium text-foreground mb-3">
                    {existingReview ? t("businessProfile.updateReviewTitle") : t("businessProfile.writeReviewTitle")}
                  </h4>
                  
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setUserRating(star)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= userRating
                              ? "text-primary fill-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <Textarea
                    placeholder={t("businessProfile.reviewPlaceholder")}
                    value={userReview}
                    onChange={(e) => setUserReview(e.target.value)}
                    className="mb-3"
                    rows={3}
                  />

                  <Button 
                    onClick={handleSubmitReview}
                    disabled={submitting || userRating === 0}
                    size="sm"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {existingReview ? t("businessProfile.updateReviewBtn") : t("businessProfile.submitReviewBtn")}
                  </Button>
                </div>
              )}

              {/* Reviews List */}
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">
                              {review.user_name?.charAt(0) || "A"}
                            </span>
                          </div>
                          <span className="font-medium text-foreground text-sm">
                            {review.user_name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= review.rating
                                  ? "text-primary fill-primary"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.review_text && (
                        <p className="text-sm text-muted-foreground pl-10">
                          {review.review_text}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground pl-10 mt-1">
                        {formatDate(new Date(review.created_at))}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">
                  {t("businessProfile.noReviews")}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {t("businessProfile.businessHours")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {businessHours.length > 0 ? (
                <div className="space-y-2">
                  {[
                    { value: 0, label: t("businessProfile.daySunday") },
                    { value: 1, label: t("businessProfile.dayMonday") },
                    { value: 2, label: t("businessProfile.dayTuesday") },
                    { value: 3, label: t("businessProfile.dayWednesday") },
                    { value: 4, label: t("businessProfile.dayThursday") },
                    { value: 5, label: t("businessProfile.dayFriday") },
                    { value: 6, label: t("businessProfile.daySaturday") },
                  ].map((day) => {
                    const hours = businessHours.find((h) => h.day_of_week === day.value);
                    const today = new Date().getDay();
                    const isToday = day.value === today;
                    
                    return (
                      <div
                        key={day.value}
                        className={`flex justify-between items-center py-2 px-3 rounded-lg ${
                          isToday ? "bg-primary/10 font-medium" : ""
                        }`}
                      >
                        <span className={`text-sm ${isToday ? "text-primary" : "text-foreground"}`}>
                          {day.label}
                          {isToday && <span className="ml-2 text-xs">{t("businessProfile.today")}</span>}
                        </span>
                        <span className={`text-sm ${hours?.is_closed ? "text-muted-foreground" : isToday ? "text-primary" : "text-foreground"}`}>
                          {!hours ? (
                            "—"
                          ) : hours.is_closed ? (
                            t("businessProfile.closed")
                          ) : (
                            `${hours.open_time?.slice(0, 5)} - ${hours.close_time?.slice(0, 5)}`
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">
                  {t("businessProfile.noHours")}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Dialog - only when not in preview mode */}
      {business && showOwnerActions && (
        <BusinessEditDialog
          business={business}
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
          onSave={fetchBusinessData}
        />
      )}

      <OfferDetailDialog
        offer={selectedOffer}
        onClose={() => setSelectedOffer(null)}
        showRedemptionStatus={false}
        readOnly={Boolean(isOwner) || isPreviewMode}
        disableTracking={isPreviewMode}
      />

    </>
  );
}
