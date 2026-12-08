import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '@/hooks/useAuth';
import { useAccountType } from '@/hooks/useAccountType';
import { useCommunity, Question, Answer } from '@/hooks/useCommunity';
import { validateImageFile } from '@/lib/fileValidation';
import { ownsCommunityQuestion } from '@/lib/communityOwnership';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import BusinessHeader from '@/components/BusinessHeader';
import ShelterHeader from '@/components/ShelterHeader';
import BusinessMobileNav from '@/components/BusinessMobileNav';
import DogLoader from '@/components/DogLoader';
import ContributorBadges from '@/components/ContributorBadges';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Bookmark,
  Bell,
  BellOff,
  Eye,
  MessageCircle,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  Send,
  ImagePlus,
  X,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  Award,
  Shield,
  Heart,
  Share2,
  Flag,
  MoreVertical,
  ChevronLeft,
  Trash2,
  EyeOff,
  Pencil
} from 'lucide-react';
import { formatRelative } from '@/lib/relativeTime';
import { formatDate } from "@/lib/utils";
import { Switch } from '@/components/ui/switch';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const urgencyConfig = {
  general: { icon: HelpCircle, color: 'bg-green-500', labelKey: 'community.general', textColor: 'text-green-700' },
  concerned: { icon: AlertTriangle, color: 'bg-yellow-500', labelKey: 'community.concerned', textColor: 'text-yellow-700' },
  urgent: { icon: AlertCircle, color: 'bg-red-500', labelKey: 'community.urgent', textColor: 'text-red-700' }
};

