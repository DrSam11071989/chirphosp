import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Heart,
  Send,
  Camera,
  Smile,
  MessageSquare,
  Award,
  Crown,
  CheckCircle,
  Utensils,
  Calendar,
  Coffee,
  Wine,
  Dumbbell,
  Car,
  Users,
  MapPin,
  Clock,
  Phone,
  Mail,
  Gift,
  Sparkles,
  ThumbsUp,
  Upload,
  X,
  Plus,
  Zap,
  Target,
  Diamond,
  ArrowRight,
  Shield,
  Eye,
  Settings,
  Bell,
  Globe,
  Headphones,
} from "lucide-react";

interface FeedbackData {
  category: string;
  rating: number;
  title: string;
  description: string;
  suggestions: string;
  anonymous: boolean;
  wouldRecommend: boolean;
  contact: {
    preferred: string;
    details: string;
  };
  photos: File[];
}

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  description: string;
  examples: string[];
}

const feedbackCategories: Category[] = [
  {
    id: "dining",
    name: "Dining Experience",
    icon: Utensils,
    color: "from-rose-500 to-pink-500",
    description: "Restaurant, bar, private dining, and culinary services",
    examples: ["Food quality", "Service speed", "Ambiance", "Wine selection"]
  },
  {
    id: "events",
    name: "Events & Activities",
    icon: Calendar,
    color: "from-purple-500 to-indigo-500", 
    description: "Club events, social gatherings, and special occasions",
    examples: ["Event quality", "Organization", "Entertainment", "Networking"]
  },
  {
    id: "facilities",
    name: "Facilities & Amenities",
    icon: Dumbbell,
    color: "from-emerald-500 to-teal-500",
    description: "Gym, spa, pool, courts, and other club facilities",
    examples: ["Equipment quality", "Cleanliness", "Maintenance", "Accessibility"]
  },
  {
    id: "concierge",
    name: "Concierge Services",
    icon: Crown,
    color: "from-amber-500 to-yellow-500",
    description: "Personal assistance, reservations, and premium services",
    examples: ["Response time", "Service quality", "Expertise", "Availability"]
  },
  {
    id: "staff",
    name: "Staff & Service",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    description: "Staff interaction, professionalism, and service quality",
    examples: ["Friendliness", "Knowledge", "Efficiency", "Attention to detail"]
  },
  {
    id: "valet",
    name: "Valet & Transportation",
    icon: Car,
    color: "from-slate-600 to-slate-700",
    description: "Parking, valet services, and transportation assistance",
    examples: ["Wait times", "Car care", "Staff courtesy", "Convenience"]
  },
];

const contactMethods = [
  { id: "none", label: "No follow-up needed", icon: Eye },
  { id: "email", label: "Email response", icon: Mail },
  { id: "phone", label: "Phone call", icon: Phone },
  { id: "manager", label: "Manager meeting", icon: Users },
];

const membershipTiers = {
  "Platinum Elite": { color: "from-amber-500 to-yellow-500", icon: Crown },
  "Gold Preferred": { color: "from-yellow-500 to-amber-500", icon: Award },
  "Silver Club": { color: "from-slate-400 to-slate-500", icon: Shield },
};

