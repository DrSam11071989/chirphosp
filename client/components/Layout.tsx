import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Users,
  BarChart3,
  MessageSquare,
  Settings,
  UserPlus,
  LogOut,
  Crown,
  Sparkles,
  Diamond,
  Star,
  Bell,
  Search,
  ChevronRight,
  Activity,
  TrendingUp,
  Award,
  Shield,
  Coffee,
  Calendar,
  RefreshCw,
  Eye,
  User,
  Menu,
  X,
  Building,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import ChirpLogo from "./ChirpLogo";
import AIChatbot from "./AIChatbot";
import { type UserPersona, demoUsers } from "@/data/personas";

interface LayoutProps {
  children: React.ReactNode;
}

const navigation = [
  {
    name: "Executive Dashboard",
    href: "/dashboard",
    icon: BarChart3,
    description: "Analytics & insights",
    roles: ["club-admin", "chirp-admin"],
  },
  {
    name: "Event Management",
    href: "/events",
    icon: Calendar,
    description: "Create & manage events",
    roles: ["club-admin", "chirp-admin"],
  },
  {
    name: "Member Induction",
    href: "/onboarding",
    icon: UserPlus,
    description: "Elite member induction process",
    roles: ["club-admin", "club-member", "chirp-admin"],
  },
  {
    name: "Support Tickets",
    href: "/support",
    icon: Headphones,
    description: "Member support & assistance",
    roles: ["club-admin", "chirp-admin"],
  },
  {
    name: "Feedback Analytics",
    href: "/feedback",
    icon: MessageSquare,
    description: "Feedback & satisfaction analytics",
    roles: ["club-admin", "chirp-admin"],
  },
  {
    name: "Share Feedback",
    href: "/member-feedback",
    icon: MessageSquare,
    description: "Submit your feedback",
    roles: ["club-member"],
  },
  {
    name: "Member Directory",
    href: "/members",
    icon: Users,
    description: "Member management",
    roles: ["club-admin", "chirp-admin"],
  },
  {
    name: "Club Management",
    href: "/clubs",
    icon: Building,
    description: "Add & manage clubs",
    roles: ["chirp-admin"],
  },
  {
    name: "User Preferences",
    href: "/preferences",
    icon: User,
    description: "Personal settings",
    roles: ["club-member"],
  },
  {
    name: "Platform Settings",
    href: "/settings",
    icon: Settings,
    description: "System configuration",
    roles: ["club-admin", "chirp-admin"],
  },
];

const quickStats = [
  {
    label: "Active Members",
    value: "2,847",
    trend: "+12%",
    color: "text-blue-600",
  },
  {
    label: "Events Today",
    value: "8",
    trend: "+25%",
    color: "text-emerald-600",
  },
  {
    label: "Satisfaction",
    value: "4.8",
    trend: "+0.3",
    color: "text-amber-600",
  },
];

