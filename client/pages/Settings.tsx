import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Settings as SettingsIcon,
  Crown,
  Shield,
  Sparkles,
  Bell,
  Mail,
  Phone,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  Download,
  Upload,
  Calendar,
  CreditCard,
  Users,
  BarChart3,
  MessageSquare,
  Star,
  Award,
  Target,
  Zap,
  Coffee,
  Wine,
  Utensils,
  Car,
  MapPin,
  Clock,
  Palette,
  Monitor,
  Smartphone,
  Tablet,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronDown,
  Plus,
  X,
  Check,
  AlertTriangle,
  Info,
  HelpCircle,
  ExternalLink,
  Database,
  Key,
  FileText,
  Wifi,
  Server,
  Activity,
  TrendingUp,
} from "lucide-react";

const settingsCategories = [
  {
    id: "general",
    title: "General Settings",
    icon: SettingsIcon,
    description: "Basic club configuration and preferences",
    color: "from-blue-500 to-purple-500",
  },
  {
    id: "members",
    title: "Member Management",
    icon: Users,
    description: "Member policies, tiers, and onboarding",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "notifications",
    title: "Notifications",
    icon: Bell,
    description: "Communication preferences and alerts",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "billing",
    title: "Billing & Payments",
    icon: CreditCard,
    description: "Payment methods and billing settings",
    color: "from-rose-500 to-pink-500",
  },
  {
    id: "security",
    title: "Security & Privacy",
    icon: Shield,
    description: "Access control and data protection",
    color: "from-slate-600 to-slate-700",
  },
  {
    id: "integrations",
    title: "Integrations",
    icon: Zap,
    description: "Third-party services and API settings",
    color: "from-purple-500 to-indigo-500",
  },
];

export default function Settings() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate save
    setIsSaving(false);
  };

  const renderCurrentCategory = () => {
    switch (activeCategory) {
      case "general":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Crown className="w-6 h-6 text-amber-500" />
                Club Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="clubName"
                    className="text-slate-700 font-medium"
                  >
                    Club Name
                  </Label>
                  <Input
                    id="clubName"
                    defaultValue="Chirp Club & Hospitality"
                    className="h-12 border-2 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="tagline"
                    className="text-slate-700 font-medium"
                  >
                    Tagline
                  </Label>
                  <Input
                    id="tagline"
                    defaultValue="Luxury Redefined"
                    className="h-12 border-2 rounded-xl"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label
                    htmlFor="description"
                    className="text-slate-700 font-medium"
                  >
                    Description
                  </Label>
                  <textarea
                    id="description"
                    defaultValue="An exclusive members-only club offering unparalleled hospitality experiences in an elegant setting."
                    rows={3}
                    className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "members":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-emerald-500" />
                Membership Management
              </h3>
              <Card className="border-2 border-slate-200">
                <CardContent className="p-6">
                  <p className="text-slate-600">
                    Configure membership tiers, policies, and access controls.
                  </p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">
                        Require application review
                      </span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">
                        Email verification required
                      </span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">
                        Guest access allowed
                      </span>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Bell className="w-6 h-6 text-amber-500" />
                Notification Preferences
              </h3>
              <Card className="border-2 border-slate-200">
                <CardContent className="p-6">
                  <p className="text-slate-600 mb-4">
                    Manage how and when you receive notifications.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          Email Notifications
                        </span>
                        <p className="text-xs text-slate-600">
                          Daily digest and urgent alerts
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          SMS Alerts
                        </span>
                        <p className="text-xs text-slate-600">
                          Emergency notifications only
                        </p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          Push Notifications
                        </span>
                        <p className="text-xs text-slate-600">
                          Real-time app notifications
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "billing":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-rose-500" />
                Billing & Payment Methods
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-2 border-slate-200">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-slate-900 mb-4">
                      Current Plan
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                        <div>
                          <p className="font-semibold text-slate-900">
                            Enterprise Plan
                          </p>
                          <p className="text-sm text-slate-600">
                            Up to 5,000 members
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-slate-900">
                            $2,499
                          </p>
                          <p className="text-sm text-slate-600">per month</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-slate-200">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-slate-900 mb-4">
                      Payment Methods
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border-2 border-emerald-200 bg-emerald-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-6 h-6 text-emerald-600" />
                          <div>
                            <p className="font-medium text-slate-900">
                              **** **** **** 4242
                            </p>
                            <p className="text-sm text-slate-600">
                              Expires 12/26
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-700">
                          Primary
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-slate-600" />
                Security Configuration
              </h3>
              <Card className="border-2 border-slate-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          Two-Factor Authentication
                        </span>
                        <p className="text-xs text-slate-600">
                          Add extra security to your account
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          Session Management
                        </span>
                        <p className="text-xs text-slate-600">
                          Control active sessions
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-900">
                          Data Encryption
                        </span>
                        <p className="text-xs text-slate-600">
                          Encrypt sensitive information
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "integrations":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-purple-500" />
                Connected Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Jonas POS", status: "Connected", icon: BarChart3 },
                  { name: "ForeTees", status: "Connected", icon: Calendar },
                  { name: "Power BI", status: "Connected", icon: TrendingUp },
                  { name: "Pace Setter", status: "Connected", icon: Zap },
                ].map((service, index) => (
                  <Card key={index} className="border-2 border-slate-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <service.icon className="w-8 h-8 text-slate-600" />
                        <Badge className="bg-emerald-100 text-emerald-700">
                          {service.status}
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-slate-900">
                        {service.name}
                      </h4>
                      <p className="text-sm text-slate-600 mt-2">
                        Integration active
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Settings
              </h2>
              <p className="text-slate-600">
                Select a category to configure settings.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <SettingsIcon className="h-8 w-8 text-indigo-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Club Settings
                  </h1>
                </div>
                <p className="text-xl text-indigo-100 max-w-2xl">
                  Comprehensive configuration and management controls
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-lg"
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
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-2xl sticky top-8">
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-6">
                  Settings Categories
                </h3>
                <nav className="space-y-2">
                  {settingsCategories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <div
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left cursor-pointer ${
                          activeCategory === category.id
                            ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-medium">{category.title}</p>
                          <p
                            className={`text-xs ${
                              activeCategory === category.id
                                ? "text-white/80"
                                : "text-slate-500"
                            }`}
                          >
                            {category.description}
                          </p>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 ${
                            activeCategory === category.id
                              ? "text-white"
                              : "text-slate-400"
                          }`}
                        />
                      </div>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-2xl">
              <CardContent className="p-8">
                {renderCurrentCategory()}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