const CommunityQuestion = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isBusiness, isShelter } = useAccountType();
  const {
    fetchQuestion,
    fetchAnswers,
    createAnswer,
    updateQuestion,
    voteAnswer,
    toggleSaveQuestion,
    toggleFollowQuestion,
    markAsHelped,
    loading: submitting
  } = useCommunity();

  const [question, setQuestion] = useState<Question | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [answerContent, setAnswerContent] = useState('');
  const [answerIsAnonymous, setAnswerIsAnonymous] = useState(false);
  const [answerPhotos, setAnswerPhotos] = useState<File[]>([]);
  const [answerPhotoUrls, setAnswerPhotoUrls] = useState<string[]>([]);
  const [showPhotoGallery, setShowPhotoGallery] = useState<string | null>(null);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [reportAnswerId, setReportAnswerId] = useState<string | null>(null);
  const [editingAnswer, setEditingAnswer] = useState<Answer | null>(null);
  const [editAnswerContent, setEditAnswerContent] = useState('');
  const [deletingAnswer, setDeletingAnswer] = useState<Answer | null>(null);
  const [answerBusy, setAnswerBusy] = useState(false);

  useEffect(() => {
    if (!user) { setIsAdmin(false); return; }
    supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' }).then(({ data }) => setIsAdmin(!!data));
  }, [user]);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  const loadData = useCallback(async () => {
    if (!id) return;
    try {
      const [q, a] = await Promise.all([
        fetchQuestion(id),
        fetchAnswers(id)
      ]);
      setQuestion(q);
      setAnswers(a);
    } catch (error) {
      console.error('Error loading question:', error);
    } finally {
      setLoading(false);
    }
  }, [id, fetchQuestion, fetchAnswers]);

  useEffect(() => {
    if (user && id) {
      loadData();
    }
  }, [user, id, loadData]);

  const handleSaveToggle = async () => {
    if (!question) return;
    try {
      await toggleSaveQuestion(question.id, question.is_saved || false);
      setQuestion(prev => prev ? { ...prev, is_saved: !prev.is_saved } : null);
    } catch (error) {
      console.error('Error toggling save:', error);
    }
  };

  const handleFollowToggle = async () => {
    if (!question) return;
    try {
      await toggleFollowQuestion(question.id, question.is_following || false);
      setQuestion(prev => prev ? { ...prev, is_following: !prev.is_following } : null);
    } catch (error) {
      console.error('Error toggling follow:', error);
    }
  };

  const handleHelped = async () => {
    if (!question) return;
    try {
      await markAsHelped(question.id);
      setQuestion(prev => prev ? { ...prev, helped_count: (prev.helped_count || 0) + 1 } : null);
    } catch (error) {
      console.error('Error marking as helped:', error);
    }
  };

  const handleVote = async (answerId: string, voteType: 'up' | 'down') => {
    if (!question) return;
    try {
      await voteAnswer(answerId, voteType);
      // Reload answers to get updated vote counts
      const updatedAnswers = await fetchAnswers(question.id);
      setAnswers(updatedAnswers);
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const handlePhotoAdd = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Validate each file before adding
    for (const file of files) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(validation.error || t('communityQuestion.invalidFile'));
        return;
      }
    }
    
    if (answerPhotos.length + files.length > 3) {
      toast.error(t('communityQuestion.maxPhotos'));
      return;
    }

    const newPhotos = [...answerPhotos, ...files].slice(0, 3);
    setAnswerPhotos(newPhotos);

    const newUrls = newPhotos.map(file => URL.createObjectURL(file));
    setAnswerPhotoUrls(prev => {
      prev.forEach(url => URL.revokeObjectURL(url));
      return newUrls;
    });
  }, [answerPhotos]);

  const handlePhotoRemove = useCallback((index: number) => {
    const newPhotos = answerPhotos.filter((_, i) => i !== index);
    setAnswerPhotos(newPhotos);

    URL.revokeObjectURL(answerPhotoUrls[index]);
    setAnswerPhotoUrls(prev => prev.filter((_, i) => i !== index));
  }, [answerPhotos, answerPhotoUrls]);

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerContent.trim() || !question) return;

    try {
      await createAnswer(question.id, answerContent.trim(), answerPhotos, answerIsAnonymous);
      setAnswerContent('');
      setAnswerIsAnonymous(false);
      setAnswerPhotos([]);
      setAnswerPhotoUrls([]);
      loadData(); // Reload to show new answer
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
  };

  const handleShare = async () => {
    if (!question) return;
    
    // Always share the public site URL: in the iOS app window.location.origin is capacitor://localhost.
    const shareUrl = `https://wooffy.app/community/question/${question.id}`;
    const shareData = {
      title: question.title,
      text: t('communityQuestion.shareTitle', { title: question.title }),
      url: shareUrl,
    };

    try {
      if (Capacitor.isNativePlatform()) {
        await Share.share({ url: shareUrl });
        return;
      }
      if (navigator.share && navigator.canShare?.(shareData)) {
        await navigator.share(shareData);
        toast.success(t('communityQuestion.shareSuccess'));
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(shareUrl);
        toast.success(t('communityQuestion.shareCopied'));
      }
    } catch (error) {
      // User cancelled or error - try clipboard as fallback
      if ((error as Error).name !== 'AbortError' && !/cancel/i.test(String((error as Error)?.message))) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          toast.success(t('communityQuestion.shareCopied'));
        } catch {
          toast.error(t('communityQuestion.shareFailed'));
        }
      }
    }
  };

  const handleReport = async () => {
    if (!question || !user || !reportReason) return;
    
    setIsSubmittingReport(true);
    try {
      const { error } = await supabase
        .from('community_reports')
        .insert({
          question_id: question.id,
          answer_id: reportAnswerId,
          reporter_user_id: user.id,
          reason: reportReason,
          details: reportDetails.trim() || null,
        });

      if (error) {
        if ((error as any).code === '23505') {
          toast.info(t('communityQuestion.alreadyReported'));
          setShowReportDialog(false);
          setReportAnswerId(null);
          return;
        }
        throw error;
      }

      toast.success(t('communityQuestion.reportSuccess'));
      setShowReportDialog(false);
      setReportAnswerId(null);
      setReportReason('');
      setReportDetails('');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error(t('communityQuestion.reportFailed'));
    } finally {
      setIsSubmittingReport(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!question || !user || (user.id !== question.user_id && !isAdmin)) return;
    
    setIsDeleting(true);
    try {
      // Delete related data first
      const { data: answerIds } = await supabase
        .from('community_answers')
        .select('id')
        .eq('question_id', question.id);
      
      if (answerIds && answerIds.length > 0) {
        const ids = answerIds.map(a => a.id);
        await supabase.from('community_answer_photos').delete().in('answer_id', ids);
        await supabase.from('community_votes').delete().in('answer_id', ids);
        await supabase.from('community_answers').delete().eq('question_id', question.id);
      }

      await Promise.all([
        supabase.from('community_question_photos').delete().eq('question_id', question.id),
        supabase.from('community_question_followers').delete().eq('question_id', question.id),
        supabase.from('community_saved_questions').delete().eq('question_id', question.id),
        supabase.from('community_helped').delete().eq('question_id', question.id),
        supabase.from('community_reports').delete().eq('question_id', question.id),
      ]);

      let del = supabase.from('community_questions').delete().eq('id', question.id);
      if (!isAdmin) del = del.eq('user_id', user.id);
      const { error } = await del;

      if (error) throw error;

      toast.success(t('communityQuestion.deleteSuccess'));
      navigate('/community');
    } catch (error) {
      console.error('Error deleting question:', error);
      toast.error(t('communityQuestion.deleteFailed'));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const ownsIt = ownsCommunityQuestion(question?.user_id ?? null, user?.id) || !!question?.is_mine;
    if (!question || (!ownsIt && !isAdmin)) return;
    setIsSaving(true);
    try {
      if (ownsIt) {
        await updateQuestion(question.id, editTitle, editContent);
      } else {
        if (!editTitle.trim() || !editContent.trim() || editTitle.trim().length > 150) throw new Error('Invalid');
        const { error } = await supabase.from('community_questions')
          .update({ title: editTitle.trim(), content: editContent.trim() })
          .eq('id', question.id);
        if (error) throw error;
      }
      await loadData();
      setShowEditDialog(false);
      toast.success(t('communityQuestion.editSuccess'));
    } catch {
      toast.error(t('communityQuestion.editFailed'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAnswer || !editAnswerContent.trim()) return;
    setAnswerBusy(true);
    try {
      const { error } = await supabase.from('community_answers')
        .update({ content: editAnswerContent.trim() })
        .eq('id', editingAnswer.id);
      if (error) throw error;
      setAnswers((prev) => prev.map((a) => a.id === editingAnswer.id ? { ...a, content: editAnswerContent.trim() } : a));
      setEditingAnswer(null);
      toast.success(t('communityQuestion.replyUpdated'));
    } catch {
      toast.error(t('communityQuestion.actionFailed'));
    } finally {
      setAnswerBusy(false);
    }
  };

  const handleDeleteAnswer = async () => {
    if (!deletingAnswer) return;
    setAnswerBusy(true);
    try {
      await supabase.from('community_answer_photos').delete().eq('answer_id', deletingAnswer.id);
      const { error } = await supabase.from('community_answers').delete().eq('id', deletingAnswer.id);
      if (error) throw error;
      setAnswers((prev) => prev.filter((a) => a.id !== deletingAnswer.id));
      setDeletingAnswer(null);
      toast.success(t('communityQuestion.replyDeleted'));
    } catch {
      toast.error(t('communityQuestion.actionFailed'));
    } finally {
      setAnswerBusy(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <DogLoader />
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">{t('communityQuestion.notFound')}</h1>
        <Button onClick={() => navigate('/community')}>
          {t('communityQuestion.backToCommunity')}
        </Button>
      </div>
    );
  }

  const urgency = urgencyConfig[question.urgency];
  const UrgencyIcon = urgency.icon;
  const isOwner = ownsCommunityQuestion(question.user_id, user?.id) || !!question.is_mine;
  const canModerate = isOwner || isAdmin;

  return (
    <>
      <Helmet>
        <title>{question.title} | Wooffy Community</title>
        <meta name="description" content={question.content.slice(0, 160)} />
        {/* Open Graph tags for social sharing */}
        <meta property="og:title" content={`${question.title} | Wooffy Community`} />
        <meta property="og:description" content={question.content.slice(0, 160)} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.wooffy.app/community/question/${question.id}`} />
        <meta property="og:site_name" content="Wooffy" />
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${question.title} | Wooffy Community`} />
        <meta name="twitter:description" content={question.content.slice(0, 160)} />
      </Helmet>

      <div className="min-h-screen bg-background overflow-x-hidden">
        {isBusiness ? <BusinessHeader /> : isShelter ? <ShelterHeader /> : <Header />}
        
        <main className={`w-full max-w-4xl mx-auto px-4 py-8 pt-[calc(6rem+env(safe-area-inset-top))] box-border ${isBusiness ? 'pb-24' : ''}`}>
          {/* Back button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/community')}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            {t('communityQuestion.backToCommunity')}
          </Button>

          {/* Question Card */}
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  {!question.is_anonymous ? (
                    <Avatar className="h-12 w-12 shrink-0">
                      <AvatarImage src={question.author?.avatar_url || ''} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {question.author?.full_name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="h-12 w-12 shrink-0 flex items-center justify-center bg-muted rounded-full">
                      <span className="text-muted-foreground text-lg">?</span>
                    </div>
                  )}
                  <div>
                    <p className="font-medium">
                      {question.author?.full_name || t('communityQuestion.anonymous')}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                      {formatRelative(question.created_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${urgency.color} text-white`}>
                    <UrgencyIcon className="w-3 h-3 mr-1" />
                    {t(urgency.labelKey)}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Title */}
              {question.is_hidden && (
                <Badge variant="outline" className="mb-2 text-xs border-destructive/40 text-destructive">
                  {t('communityQuestion.hiddenNotice')}
                </Badge>
              )}
              <h1 className="text-2xl font-bold mb-4">{question.title}</h1>

              {/* Content */}
              <div className="prose dark:prose-invert max-w-none mb-4">
                <p className="whitespace-pre-wrap">{question.content}</p>
              </div>

              {/* Photos */}
              {question.photos && question.photos.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-4">
                  {question.photos.map((photo) => (
                    <img
                      key={photo.id}
                      src={photo.photo_url}
                      alt=""
                      className="w-32 h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => setShowPhotoGallery(photo.photo_url)}
                    />
                  ))}
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {question.pet && (
                  <Badge variant="outline">
                    🐾 {question.pet.pet_name} {question.pet.pet_breed && `(${question.pet.pet_breed})`}
                  </Badge>
                )}
                {question.category && (
                  <Badge variant="secondary">
                    {question.category.icon} {t(`community.categories.${question.category.slug}`, question.category.name)}
                  </Badge>
                )}
                {question.breed_tags?.map(tag => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    {question.view_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    {answers.length}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    {question.helped_count}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {!isOwner && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleHelped}
                      className="text-xs sm:text-sm"
                    >
                      <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1" />
                      <span className="hidden sm:inline">{t('communityQuestion.thisHelpedMe')}</span>
                      <span className="sm:hidden">{t('communityQuestion.helped')}</span>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSaveToggle}
                    className={question.is_saved ? 'text-primary' : ''}
                  >
                    <Bookmark className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${question.is_saved ? 'fill-current' : ''}`} />
                  </Button>
                  {!isOwner && (
                    <Button
                      variant={question.is_following ? "default" : "outline"}
                      size="sm"
                      onClick={handleFollowToggle}
                      className="text-xs sm:text-sm"
                    >
                      {question.is_following ? (
                        <>
                          <BellOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 sm:mr-1" />
                          <span className="hidden sm:inline">{t('communityQuestion.unfollow')}</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4 sm:mr-1" />
                          <span className="hidden sm:inline">{t('communityQuestion.follow')}</span>
                        </>
                      )}
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" aria-label={t('communityQuestion.moreActions')}>
                        <MoreVertical className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" collisionPadding={16} className="max-w-[calc(100vw-2rem)]">
                      <DropdownMenuItem onClick={handleShare}>
                        <Share2 className="w-4 h-4 mr-2" />
                        {t('communityQuestion.share')}
                      </DropdownMenuItem>
                      {!isOwner && (
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => { setReportAnswerId(null); setShowReportDialog(true); }}
                        >
                          <Flag className="w-4 h-4 mr-2" />
                          {t('communityQuestion.report')}
                        </DropdownMenuItem>
                      )}
                      {canModerate && (
                        <DropdownMenuItem onClick={() => {
                          setEditTitle(question.title);
                          setEditContent(question.content);
                          setShowEditDialog(true);
                        }}>
                          <Pencil className="w-4 h-4 mr-2 shrink-0" />
                          {t('communityQuestion.editQuestion')}
                        </DropdownMenuItem>
                      )}
                      {canModerate && (
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => setShowDeleteDialog(true)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t('communityQuestion.deleteQuestion')}
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Answers Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              {answers.length === 1 ? t('communityQuestion.answerOne', { count: answers.length }) : t('communityQuestion.answerOther', { count: answers.length })}
            </h2>

            {answers.length > 0 ? (
              <div className="space-y-4">
                {answers.map(answer => (
                  <Card 
                    key={answer.id}
                  >
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        {/* Vote buttons */}
                        <div className="flex flex-col items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleVote(answer.id, 'up')}
                            className={answer.user_vote === 'up' ? 'text-green-600' : ''}
                          >
                            <ThumbsUp className={`w-5 h-5 ${answer.user_vote === 'up' ? 'fill-current' : ''}`} />
                          </Button>
                          <span className="font-semibold text-lg">
                            {answer.upvotes - answer.downvotes}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleVote(answer.id, 'down')}
                            className={answer.user_vote === 'down' ? 'text-red-600' : ''}
                          >
                            <ThumbsDown className={`w-5 h-5 ${answer.user_vote === 'down' ? 'fill-current' : ''}`} />
                          </Button>
                        </div>

                        <div className="flex-1 min-w-0">
                          {/* Author */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2">
                              {answer.is_anonymous ? (
                                <div className="h-8 w-8 flex items-center justify-center bg-muted rounded-full">
                                  <span className="text-muted-foreground text-sm">?</span>
                                </div>
                              ) : (
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={answer.author?.avatar_url || ''} />
                                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                    {answer.author?.full_name?.charAt(0) || 'U'}
                                  </AvatarFallback>
                                </Avatar>
                              )}
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm">
                                    {answer.author?.full_name || t('communityQuestion.anonymous')}
                                  </span>
                                  {answer.is_verified_pro && (
                                    <Badge className="bg-blue-500 text-white text-xs">
                                      <Shield className="w-3 h-3 mr-1" />
                                      {t('communityQuestion.verifiedPro')}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-muted-foreground">
                                    {formatRelative(answer.created_at)}
                                  </span>
                                  <ContributorBadges 
                                    totalAnswers={answer.expert_stats?.total_answers}
                                  />
                                </div>
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={t('communityQuestion.moreActions')}>
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" collisionPadding={16} className="max-w-[calc(100vw-2rem)]">
                                {!answer.is_mine && (
                                  <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={() => { setReportAnswerId(answer.id); setShowReportDialog(true); }}
                                  >
                                    <Flag className="w-4 h-4 mr-2" />
                                    {t('communityQuestion.reportReply')}
                                  </DropdownMenuItem>
                                )}
                                {(answer.is_mine || isAdmin) && (
                                  <DropdownMenuItem onClick={() => { setEditingAnswer(answer); setEditAnswerContent(answer.content); }}>
                                    <Pencil className="w-4 h-4 mr-2 shrink-0" />
                                    {t('communityQuestion.editReply')}
                                  </DropdownMenuItem>
                                )}
                                {(answer.is_mine || isAdmin) && (
                                  <DropdownMenuItem className="text-destructive" onClick={() => setDeletingAnswer(answer)}>
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    {t('communityQuestion.deleteReply')}
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>

                          </div>

                          {answer.is_hidden && (
                            <Badge variant="outline" className="mb-2 text-xs border-destructive/40 text-destructive">
                              {t('communityQuestion.hiddenNotice')}
                            </Badge>
                          )}

                          {/* Content */}
                          <p className="text-foreground whitespace-pre-wrap break-words mb-3">
                            {answer.content}
                          </p>

                          {/* Photos */}
                          {answer.photos && answer.photos.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {answer.photos.map((photo) => (
                                <img
                                  key={photo.id}
                                  src={photo.photo_url}
                                  alt=""
                                  className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-80"
                                  onClick={() => setShowPhotoGallery(photo.photo_url)}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <MessageCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">{t('communityQuestion.noAnswers')}</h3>
                <p className="text-muted-foreground">
                  {isOwner
                    ? t('communityQuestion.noAnswersDescOwner')
                    : t('communityQuestion.noAnswersDesc')}
                </p>
              </Card>
            )}
          </div>

          {/* Answer Form */}
          {question.status !== 'closed' && (
            <Card>
              <CardHeader>
                <h3 className="font-semibold">
                  {isOwner
                    ? t('communityQuestion.yourAnswerOwner')
                    : t('communityQuestion.yourAnswer')}
                </h3>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitAnswer} className="space-y-4">
                  <Textarea
                    placeholder={t('communityQuestion.answerPlaceholder')}
                    value={answerContent}
                    onChange={(e) => setAnswerContent(e.target.value)}
                    className="min-h-[120px]"
                  />

                  {/* Photo uploads */}
                  <div className="flex flex-wrap gap-2">
                    {answerPhotoUrls.map((url, index) => (
                      <div key={index} className="relative">
                        <img
                          src={url}
                          alt={`Photo ${index + 1}`}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handlePhotoRemove(index)}
                          className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    
                    {answerPhotos.length < 3 && (
                      <label className="w-20 h-20 border-2 border-dashed border-muted-foreground/25 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
                        <ImagePlus className="w-5 h-5 text-muted-foreground" />
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoAdd}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Anonymous toggle */}
                  <div className="p-3 bg-muted/50 rounded-lg border flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <EyeOff className="w-4 h-4 text-muted-foreground shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{t('communityQuestion.anonymousAnswer', 'Post anonymously')}</p>
                        <p className="text-xs text-muted-foreground">{t('communityQuestion.anonymousAnswerHint', 'Your name and avatar will be hidden')}</p>
                      </div>
                    </div>
                    <Switch checked={answerIsAnonymous} onCheckedChange={setAnswerIsAnonymous} />
                  </div>

                  <div className="flex justify-end">
                    <Button type="submit" disabled={!answerContent.trim() || submitting}>
                      {submitting ? t('communityQuestion.posting') : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          {t('communityQuestion.postAnswer')}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Photo Gallery Modal */}
          {showPhotoGallery && (
            <div 
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setShowPhotoGallery(null)}
            >
              <button
                className="absolute top-4 right-4 text-white"
                onClick={() => setShowPhotoGallery(null)}
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={showPhotoGallery}
                alt=""
                className="max-w-full max-h-full object-contain"
              />
            </div>
          )}

          {/* Report Dialog */}
          <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>{t('communityQuestion.editQuestion')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleEditQuestion} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-question-title">{t('community.ask.questionTitle')}</Label>
                  <Input id="edit-question-title" value={editTitle} onChange={e => setEditTitle(e.target.value)} maxLength={150} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-question-content">{t('community.ask.details')}</Label>
                  <Textarea id="edit-question-content" value={editContent} onChange={e => setEditContent(e.target.value)} className="min-h-[150px]" />
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setShowEditDialog(false)} disabled={isSaving}>{t('communityQuestion.cancel')}</Button>
                  <Button type="submit" disabled={isSaving || !editTitle.trim() || !editContent.trim()}>{t(isSaving ? 'communityQuestion.saving' : 'communityQuestion.saveChanges')}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
          <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
            <DialogContent className="sm:max-w-md top-4 translate-y-0 sm:top-[50%] sm:translate-y-[-50%] max-h-[85dvh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Flag className="w-5 h-5 text-destructive" />
                  {t('communityQuestion.reportTitle')}
                </DialogTitle>
                <DialogDescription>
                  {t('communityQuestion.reportDescription')}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="space-y-3">
                  <Label className="text-sm font-medium">{t('communityQuestion.reportWhy')}</Label>
                  <RadioGroup value={reportReason} onValueChange={setReportReason}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="spam" id="spam" />
                      <Label htmlFor="spam" className="font-normal">{t('communityQuestion.reportSpam')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="inappropriate" id="inappropriate" />
                      <Label htmlFor="inappropriate" className="font-normal">{t('communityQuestion.reportInappropriate')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="harassment" id="harassment" />
                      <Label htmlFor="harassment" className="font-normal">{t('communityQuestion.reportHarassment')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="misinformation" id="misinformation" />
                      <Label htmlFor="misinformation" className="font-normal">{t('communityQuestion.reportMisinfo')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other" className="font-normal">{t('communityQuestion.reportOther')}</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="report-details" className="text-sm font-medium">
                    {t('communityQuestion.reportDetails')}
                  </Label>
                  <Textarea
                    id="report-details"
                    placeholder={t('communityQuestion.reportDetailsPh')}
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    onFocus={(e) => setTimeout(() => e.target.scrollIntoView({ block: "center" }), 300)}
                    maxLength={1000}
                    rows={3}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowReportDialog(false);
                    setReportReason('');
                    setReportDetails('');
                  }}
                >
                  {t('communityQuestion.cancel')}
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleReport}
                  disabled={!reportReason || isSubmittingReport}
                >
                  {isSubmittingReport ? t('communityQuestion.reportSubmitting') : t('communityQuestion.reportSubmit')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={!!editingAnswer} onOpenChange={(o) => !o && setEditingAnswer(null)}>
            <DialogContent className="sm:max-w-lg top-4 translate-y-0 sm:top-[50%] sm:translate-y-[-50%] max-h-[85dvh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t('communityQuestion.editReply')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSaveAnswer} className="space-y-4">
                <Textarea value={editAnswerContent} onChange={(e) => setEditAnswerContent(e.target.value)} className="min-h-[150px]" maxLength={5000} />
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setEditingAnswer(null)} disabled={answerBusy}>{t('communityQuestion.cancel')}</Button>
                  <Button type="submit" disabled={answerBusy || !editAnswerContent.trim()}>{t(answerBusy ? 'communityQuestion.saving' : 'communityQuestion.saveChanges')}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <AlertDialog open={!!deletingAnswer} onOpenChange={(o) => !o && setDeletingAnswer(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('communityQuestion.deleteReplyTitle')}</AlertDialogTitle>
                <AlertDialogDescription>{t('communityQuestion.deleteReplyDescription')}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={answerBusy}>{t('communityQuestion.cancel')}</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteAnswer} disabled={answerBusy} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  {t('communityQuestion.deleteReply')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          {/* Delete Confirmation Dialog */}
          <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t("communityQuestionDialogs.deleteTitle")}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t("communityQuestionDialogs.deleteDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDeleting}>{t("communityQuestionDialogs.deleteCancel")}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteQuestion}
                  disabled={isDeleting}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {isDeleting ? t("communityQuestionDialogs.deleting") : t("communityQuestionDialogs.deleteConfirm")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </main>
        {isBusiness && <BusinessMobileNav />}
      </div>
    </>
  );
};

export default CommunityQuestion;