export default function MemberFeedback() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedbackData, setFeedbackData] = useState<FeedbackData>({
    category: "",
    rating: 0,
    title: "",
    description: "",
    suggestions: "",
    anonymous: false,
    wouldRecommend: true,
    contact: {
      preferred: "none",
      details: "",
    },
    photos: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);

  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem("chirp-user") || "{}");
  const memberTier = userData.tier || "Silver Club";
  const memberName = userData.name || "Valued Member";

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    setFeedbackData(prev => ({ ...prev, category: categoryId }));
  }, []);

  const handleRatingSelect = useCallback((newRating: number) => {
    setRating(newRating);
    setFeedbackData(prev => ({ ...prev, rating: newRating }));
  }, []);

  const handleInputChange = useCallback((field: string, value: any) => {
    setFeedbackData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleContactChange = useCallback((field: string, value: string) => {
    setFeedbackData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  }, []);

  const handlePhotoUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length + photos.length <= 5) {
      const newPhotos = [...photos, ...files];
      setPhotos(newPhotos);
      setFeedbackData(prev => ({ ...prev, photos: newPhotos }));
    }
  }, [photos]);

  const removePhoto = useCallback((index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    setPhotos(newPhotos);
    setFeedbackData(prev => ({ ...prev, photos: newPhotos }));
  }, [photos]);

  const validateForm = (): boolean => {
    return !!(
      feedbackData.category &&
      feedbackData.rating > 0 &&
      feedbackData.title.trim() &&
      feedbackData.description.trim()
    );
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Store feedback in localStorage for demo
      const existingFeedback = JSON.parse(localStorage.getItem("chirp-feedback") || "[]");
      const newFeedback = {
        id: `feedback-${Date.now()}`,
        memberId: userData.id,
        memberName: feedbackData.anonymous ? "Anonymous Member" : memberName,
        memberTier,
        ...feedbackData,
        timestamp: new Date().toISOString(),
        status: "submitted",
      };
      
      existingFeedback.push(newFeedback);
      localStorage.setItem("chirp-feedback", JSON.stringify(existingFeedback));

      setSubmitted(true);
    } catch (error) {
      console.error("Failed to submit feedback:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRatingText = (rating: number): string => {
    switch (rating) {
      case 1: return "Very Dissatisfied";
      case 2: return "Dissatisfied";
      case 3: return "Neutral";
      case 4: return "Satisfied";
      case 5: return "Exceptional";
      default: return "Select Rating";
    }
  };

  const getRatingColor = (rating: number): string => {
    if (rating <= 2) return "text-red-500";
    if (rating === 3) return "text-amber-500";
    return "text-emerald-500";
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 flex items-center justify-center p-8">
        <Card className="max-w-2xl w-full border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="space-y-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-3xl opacity-20"></div>
                <CheckCircle className="w-24 h-24 text-emerald-500 mx-auto relative z-10" />
              </div>

              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-slate-900">
                  Thank You for Your Feedback!
                </h2>
                <p className="text-xl text-slate-600">
                  Your insights help us maintain the exceptional standards that define our club experience.
                </p>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Crown className="w-6 h-6 text-emerald-600" />
                  <h3 className="text-lg font-semibold text-emerald-900">
                    What Happens Next?
                  </h3>
                </div>
                <div className="space-y-3 text-sm text-emerald-800">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Our team will review your feedback within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>A manager will follow up if you requested contact</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Your suggestions contribute to our continuous improvement</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3"
                  onClick={() => window.location.href = "/preferences"}
                >
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Return to Dashboard
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedCategory("");
                    setRating(0);
                    setFeedbackData({
                      category: "",
                      rating: 0,
                      title: "",
                      description: "",
                      suggestions: "",
                      anonymous: false,
                      wouldRecommend: true,
                      contact: { preferred: "none", details: "" },
                      photos: [],
                    });
                    setPhotos([]);
                  }}
                >
                  Submit More Feedback
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-8 md:px-12 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${membershipTiers[memberTier as keyof typeof membershipTiers]?.color || "from-slate-400 to-slate-500"} flex items-center justify-center shadow-2xl`}>
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  Share Your Experience
                </h1>
                <p className="text-xl text-blue-100">
                  Welcome, {memberName}
                </p>
                <Badge className={`mt-2 bg-gradient-to-r ${membershipTiers[memberTier as keyof typeof membershipTiers]?.color || "from-slate-400 to-slate-500"} text-white px-3 py-1`}>
                  {memberTier}
                </Badge>
              </div>
            </div>

            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Your feedback helps us maintain the exceptional standards that define our club. 
              Every insight contributes to creating extraordinary experiences for all members.
            </p>

            <div className="flex items-center justify-center gap-8 mt-8 text-blue-200">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Confidential & Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">5 Minutes to Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                <span className="text-sm">Every Voice Matters</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-12 space-y-12">
        {/* Category Selection */}
        <Card className="border-0 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Target className="w-6 h-6 text-blue-600" />
              What would you like to share feedback about?
            </CardTitle>
            <p className="text-slate-600">
              Select the area of your experience to provide focused feedback
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {feedbackCategories.map((category) => {
                const Icon = category.icon;
                const isSelected = selectedCategory === category.id;
                
                return (
                  <div
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      isSelected
                        ? "border-blue-500 bg-blue-50 shadow-lg"
                        : "border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="text-center space-y-4">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">
                          {category.name}
                        </h3>
                        <p className="text-sm text-slate-600 mb-3">
                          {category.description}
                        </p>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {category.examples.slice(0, 2).map((example, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                            >
                              {example}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Rating Section */}
        {selectedCategory && (
          <Card className="border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <Star className="w-6 h-6 text-amber-500" />
                How would you rate your experience?
              </CardTitle>
              <p className="text-slate-600">
                Your honest rating helps us understand what's working well and what needs improvement
              </p>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-8">
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRatingSelect(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-all duration-200 hover:scale-110"
                    >
                      <Star
                        className={`w-12 h-12 ${
                          star <= (hoverRating || rating)
                            ? "text-amber-500 fill-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                
                {(rating > 0 || hoverRating > 0) && (
                  <div className="text-center">
                    <p className={`text-2xl font-semibold ${getRatingColor(hoverRating || rating)}`}>
                      {getRatingText(hoverRating || rating)}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Feedback Form */}
        {selectedCategory && rating > 0 && (
          <Card className="border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-emerald-600" />
                Tell us more about your experience
              </CardTitle>
              <p className="text-slate-600">
                Your detailed feedback helps us provide even better service
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base font-medium">
                  Experience Summary *
                </Label>
                <Input
                  id="title"
                  placeholder="Brief summary of your experience..."
                  value={feedbackData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-medium">
                  Detailed Feedback *
                </Label>
                <Textarea
                  id="description"
                  placeholder="Please share the details of your experience. What went well? What could be improved?"
                  value={feedbackData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="min-h-32 text-base resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="suggestions" className="text-base font-medium">
                  Suggestions for Improvement
                </Label>
                <Textarea
                  id="suggestions"
                  placeholder="How can we make your experience even better? Your suggestions are valuable to us."
                  value={feedbackData.suggestions}
                  onChange={(e) => handleInputChange("suggestions", e.target.value)}
                  className="min-h-24 text-base resize-none"
                />
              </div>

              {/* Photo Upload */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Add Photos (Optional)
                </Label>
                <p className="text-sm text-slate-600">
                  Photos help us understand your experience better (max 5 photos)
                </p>
                
                <div className="flex flex-wrap gap-4">
                  {photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Upload ${index + 1}`}
                        className="w-20 h-20 object-cover rounded-lg border-2 border-slate-200"
                      />
                      <button
                        onClick={() => removePhoto(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  
                  {photos.length < 5 && (
                    <label className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <Camera className="w-6 h-6 text-slate-400" />
                    </label>
                  )}
                </div>
              </div>

              {/* Recommendation */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Would you recommend our club to others?
                </Label>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleInputChange("wouldRecommend", true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                      feedbackData.wouldRecommend
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    Yes, absolutely
                  </button>
                  <button
                    onClick={() => handleInputChange("wouldRecommend", false)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                      !feedbackData.wouldRecommend
                        ? "border-amber-500 bg-amber-50 text-amber-700"
                        : "border-slate-200 text-slate-600 hover:border-amber-300"
                    }`}
                  >
                    <Settings className="w-4 h-4" />
                    Needs improvement first
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Contact Preferences */}
        {selectedCategory && rating > 0 && feedbackData.title && feedbackData.description && (
          <Card className="border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <Headphones className="w-6 h-6 text-purple-600" />
                Follow-up Preferences
              </CardTitle>
              <p className="text-slate-600">
                Let us know how you'd like us to follow up on your feedback
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Preferred Follow-up Method
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {contactMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => handleContactChange("preferred", method.id)}
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left ${
                          feedbackData.contact.preferred === method.id
                            ? "border-purple-500 bg-purple-50 text-purple-700"
                            : "border-slate-200 text-slate-600 hover:border-purple-300"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {method.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {feedbackData.contact.preferred !== "none" && (
                <div className="space-y-2">
                  <Label htmlFor="contactDetails" className="text-base font-medium">
                    Contact Information
                  </Label>
                  <Input
                    id="contactDetails"
                    placeholder={
                      feedbackData.contact.preferred === "email"
                        ? "Your email address..."
                        : feedbackData.contact.preferred === "phone"
                        ? "Your phone number..."
                        : "Preferred time/date for meeting..."
                    }
                    value={feedbackData.contact.details}
                    onChange={(e) => handleContactChange("details", e.target.value)}
                    className="h-12 text-base"
                  />
                </div>
              )}

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={feedbackData.anonymous}
                  onChange={(e) => handleInputChange("anonymous", e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <Label htmlFor="anonymous" className="text-base">
                  Submit this feedback anonymously
                </Label>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Submit Button */}
        {validateForm() && (
          <div className="text-center">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-12 py-4 text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 group"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Submitting Feedback...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-3 group-hover:translate-x-1 transition-transform" />
                  Submit Feedback
                  <Sparkles className="w-5 h-5 ml-3 group-hover:animate-pulse" />
                </>
              )}
            </Button>
            
            <p className="text-sm text-slate-500 mt-4 max-w-md mx-auto">
              Your feedback will be reviewed by our management team within 24 hours. 
              Thank you for helping us maintain our standards of excellence.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
