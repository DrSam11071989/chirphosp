import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Bell,
  Mail,
  Phone,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  Calendar,
  Heart,
  Star,
  Coffee,
  Wine,
  Utensils,
  Car,
  Plane,
  Palette,
  Monitor,
  Smartphone,
  Volume2,
  VolumeX,
  Crown,
  Shield,
  MapPin,
  Clock,
  Camera,
  Edit3,
  CheckCircle,
  AlertCircle,
  Info,
  Settings,
  MessageSquare,
  ArrowRight,
  Send,
  TrendingUp,
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

export default function UserPreferences() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate save
    setIsSaving(false);
  };

  const preferencesTabs = [
    {
      id: "profile",
      title: "Profile",
      icon: User,
      description: "Personal information and details",
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      description: "Communication preferences",
    },
    {
      id: "privacy",
      title: "Privacy",
      icon: Shield,
      description: "Data and privacy settings",
    },
    {
      id: "interests",
      title: "Interests",
      icon: Heart,
      description: "Activity preferences",
    },
    {
      id: "feedback",
      title: "Feedback",
      icon: MessageSquare,
      description: "Share your experiences",
    },
  ];

  const interestCategories = [
    {
      category: "Recreational Activities",
      interests: [
        { name: "Golf", icon: "🏌️", selected: true },
        { name: "Tennis", icon: "🎾", selected: true },
        { name: "Swimming", icon: "🏊", selected: false },
        { name: "Fitness", icon: "💪", selected: true },
      ],
    },
    {
      category: "Dining & Entertainment",
      interests: [
        { name: "Fine Dining", icon: "🍽️", selected: true },
        { name: "Wine Tasting", icon: "🍷", selected: true },
        { name: "Cocktail Events", icon: "🍸", selected: false },
        { name: "Live Music", icon: "🎵", selected: true },
      ],
    },
    {
      category: "Social Events",
      interests: [
        { name: "Networking", icon: "🤝", selected: true },
        { name: "Charity Events", icon: "❤️", selected: false },
        { name: "Cultural Events", icon: "🎭", selected: true },
        { name: "Family Events", icon: "👨‍👩‍👧‍👦", selected: true },
      ],
    },
    {
      category: "Wellness & Lifestyle",
      interests: [
        { name: "Spa Services", icon: "🧖‍♀️", selected: true },
        { name: "Yoga Classes", icon: "🧘", selected: false },
        { name: "Meditation", icon: "🕯️", selected: false },
        { name: "Wellness Workshops", icon: "��", selected: true },
      ],
    },
  ];

  const notificationSettings = [
    {
      category: "Club Communications",
      settings: [
        {
          name: "Event invitations",
          enabled: true,
          description: "Upcoming club events and activities",
        },
        {
          name: "Dining reservations",
          enabled: true,
          description: "Restaurant availability and confirmations",
        },
        {
          name: "Member announcements",
          enabled: true,
          description: "Important club news and updates",
        },
        {
          name: "Special offers",
          enabled: false,
          description: "Exclusive member discounts and promotions",
        },
      ],
    },
    {
      category: "Personal Activity",
      settings: [
        {
          name: "Booking confirmations",
          enabled: true,
          description: "Confirmations for reservations and bookings",
        },
        {
          name: "Activity reminders",
          enabled: true,
          description: "Reminders for upcoming activities",
        },
        {
          name: "Payment notifications",
          enabled: true,
          description: "Billing and payment confirmations",
        },
        {
          name: "Account updates",
          enabled: false,
          description: "Changes to your account or membership",
        },
      ],
    },
  ];

  const getTierColor = (tier?: string) => {
    switch (tier) {
      case "Platinum Elite":
        return "from-amber-500 to-yellow-500";
      case "Gold Preferred":
        return "from-yellow-500 to-amber-500";
      case "Silver Club":
        return "from-slate-400 to-slate-500";
      default:
        return "from-blue-500 to-purple-500";
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-8">
      {currentUser && (
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <User className="w-6 h-6 text-blue-500" />
            Personal Information
          </h3>

          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <div
                className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${getTierColor(currentUser.tier)} flex items-center justify-center text-white font-bold text-2xl shadow-lg border-4 border-white`}
              >
                {currentUser.avatar}
              </div>
              <Button
                size="sm"
                className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-blue-500 hover:bg-blue-600"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {currentUser.name}
              </h2>
              <p className="text-slate-600">{currentUser.title}</p>
              {currentUser.tier && (
                <Badge
                  className={`bg-gradient-to-r ${getTierColor(currentUser.tier)} text-white mt-2`}
                >
                  <Crown className="w-3 h-3 mr-1" />
                  {currentUser.tier}
                </Badge>
              )}
              {currentUser.club && (
                <p className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {currentUser.club}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-slate-700 font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                defaultValue={currentUser.name}
                className="h-12 border-2 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                defaultValue={currentUser.email}
                className="h-12 border-2 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-700 font-medium">
                Phone Number
              </Label>
              <Input
                id="phone"
                defaultValue={currentUser.profile.phone}
                className="h-12 border-2 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-700 font-medium">
                Professional Title
              </Label>
              <Input
                id="title"
                defaultValue={currentUser.title}
                className="h-12 border-2 rounded-xl"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="address" className="text-slate-700 font-medium">
                Address
              </Label>
              <Input
                id="address"
                defaultValue={currentUser.profile.address}
                className="h-12 border-2 rounded-xl"
              />
            </div>
          </div>

          {currentUser.profile.familyMembers &&
            currentUser.profile.familyMembers.length > 0 && (
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">
                  Family Members
                </h4>
                <div className="space-y-3">
                  {currentUser.profile.familyMembers.map((member, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-slate-900">
                          {member.name}
                        </p>
                        <p className="text-sm text-slate-600">
                          {member.relationship}
                          {member.age && ` • ${member.age} years old`}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit3 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      )}
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Bell className="w-6 h-6 text-amber-500" />
          Notification Preferences
        </h3>

        <div className="space-y-6">
          {notificationSettings.map((category, index) => (
            <Card key={index} className="border-2 border-slate-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-slate-900">
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.settings.map((setting, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900">
                          {setting.name}
                        </span>
                        <Switch checked={setting.enabled} />
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        {setting.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Mail className="w-5 h-5 text-blue-500" />
          Communication Channels
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-slate-200">
            <CardContent className="p-6 text-center space-y-4">
              <Mail className="w-12 h-12 text-blue-500 mx-auto" />
              <h4 className="font-semibold text-slate-900">
                Email Notifications
              </h4>
              <Switch defaultChecked />
              <p className="text-sm text-slate-600">
                Primary communication method
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200">
            <CardContent className="p-6 text-center space-y-4">
              <Phone className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="font-semibold text-slate-900">SMS Alerts</h4>
              <Switch />
              <p className="text-sm text-slate-600">
                Urgent notifications only
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200">
            <CardContent className="p-6 text-center space-y-4">
              <Bell className="w-12 h-12 text-amber-500 mx-auto" />
              <h4 className="font-semibold text-slate-900">
                Push Notifications
              </h4>
              <Switch defaultChecked />
              <p className="text-sm text-slate-600">Mobile app notifications</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderInterestsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500" />
          Activity Interests
        </h3>
        <p className="text-slate-600 mb-8">
          Select your interests to receive personalized event recommendations
          and club communications.
        </p>

        <div className="space-y-8">
          {interestCategories.map((category, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">
                {category.category}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.interests.map((interest, idx) => (
                  <Card
                    key={idx}
                    className={`border-2 transition-all duration-200 cursor-pointer hover:shadow-lg ${
                      interest.selected
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl mb-2">{interest.icon}</div>
                      <p className="font-medium text-slate-900 text-sm">
                        {interest.name}
                      </p>
                      {interest.selected && (
                        <CheckCircle className="w-4 h-4 text-blue-500 mx-auto mt-2" />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Shield className="w-6 h-6 text-slate-600" />
          Privacy & Security
        </h3>

        <div className="space-y-6">
          <Card className="border-2 border-slate-200">
            <CardContent className="p-6">
              <h4 className="font-semibold text-slate-900 mb-4">
                Profile Visibility
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      Show profile to other members
                    </span>
                    <p className="text-xs text-slate-600">
                      Allow other club members to view your profile
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      Include in member directory
                    </span>
                    <p className="text-xs text-slate-600">
                      Appear in searchable member listings
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      Show activity status
                    </span>
                    <p className="text-xs text-slate-600">
                      Display when you're active at the club
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200">
            <CardContent className="p-6">
              <h4 className="font-semibold text-slate-900 mb-4">
                Data Preferences
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      Analytics & insights
                    </span>
                    <p className="text-xs text-slate-600">
                      Help improve club services with anonymous usage data
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      Marketing communications
                    </span>
                    <p className="text-xs text-slate-600">
                      Receive promotional offers and club marketing
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200">
            <CardContent className="p-6 space-y-6">
              <h4 className="font-semibold text-slate-900">Change Password</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="currentPassword"
                    className="text-slate-700 font-medium"
                  >
                    Current Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showPassword ? "text" : "password"}
                      className="h-12 border-2 rounded-xl pr-10"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="newPassword"
                    className="text-slate-700 font-medium"
                  >
                    New Password
                  </Label>
                  <Input
                    id="newPassword"
                    type="password"
                    className="h-12 border-2 rounded-xl"
                  />
                </div>
              </div>

              <Button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                <Lock className="w-4 h-4 mr-2" />
                Update Password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderFeedbackTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-emerald-600" />
          Member Feedback & Experience
        </h3>
        <p className="text-slate-600 mb-8">
          Share your experiences and help us maintain the exceptional standards that define our club.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Submit New Feedback */}
          <Card className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Send className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                Share Your Experience
              </h4>
              <p className="text-slate-600 mb-6">
                Your feedback helps us create exceptional experiences for all members. Every insight matters.
              </p>
              <Button
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
                onClick={() => window.location.href = "/member-feedback"}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Submit Feedback
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Feedback History */}
          <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                Your Feedback History
              </h4>
              <p className="text-slate-600 mb-6">
                View your previous feedback submissions and see how we've responded to your suggestions.
              </p>
              <Button
                variant="outline"
                className="w-full border-2 border-blue-300 text-blue-700 hover:bg-blue-50"
                onClick={() => {
                  const feedbackHistory = JSON.parse(localStorage.getItem("chirp-feedback") || "[]");
                  const userFeedback = feedbackHistory.filter((f: any) => f.memberId === currentUser?.id);
                  alert(`You have submitted ${userFeedback.length} feedback items. Feature coming soon!`);
                }}
              >
                <Clock className="w-4 h-4 mr-2" />
                View History
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 border-slate-200">
          <CardContent className="p-6">
            <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Feedback Guidelines
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-slate-900 mb-2">What We Value</h5>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• Specific details about your experiences</li>
                  <li>• Constructive suggestions for improvement</li>
                  <li>• Recognition of exceptional service</li>
                  <li>• Honest and respectful communication</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-slate-900 mb-2">Our Response</h5>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• 24-hour review by management team</li>
                  <li>• Personal follow-up when requested</li>
                  <li>• Continuous improvement implementation</li>
                  <li>• Anonymous options available</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCurrentTab = () => {
    switch (activeTab) {
      case "profile":
        return renderProfileTab();
      case "notifications":
        return renderNotificationsTab();
      case "interests":
        return renderInterestsTab();
      case "privacy":
        return renderPrivacyTab();
      case "feedback":
        return renderFeedbackTab();
      default:
        return renderProfileTab();
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Settings className="h-8 w-8 text-blue-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    User Preferences
                  </h1>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Customize your club experience and manage your personal
                  settings
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Preferences Navigation */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-2xl sticky top-8">
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-6">Preferences</h3>
                <nav className="space-y-2">
                  {preferencesTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <div
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left cursor-pointer ${
                          activeTab === tab.id
                            ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-medium">{tab.title}</p>
                          <p
                            className={`text-xs ${
                              activeTab === tab.id
                                ? "text-white/80"
                                : "text-slate-500"
                            }`}
                          >
                            {tab.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Preferences Content */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-2xl">
              <CardContent className="p-8">{renderCurrentTab()}</CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