const liveNotifications = [
  {
    type: "success",
    message: "Alexander completed onboarding",
    time: "2m ago",
    icon: UserPlus,
  },
  {
    type: "info",
    message: "Wine tasting at 85% capacity",
    time: "8m ago",
    icon: Calendar,
  },
  {
    type: "success",
    message: "5⭐ spa review from Victoria",
    time: "15m ago",
    icon: Star,
  },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showPersonaSwitcher, setShowPersonaSwitcher] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const handlePersonaSwitch = (user: UserPersona) => {
    localStorage.setItem("chirp-user", JSON.stringify(user));
    setCurrentUser(user);
    setShowPersonaSwitcher(false);

    // Redirect based on user role
    switch (user.role) {
      case "club-admin":
        window.location.href = "/dashboard";
        break;
      case "club-member":
        window.location.href = "/preferences";
        break;
      case "chirp-admin":
        window.location.href = "/dashboard";
        break;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("chirp-user");
    window.location.href = "/";
  };

  const filteredNavigation = navigation.filter(
    (item) => !currentUser || item.roles.includes(currentUser.role),
  );

  const getUserTierColor = (tier?: string) => {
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

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "club-admin":
        return Users;
      case "club-member":
        return Star;
      case "chirp-admin":
        return Settings;
      default:
        return User;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Luxury Sidebar */}
      <div
        className={cn(
          "flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-2xl relative transition-all duration-300 h-screen overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent",
          isSidebarOpen ? "w-80" : "w-20 lg:w-80",
        )}
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-amber-500/10"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-full blur-2xl"></div>

        {/* Premium Header */}
        <div className="relative z-10 p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div
              className={cn(
                "flex items-center gap-3",
                !isSidebarOpen && "lg:flex hidden",
              )}
            >
              <div
                onClick={() => (window.location.href = "/")}
                className="cursor-pointer"
              >
                <ChirpLogo
                  variant="compact"
                  className="h-8 w-auto filter brightness-0 invert hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-xs text-emerald-400 font-medium">
                  LIVE
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-red-300 hover:text-white hover:bg-red-500/20 border border-red-300/30"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-white hover:bg-white/10"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className={cn("relative", !isSidebarOpen && "lg:block hidden")}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search members, events..."
              className="w-full pl-10 bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:bg-white/20 focus:border-white/30 rounded-xl"
            />
          </div>
        </div>

        {/* Current User & Profile */}
        {currentUser && (
          <div className="relative z-10 p-6 border-b border-white/10">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Current User
              </h3>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getUserTierColor(currentUser.tier)} flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/20`}
                    >
                      {currentUser.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {currentUser.name}
                      </p>
                      <p className="text-xs text-slate-300">
                        {currentUser.title}
                      </p>
                      {currentUser.tier && (
                        <Badge
                          className={`text-xs bg-gradient-to-r ${getUserTierColor(currentUser.tier)} text-white mt-1`}
                        >
                          {currentUser.tier}
                        </Badge>
                      )}
                      {currentUser.club && (
                        <p className="text-xs text-slate-400 mt-1">
                          {currentUser.club}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 text-xs"
                      onClick={() =>
                        setShowPersonaSwitcher(!showPersonaSwitcher)
                      }
                    >
                      <RefreshCw className="w-3 h-3 mr-2" />
                      Switch Persona
                    </Button>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20 text-xs"
                        title="View Profile"
                      >
                        <User className="w-3 h-3 mr-1" />
                        Profile
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-red-500/20 border-red-400/30 text-red-200 hover:bg-red-500/30 hover:text-white text-xs"
                        onClick={handleLogout}
                        title="Logout"
                      >
                        <LogOut className="w-3 h-3 mr-1" />
                        Logout
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Persona Switcher Dropdown */}
        {showPersonaSwitcher && (
          <div className="absolute top-64 left-6 right-6 z-50 bg-white rounded-xl shadow-2xl border border-slate-200 p-4 space-y-3">
            <h4 className="font-semibold text-slate-900 text-sm">
              Switch Demo Persona
            </h4>
            {demoUsers.map((user, index) => {
              const RoleIcon = getRoleIcon(user.role);
              return (
                <button
                  key={index}
                  onClick={() => handlePersonaSwitch(user)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left"
                >
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-br ${getUserTierColor(user.tier)} flex items-center justify-center text-white font-bold text-xs`}
                  >
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-600">{user.title}</p>
                  </div>
                  <RoleIcon className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Stats */}
        <div
          className={cn(
            "relative z-10 p-6 border-b border-white/10",
            !isSidebarOpen && "lg:block hidden",
          )}
        >
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Live Metrics
          </h3>
          <div className="space-y-3">
            {quickStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">{stat.label}</p>
                  <p className="text-lg font-bold text-white">{stat.value}</p>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-emerald-400" />
                  <span className="text-xs text-emerald-400 font-medium">
                    {stat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 px-6 py-6 space-y-2">
          <h3
            className={cn(
              "text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4",
              !isSidebarOpen && "lg:block hidden",
            )}
          >
            Navigation
          </h3>
          {filteredNavigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 relative overflow-hidden",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                    : "text-slate-300 hover:bg-white/10 hover:text-white",
                )}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-100"></div>
                )}
                <div className="relative z-10 flex items-center w-full">
                  <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div
                    className={cn(
                      "flex-1",
                      !isSidebarOpen && "lg:block hidden",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <p className="text-xs opacity-75 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  {!isActive && (
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity",
                        !isSidebarOpen && "lg:block hidden",
                      )}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Live Notifications */}
        <div
          className={cn(
            "relative z-10 p-6 border-t border-white/10",
            !isSidebarOpen && "lg:block hidden",
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Live Updates
            </h3>
            <Bell className="h-4 w-4 text-slate-400" />
          </div>
          <div className="space-y-3 max-h-32 overflow-y-auto">
            {liveNotifications.map((notification, index) => {
              const Icon = notification.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
                >
                  <Icon className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-300 truncate">
                      {notification.message}
                    </p>
                    <p className="text-xs text-slate-500">
                      {notification.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Platform Status */}
        <div className="relative z-10 p-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse"></div>
            </div>
            <div className={cn("flex-1", !isSidebarOpen && "lg:block hidden")}>
              <p className="text-sm font-medium text-white">System Status</p>
              <p className="text-xs text-emerald-400">
                All Systems Operational
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-xs text-emerald-400 font-medium">
                99.9%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto relative">
        {/* Premium Content Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30"></div>
        <div className="relative z-10">{children}</div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  );
}
