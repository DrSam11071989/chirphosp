import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Combobox } from "@/components/ui/combobox";
import {
  EnhancedTagInput,
  INTEREST_SUGGESTIONS,
} from "@/components/ui/enhanced-tag-input";
import { EnhancedDatePicker } from "@/components/ui/date-picker";
import { CommunicationSelector } from "@/components/ui/communication-selector";
import {
  Plus,
  AlertCircle,
  Info,
  CheckCircle2,
  MapPin,
  Sparkles,
  Crown,
  Star,
  Trophy,
  Diamond,
  Heart,
  Users,
  Calendar,
  Camera,
  Music,
  Plane,
  Wine,
  Palette,
  Gamepad2,
  Book,
  Globe,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  X,
  Wand2,
  Zap,
  Shield,
  Award,
  Target,
  TrendingUp,
  Clock,
  Eye,
} from "lucide-react";
import { US_STATES, getCitiesForState, OCCUPATIONS } from "@/data/locations";
import { validateZipCode, getCityStateFromZip } from "@/data/zipCodes";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: Date | undefined;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  occupation: string;
  interests: string[];
  specificInterests: string[];
  additionalInterests: string[];
  familyMembers: Array<{
    name: string;
    relationship: string;
    dateOfBirth: Date | undefined;
  }>;
  communicationMethod: string;
  lifestyle: {
    diningPreference: string;
    eventFrequency: string;
    seasonalPreference: string;
    luxuryServices: string[];
    specialOccasions: string[];
    membershipMotivation: string;
    previousClubExperience: string;
    entertainingStyle: string;
  };
  personalPreferences: {
    profilePhoto: File | null;
    personalityType: string;
    lifestyleGoals: string[];
    timeAvailability: string;
    budgetRange: string;
    travelFrequency: string;
  };
}

interface FormErrors {
  [key: string]: string | undefined;
}

interface ZipValidation {
  isValid: boolean;
  message?: string;
  suggestedCity?: string;
  suggestedState?: string;
}

const LUXURY_DINING_OPTIONS = [
  {
    value: "fine-dining",
    label: "Fine Dining Enthusiast",
    icon: "🍾",
    description: "Michelin-starred restaurants and wine pairings",
  },
  {
    value: "casual-elegant",
    label: "Casual Elegance",
    icon: "🥂",
    description: "Relaxed atmosphere with high-quality cuisine",
  },
  {
    value: "private-chef",
    label: "Private Chef Experiences",
    icon: "👨‍🍳",
    description: "Exclusive culinary events and tastings",
  },
  {
    value: "international",
    label: "International Cuisine",
    icon: "🌍",
    description: "Global flavors and cultural dining experiences",
  },
];

const EVENT_FREQUENCY_OPTIONS = [
  {
    value: "weekly",
    label: "Weekly Socialite",
    icon: "✨",
    description: "Multiple events per week",
  },
  {
    value: "monthly",
    label: "Monthly Enthusiast",
    icon: "🎭",
    description: "Several events per month",
  },
  {
    value: "seasonal",
    label: "Seasonal Participant",
    icon: "🍂",
    description: "Special seasonal gatherings",
  },
  {
    value: "exclusive",
    label: "Exclusive Only",
    icon: "💎",
    description: "VIP and exclusive events only",
  },
];

const LUXURY_SERVICES = [
  { value: "concierge", label: "Personal Concierge", icon: "🎩" },
  { value: "valet", label: "Valet Services", icon: "🚗" },
  { value: "spa", label: "Luxury Spa & Wellness", icon: "🧘‍♀️" },
  { value: "personal-trainer", label: "Personal Training", icon: "💪" },
  { value: "wine-sommelier", label: "Wine Sommelier", icon: "🍷" },
  { value: "travel", label: "Travel Planning", icon: "✈️" },
  { value: "childcare", label: "Premium Childcare", icon: "👶" },
  { value: "event-planning", label: "Event Planning", icon: "🎉" },
];

const SPECIAL_OCCASIONS = [
  { value: "anniversaries", label: "Anniversaries", icon: "💕" },
  { value: "birthdays", label: "Birthday Celebrations", icon: "🎂" },
  { value: "corporate", label: "Corporate Events", icon: "💼" },
  { value: "holidays", label: "Holiday Gatherings", icon: "🎄" },
  { value: "achievements", label: "Milestone Celebrations", icon: "🏆" },
  { value: "networking", label: "Networking Events", icon: "🤝" },
];

const PERSONALITY_TYPES = [
  {
    value: "socialite",
    label: "The Socialite",
    description: "Loves meeting new people and hosting events",
  },
  {
    value: "connoisseur",
    label: "The Connoisseur",
    description: "Appreciates fine arts, wine, and culture",
  },
  {
    value: "adventurer",
    label: "The Adventurer",
    description: "Seeks new experiences and travel",
  },
  {
    value: "traditionalist",
    label: "The Traditionalist",
    description: "Values classic elegance and timeless style",
  },
  {
    value: "innovator",
    label: "The Innovator",
    description: "Embraces cutting-edge trends and technology",
  },
  {
    value: "philanthropist",
    label: "The Philanthropist",
    description: "Passionate about giving back and community",
  },
];

const LIFESTYLE_GOALS = [
  { value: "networking", label: "Professional Networking", icon: "🤝" },
  { value: "wellness", label: "Health & Wellness", icon: "🏃‍♀️" },
  { value: "cultural", label: "Cultural Enrichment", icon: "🎨" },
  { value: "family", label: "Family Connections", icon: "👨‍👩‍👧‍👦" },
  { value: "relaxation", label: "Stress Relief & Relaxation", icon: "🧘" },
  { value: "learning", label: "Continuous Learning", icon: "📚" },
  { value: "entertainment", label: "Premium Entertainment", icon: "🎭" },
  { value: "travel", label: "Travel & Experiences", icon: "🌍" },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: undefined,
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    occupation: "",
    interests: [],
    specificInterests: [],
    additionalInterests: [],
    familyMembers: [],
    communicationMethod: "",
    lifestyle: {
      diningPreference: "",
      eventFrequency: "",
      seasonalPreference: "",
      luxuryServices: [],
      specialOccasions: [],
      membershipMotivation: "",
      previousClubExperience: "",
      entertainingStyle: "",
    },
    personalPreferences: {
      profilePhoto: null,
      personalityType: "",
      lifestyleGoals: [],
      timeAvailability: "",
      budgetRange: "",
      travelFrequency: "",
    },
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [zipValidation, setZipValidation] = useState<ZipValidation>({
    isValid: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cities = useMemo(
    () => getCitiesForState(formData.state),
    [formData.state],
  );

  const steps = [
    {
      id: "welcome",
      title: "Welcome to Excellence",
      subtitle: "Begin your journey into luxury",
      icon: Crown,
      fields: [],
    },
    {
      id: "personal",
      title: "Personal Details",
      subtitle: "Your foundation of elegance",
      icon: Star,
      fields: ["fullName", "email", "phone", "dateOfBirth"],
    },
    {
      id: "address",
      title: "Residence Information",
      subtitle: "Your distinguished address",
      icon: MapPin,
      fields: ["streetAddress", "postalCode", "state", "city", "occupation"],
    },
    {
      id: "lifestyle",
      title: "Lifestyle Preferences",
      subtitle: "Curating your perfect experience",
      icon: Diamond,
      fields: ["diningPreference", "eventFrequency", "luxuryServices"],
    },
    {
      id: "personality",
      title: "Personal Style",
      subtitle: "Defining your unique character",
      icon: Sparkles,
      fields: ["personalityType", "lifestyleGoals", "interests"],
    },
    {
      id: "connections",
      title: "Family & Connections",
      subtitle: "Building lasting relationships",
      icon: Heart,
      fields: ["familyMembers", "communicationMethod"],
    },
    {
      id: "finalize",
      title: "Final Touches",
      subtitle: "Completing your membership profile",
      icon: Trophy,
      fields: [],
    },
  ];

  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Auto-populate city/state from ZIP
  const handleZipChange = (zipValue: string) => {
    handleFieldChange("postalCode", zipValue);

    if (zipValue.length >= 5) {
      const { city, state, found } = getCityStateFromZip(zipValue);
      if (found && city && state) {
        setFormData((prev) => ({
          ...prev,
          city: city.toLowerCase().replace(/\s+/g, "-"),
          state: state,
        }));
        setTouchedFields((prev) => new Set(prev).add("city").add("state"));
      }
    }
  };

  // Enhanced validation with luxury context
  const validateField = (name: string, value: any): string | undefined => {
    switch (name) {
      case "fullName":
        if (!value || value.length < 2)
          return "Please provide your distinguished name";
        if (!/^[a-zA-Z\s'-]+$/.test(value))
          return "Names may only contain letters, spaces, hyphens, and apostrophes";
        return undefined;

      case "email":
        if (!value)
          return "Your email address is required for exclusive communications";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Please enter a valid email address";
        return undefined;

      case "phone":
        if (!value) return "Phone number required for concierge services";
        if (!/^[\+]?[1-9][\d]{9,15}$/.test(value.replace(/[\s\-\(\)]/g, "")))
          return "Please provide a valid contact number";
        return undefined;

      case "dateOfBirth":
        if (!value)
          return "Date of birth is required for membership verification";
        const today = new Date();
        const age = today.getFullYear() - value.getFullYear();
        if (age < 21) return "Membership requires a minimum age of 21 years";
        if (age > 120) return "Please verify your date of birth";
        return undefined;

      case "streetAddress":
        if (!value || value.length < 5)
          return "Please provide your complete address";
        return undefined;

      case "postalCode":
        if (!value) return "ZIP code required for location services";
        if (!/^[0-9]{5}(-[0-9]{4})?$/.test(value))
          return "Please enter a valid ZIP code";
        if (!zipValidation.isValid) return zipValidation.message;
        return undefined;

      case "occupation":
        if (!value) return "Occupation helps us personalize your experience";
        return undefined;

      case "interests":
        if (!value || value.length === 0)
          return "Please select your areas of interest";
        return undefined;

      case "communicationMethod":
        if (!value) return "Communication preference required";
        return undefined;

      default:
        return undefined;
    }
  };

  const handleFieldChange = useCallback((name: string, value: any) => {
    if (name.includes(".")) {
      const [section, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section as keyof FormData],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setTouchedFields((prev) => new Set(prev).add(name));

    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }, []);

  const handleInterestToggle = useCallback((interest: string) => {
    const currentInterests = formData.interests;
    const newInterests = currentInterests.includes(interest)
      ? currentInterests.filter((i) => i !== interest)
      : [...currentInterests, interest];
    handleFieldChange("interests", newInterests);
  }, [formData.interests, handleFieldChange]);

  const handleLuxuryServiceToggle = useCallback((service: string) => {
    const currentServices = formData.lifestyle.luxuryServices;
    const newServices = currentServices.includes(service)
      ? currentServices.filter((s) => s !== service)
      : [...currentServices, service];
    handleFieldChange("lifestyle.luxuryServices", newServices);
  }, [formData.lifestyle.luxuryServices, handleFieldChange]);

  const handleLifestyleGoalToggle = useCallback((goal: string) => {
    const currentGoals = formData.personalPreferences.lifestyleGoals;
    const newGoals = currentGoals.includes(goal)
      ? currentGoals.filter((g) => g !== goal)
      : [...currentGoals, goal];
    handleFieldChange("personalPreferences.lifestyleGoals", newGoals);
  }, [formData.personalPreferences.lifestyleGoals, handleFieldChange]);

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API submission
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setShowConfetti(true);

      // Create member record in localStorage for demo purposes
      const memberData = {
        id: `member-${Date.now()}`,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        address: `${formData.streetAddress}, ${formData.city}, ${formData.state} ${formData.postalCode}`,
        tier: "Silver Club", // Default tier for new members
        memberSince: new Date().toISOString(),
        status: "Active",
        avatar: formData.fullName.split(" ").map(n => n[0]).join("").toUpperCase(),
        lastActivity: new Date().toISOString(),
        totalSpent: "$0",
        eventsAttended: 0,
        referrals: 0,
        satisfaction: 5.0,
        tierColor: "from-slate-400 to-slate-500",
        interests: formData.interests,
        occupation: formData.occupation,
        lifestyle: formData.lifestyle,
        personalPreferences: formData.personalPreferences,
        communicationMethod: formData.communicationMethod,
        familyMembers: formData.familyMembers,
      };

      // Store member data in localStorage
      const existingMembers = JSON.parse(localStorage.getItem("chirp-members") || "[]");
      existingMembers.push(memberData);
      localStorage.setItem("chirp-members", JSON.stringify(existingMembers));

      // Set user as a club member
      localStorage.setItem(
        "chirp-user",
        JSON.stringify({
          id: memberData.id,
          role: "club-member",
          name: formData.fullName,
          email: formData.email,
          avatar: memberData.avatar,
          title: "Club Member",
          club: "Riverside Country Club",
          tier: "Silver Club",
          permissions: [],
          preferences: { theme: "light", notifications: true, language: "en" },
          profile: {
            phone: formData.phone,
            address: memberData.address,
            interests: formData.interests
          },
          dashboardData: { metrics: {}, recentActivity: [] },
        }),
      );

      console.log("Premium membership application submitted:", formData);

      // Redirect to member directory after confetti
      setTimeout(() => {
        window.location.href = "/members";
      }, 3000);

    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldStatus = (fieldName: string) => {
    const hasError = !!errors[fieldName];
    const isTouched = touchedFields.has(fieldName);

    if (hasError) return "error";
    if (isTouched && !hasError) return "success";
    return "default";
  };

  const LuxuryFieldWrapper = ({
    children,
    label,
    required = false,
    error,
    info,
    status = "default",
    className = "",
  }: {
    children: React.ReactNode;
    label: string;
    required?: boolean;
    error?: string;
    info?: string;
    status?: "default" | "error" | "success";
    className?: string;
  }) => (
    <div className={`space-y-3 ${className}`}>
      <Label
        className={`text-slate-700 flex items-center gap-2 text-sm font-medium ${required ? "font-semibold" : ""}`}
      >
        {label}
        {required && <span className="text-amber-500">*</span>}
        {info && (
          <div className="group relative">
            <Info className="h-4 w-4 text-slate-400 cursor-help transition-colors group-hover:text-slate-600" />
            <div className="absolute bottom-6 left-0 invisible group-hover:visible bg-slate-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap z-20 shadow-lg">
              {info}
              <div className="absolute top-full left-4 border-4 border-transparent border-t-slate-900"></div>
            </div>
          </div>
        )}
      </Label>
      <div className="relative group">
        {children}
        {status === "success" && (
          <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-emerald-500" />
        )}
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}
    </div>
  );

  const renderWelcomeStep = () => (
    <div className="text-center space-y-8">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 rounded-full blur-3xl opacity-20"></div>
        <Crown className="h-24 w-24 text-amber-500 mx-auto relative z-10" />
      </div>

      <div className="space-y-4">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
          Welcome to Chirp Club
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Embark on a journey of luxury, connection, and unparalleled
          hospitality. Your membership application will be crafted with the
          utmost care and attention to detail.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          {
            icon: Diamond,
            title: "Luxury Experiences",
            description: "Curated events and premium amenities",
          },
          {
            icon: Users,
            title: "Elite Community",
            description: "Connect with distinguished members",
          },
          {
            icon: Award,
            title: "Concierge Service",
            description: "24/7 personalized assistance",
          },
        ].map((feature, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <feature.icon className="h-8 w-8 text-blue-600 mb-4 mx-auto" />
            <h3 className="font-semibold text-slate-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-slate-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <Button
        onClick={nextStep}
        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 mt-8"
      >
        Begin Your Application
        <ChevronRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );

  const renderPersonalStep = () => (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <Star className="h-12 w-12 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">
          Personal Information
        </h2>
        <p className="text-slate-600">
          Let us get to know the distinguished individual behind the application
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <LuxuryFieldWrapper
          label="Full Name"
          required
          error={errors.fullName}
          info="Your name as it appears on official documents"
          status={getFieldStatus("fullName")}
        >
          <Input
            value={formData.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            placeholder="Distinguished Name"
            className={`h-12 border-2 rounded-xl transition-all duration-300 ${
              errors.fullName
                ? "border-red-300 focus:border-red-500 bg-red-50"
                : touchedFields.has("fullName") && !errors.fullName
                  ? "border-emerald-300 focus:border-emerald-500 bg-emerald-50"
                  : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
            }`}
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Email Address"
          required
          error={errors.email}
          info="For exclusive communications and club updates"
          status={getFieldStatus("email")}
        >
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            placeholder="distinguished@example.com"
            className={`h-12 border-2 rounded-xl transition-all duration-300 ${
              errors.email
                ? "border-red-300 focus:border-red-500 bg-red-50"
                : touchedFields.has("email") && !errors.email
                  ? "border-emerald-300 focus:border-emerald-500 bg-emerald-50"
                  : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
            }`}
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Phone Number"
          required
          error={errors.phone}
          info="For concierge services and urgent communications"
          status={getFieldStatus("phone")}
        >
          <Input
            value={formData.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
            className={`h-12 border-2 rounded-xl transition-all duration-300 ${
              errors.phone
                ? "border-red-300 focus:border-red-500 bg-red-50"
                : touchedFields.has("phone") && !errors.phone
                  ? "border-emerald-300 focus:border-emerald-500 bg-emerald-50"
                  : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
            }`}
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Date of Birth"
          required
          error={errors.dateOfBirth}
          info="Minimum age requirement: 21 years"
          status={getFieldStatus("dateOfBirth")}
        >
          <EnhancedDatePicker
            value={formData.dateOfBirth}
            onChange={(date) => handleFieldChange("dateOfBirth", date)}
            placeholder="Select your birth date"
            maxDate={
              new Date(new Date().setFullYear(new Date().getFullYear() - 21))
            }
            showQuickSelect={true}
            className={`h-12 border-2 rounded-xl ${
              errors.dateOfBirth
                ? "border-red-300"
                : touchedFields.has("dateOfBirth") && !errors.dateOfBirth
                  ? "border-emerald-300"
                  : "border-slate-200"
            }`}
          />
        </LuxuryFieldWrapper>
      </div>
    </div>
  );

  const renderAddressStep = () => (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <MapPin className="h-12 w-12 text-blue-600 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">
          Residence Information
        </h2>
        <p className="text-slate-600">
          Your distinguished address for personalized services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="md:col-span-2">
          <LuxuryFieldWrapper
            label="Street Address"
            required
            error={errors.streetAddress}
            info="Include apartment or suite number if applicable"
            status={getFieldStatus("streetAddress")}
          >
            <Input
              value={formData.streetAddress}
              onChange={(e) =>
                handleFieldChange("streetAddress", e.target.value)
              }
              placeholder="123 Distinguished Avenue, Suite 4B"
              className={`h-12 border-2 rounded-xl transition-all duration-300 ${
                errors.streetAddress
                  ? "border-red-300 focus:border-red-500 bg-red-50"
                  : touchedFields.has("streetAddress") && !errors.streetAddress
                    ? "border-emerald-300 focus:border-emerald-500 bg-emerald-50"
                    : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
              }`}
            />
          </LuxuryFieldWrapper>
        </div>

        <LuxuryFieldWrapper
          label="ZIP / Postal Code"
          required
          error={errors.postalCode}
          info="Intelligent location detection - auto-populates city/state"
          status={getFieldStatus("postalCode")}
        >
          <div className="relative">
            <Input
              value={formData.postalCode}
              onChange={(e) => handleZipChange(e.target.value)}
              placeholder="90210"
              maxLength={10}
              className={`h-12 border-2 rounded-xl pr-10 transition-all duration-300 ${
                errors.postalCode
                  ? "border-red-300 focus:border-red-500 bg-red-50"
                  : touchedFields.has("postalCode") && !errors.postalCode
                    ? "border-emerald-300 focus:border-emerald-500 bg-emerald-50"
                    : "border-slate-200 focus:border-blue-500 hover:border-slate-300"
              }`}
            />
            {formData.postalCode && formData.postalCode.length >= 5 && (
              <Zap className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-amber-500 animate-pulse" />
            )}
            {zipValidation.suggestedCity && zipValidation.suggestedState && (
              <div className="absolute top-full left-0 mt-1 p-3 bg-blue-50 border-2 border-blue-200 rounded-xl text-sm text-blue-700 flex items-center gap-2 shadow-lg">
                <MapPin className="h-4 w-4" />
                <span className="font-medium">Auto-detected:</span>{" "}
                {zipValidation.suggestedCity}, {zipValidation.suggestedState}
              </div>
            )}
          </div>
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="State / Province"
          required
          error={errors.state}
          status={getFieldStatus("state")}
        >
          <Combobox
            options={US_STATES}
            value={formData.state}
            onValueChange={(value) => {
              handleFieldChange("state", value);
              handleFieldChange("city", "");
            }}
            placeholder="Select state..."
            searchPlaceholder="Search states..."
            className={`h-12 border-2 rounded-xl ${
              errors.state
                ? "border-red-300"
                : touchedFields.has("state") && !errors.state
                  ? "border-emerald-300"
                  : "border-slate-200"
            }`}
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="City"
          required
          error={errors.city}
          status={getFieldStatus("city")}
        >
          <Combobox
            options={cities}
            value={formData.city}
            onValueChange={(value) => handleFieldChange("city", value)}
            placeholder="Select city..."
            searchPlaceholder="Search cities..."
            disabled={!formData.state}
            className={`h-12 border-2 rounded-xl ${
              errors.city
                ? "border-red-300"
                : touchedFields.has("city") && !errors.city
                  ? "border-emerald-300"
                  : "border-slate-200"
            } ${!formData.state ? "opacity-50" : ""}`}
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Occupation"
          required
          error={errors.occupation}
          info="Helps us understand your lifestyle and preferences"
          status={getFieldStatus("occupation")}
        >
          <Combobox
            options={OCCUPATIONS}
            value={formData.occupation}
            onValueChange={(value) => handleFieldChange("occupation", value)}
            placeholder="Select or type occupation..."
            searchPlaceholder="Search occupations..."
            className={`h-12 border-2 rounded-xl ${
              errors.occupation
                ? "border-red-300"
                : touchedFields.has("occupation") && !errors.occupation
                  ? "border-emerald-300"
                  : "border-slate-200"
            }`}
          />
        </LuxuryFieldWrapper>
      </div>
    </div>
  );

  const renderLifestyleStep = () => (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <Diamond className="h-12 w-12 text-purple-600 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">
          Lifestyle Preferences
        </h2>
        <p className="text-slate-600">
          Curating experiences that match your refined taste
        </p>
      </div>

      <div className="space-y-8">
        <LuxuryFieldWrapper
          label="Dining Preference"
          info="Your culinary interests help us recommend the perfect dining experiences"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LUXURY_DINING_OPTIONS.map((option) => (
              <div
                key={option.value}
                onClick={() =>
                  handleFieldChange("lifestyle.diningPreference", option.value)
                }
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.lifestyle.diningPreference === option.value
                    ? "border-purple-500 bg-purple-50 shadow-lg"
                    : "border-slate-200 hover:border-purple-300"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{option.icon}</span>
                  <h3 className="font-semibold text-slate-900">
                    {option.label}
                  </h3>
                </div>
                <p className="text-sm text-slate-600">{option.description}</p>
              </div>
            ))}
          </div>
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Event Participation"
          info="How frequently would you like to participate in club events?"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EVENT_FREQUENCY_OPTIONS.map((option) => (
              <div
                key={option.value}
                onClick={() =>
                  handleFieldChange("lifestyle.eventFrequency", option.value)
                }
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.lifestyle.eventFrequency === option.value
                    ? "border-purple-500 bg-purple-50 shadow-lg"
                    : "border-slate-200 hover:border-purple-300"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{option.icon}</span>
                  <h3 className="font-semibold text-slate-900">
                    {option.label}
                  </h3>
                </div>
                <p className="text-sm text-slate-600">{option.description}</p>
              </div>
            ))}
          </div>
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Luxury Services of Interest"
          info="Select all premium services that interest you"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {LUXURY_SERVICES.map((service) => (
              <div
                key={service.value}
                onClick={() => handleLuxuryServiceToggle(service.value)}
                className={`p-3 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md text-center ${
                  formData.lifestyle.luxuryServices.includes(service.value)
                    ? "border-purple-500 bg-purple-50 shadow-lg"
                    : "border-slate-200 hover:border-purple-300"
                }`}
              >
                <span className="text-2xl mb-2 block">{service.icon}</span>
                <h4 className="font-medium text-sm text-slate-900">
                  {service.label}
                </h4>
              </div>
            ))}
          </div>
        </LuxuryFieldWrapper>
      </div>
    </div>
  );

  const renderPersonalityStep = () => (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <Sparkles className="h-12 w-12 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">
          Personal Style & Goals
        </h2>
        <p className="text-slate-600">
          Define your unique character and aspirations
        </p>
      </div>

      <div className="space-y-8">
        <LuxuryFieldWrapper
          label="Personality Type"
          info="Help us understand what type of member you are"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PERSONALITY_TYPES.map((type) => (
              <div
                key={type.value}
                onClick={() =>
                  handleFieldChange(
                    "personalPreferences.personalityType",
                    type.value,
                  )
                }
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.personalPreferences.personalityType === type.value
                    ? "border-amber-500 bg-amber-50 shadow-lg"
                    : "border-slate-200 hover:border-amber-300"
                }`}
              >
                <h3 className="font-semibold text-slate-900 mb-2">
                  {type.label}
                </h3>
                <p className="text-sm text-slate-600">{type.description}</p>
              </div>
            ))}
          </div>
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Lifestyle Goals"
          info="What do you hope to achieve through your membership?"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {LIFESTYLE_GOALS.map((goal) => (
              <div
                key={goal.value}
                onClick={() => handleLifestyleGoalToggle(goal.value)}
                className={`p-3 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md text-center ${
                  formData.personalPreferences.lifestyleGoals.includes(
                    goal.value,
                  )
                    ? "border-amber-500 bg-amber-50 shadow-lg"
                    : "border-slate-200 hover:border-amber-300"
                }`}
              >
                <span className="text-2xl mb-2 block">{goal.icon}</span>
                <h4 className="font-medium text-sm text-slate-900">
                  {goal.label}
                </h4>
              </div>
            ))}
          </div>
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="General Interests"
          required
          error={errors.interests}
          info="Select all activities that interest you"
        >
          <div className="flex flex-wrap gap-3">
            {[
              "Golf",
              "Tennis",
              "Dining",
              "Social Events",
              "Fitness",
              "Spa",
              "Swimming",
              "Wine Tasting",
              "Cultural Events",
              "Networking",
            ].map((interest) => (
              <Button
                key={interest}
                type="button"
                variant={
                  formData.interests.includes(interest) ? "default" : "outline"
                }
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  formData.interests.includes(interest)
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg hover:shadow-xl"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-amber-300"
                }`}
                onClick={() => handleInterestToggle(interest)}
              >
                {interest}
              </Button>
            ))}
          </div>
        </LuxuryFieldWrapper>
      </div>
    </div>
  );

  const renderConnectionsStep = () => (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <Heart className="h-12 w-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">
          Family & Communication
        </h2>
        <p className="text-slate-600">
          Building lasting relationships and connections
        </p>
      </div>

      <div className="space-y-8">
        <LuxuryFieldWrapper
          label="Communication Preferences"
          required
          error={errors.communicationMethod}
          info="Choose your preferred method for club communications"
          status={getFieldStatus("communicationMethod")}
        >
          <CommunicationSelector
            value={formData.communicationMethod}
            onValueChange={(value) =>
              handleFieldChange("communicationMethod", value)
            }
          />
        </LuxuryFieldWrapper>

        <LuxuryFieldWrapper
          label="Family Members"
          info="Add family members who will be part of your club experience"
        >
          <div className="space-y-4">
            {formData.familyMembers.map((member, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-slate-50 rounded-xl border-2 border-slate-200"
              >
                <LuxuryFieldWrapper label={`Family Member ${index + 1} Name`}>
                  <Input
                    value={member.name}
                    onChange={(e) => {
                      const updatedFamily = [...formData.familyMembers];
                      updatedFamily[index] = {
                        ...member,
                        name: e.target.value,
                      };
                      setFormData((prev) => ({
                        ...prev,
                        familyMembers: updatedFamily,
                      }));
                    }}
                    placeholder="Full name"
                    className="h-12 border-2 rounded-xl"
                  />
                </LuxuryFieldWrapper>

                <LuxuryFieldWrapper label="Relationship">
                  <Select
                    value={member.relationship}
                    onValueChange={(value) => {
                      const updatedFamily = [...formData.familyMembers];
                      updatedFamily[index] = { ...member, relationship: value };
                      setFormData((prev) => ({
                        ...prev,
                        familyMembers: updatedFamily,
                      }));
                    }}
                  >
                    <SelectTrigger className="h-12 border-2 rounded-xl">
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spouse">Spouse</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="sibling">Sibling</SelectItem>
                      <SelectItem value="partner">Partner</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </LuxuryFieldWrapper>

                <LuxuryFieldWrapper label="Date of Birth" info="Optional">
                  <EnhancedDatePicker
                    value={member.dateOfBirth}
                    onChange={(date) => {
                      const updatedFamily = [...formData.familyMembers];
                      updatedFamily[index] = { ...member, dateOfBirth: date };
                      setFormData((prev) => ({
                        ...prev,
                        familyMembers: updatedFamily,
                      }));
                    }}
                    placeholder="Select birth date"
                    maxDate={new Date()}
                    className="h-12 border-2 rounded-xl"
                  />
                </LuxuryFieldWrapper>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData((prev) => ({
                  ...prev,
                  familyMembers: [
                    ...prev.familyMembers,
                    { name: "", relationship: "", dateOfBirth: undefined },
                  ],
                }));
              }}
              className="w-full border-2 border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400 h-12 rounded-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Family Member
            </Button>
          </div>
        </LuxuryFieldWrapper>
      </div>
    </div>
  );

  const renderFinalizeStep = () => (
    <div className="text-center space-y-8">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-full blur-3xl opacity-20"></div>
        <Trophy className="h-24 w-24 text-amber-500 mx-auto relative z-10" />
      </div>

      <div className="space-y-4">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
          Application Complete
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Your premium membership application has been crafted with excellence.
          Review your details and submit to begin your exclusive club
          experience.
        </p>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border-2 border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">
          Application Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Name</p>
            <p className="font-medium text-slate-900">{formData.fullName}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Email</p>
            <p className="font-medium text-slate-900">{formData.email}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Location</p>
            <p className="font-medium text-slate-900">
              {formData.city && formData.state
                ? `${formData.city}, ${formData.state}`
                : "Not specified"}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Interests</p>
            <p className="font-medium text-slate-900">
              {formData.interests.length} selected
            </p>
          </div>
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={isSubmitting}
        className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white px-12 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
            Processing Application...
          </>
        ) : (
          <>
            Submit Premium Application
            <Crown className="ml-3 h-5 w-5" />
          </>
        )}
      </Button>

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500 opacity-10 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="text-6xl animate-bounce">🎉</div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return renderWelcomeStep();
      case 1:
        return renderPersonalStep();
      case 2:
        return renderAddressStep();
      case 3:
        return renderLifestyleStep();
      case 4:
        return renderPersonalityStep();
      case 5:
        return renderConnectionsStep();
      case 6:
        return renderFinalizeStep();
      default:
        return renderWelcomeStep();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Cinematic Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>

        <div className="relative z-10 px-8 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center text-white space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Premium Membership Application
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Crafting your path to luxury, connection, and unparalleled
                hospitality
              </p>
            </div>

            {/* Luxury Progress Bar */}
            <div className="mt-12 max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-blue-100 font-medium">
                  Step {currentStep + 1} of {totalSteps}
                </span>
                <span className="text-blue-100 font-medium">
                  {Math.round(progress)}% Complete
                </span>
              </div>

              <div className="relative">
                <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full transition-all duration-700 ease-out shadow-lg"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <div className="flex justify-between mt-6">
                  {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isCompleted = index < currentStep;
                    const isCurrent = index === currentStep;

                    return (
                      <div
                        key={step.id}
                        className="flex flex-col items-center space-y-2"
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isCompleted
                              ? "bg-emerald-500 text-white shadow-lg"
                              : isCurrent
                                ? "bg-white text-blue-600 shadow-xl ring-4 ring-white/30"
                                : "bg-white/20 text-white/60"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-6 h-6" />
                          ) : (
                            <Icon className="w-6 h-6" />
                          )}
                        </div>
                        <div className="text-center">
                          <p
                            className={`text-sm font-medium ${isCurrent ? "text-white" : "text-blue-100"}`}
                          >
                            {step.title}
                          </p>
                          <p className="text-xs text-blue-200 hidden md:block">
                            {step.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-12">
        <Card className="max-w-6xl mx-auto bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
          <CardContent className="p-12">
            {renderCurrentStep()}

            {/* Navigation */}
            {currentStep > 0 && currentStep < totalSteps - 1 && (
              <div className="flex justify-between items-center pt-12 mt-12 border-t border-slate-200">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="px-6 py-3 rounded-xl border-2 border-slate-300 hover:border-slate-400 text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Previous
                </Button>

                <div className="text-center">
                  <p className="text-sm text-slate-500">
                    {Object.keys(errors).length > 0 && (
                      <span className="text-red-600 flex items-center justify-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        Please complete all required fields
                      </span>
                    )}
                  </p>
                </div>

                <Button
                  onClick={nextStep}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Continue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
