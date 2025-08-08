import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Users,
  Heart,
  Star,
  Award,
  Zap,
  Shield,
  Crown,
  CheckCircle,
  Trophy,
  Eye,
  Activity,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  User,
  Building2,
  Settings,
  Globe,
  ArrowDown,
  Facebook,
  Instagram,
  Sparkles,
  Diamond,
  Plane,
  Wine,
  Calendar,
  Phone,
  MapPin,
  X,
} from "lucide-react";
import ChirpLogo from "@/components/ChirpLogo";

type AuthMode = "login" | "register" | "admin";
type UserRole = "chirp-admin" | "club-admin" | "club-member";

interface LoginCredentials {
  email: string;
  password: string;
  role?: UserRole;
}

interface RegistrationData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  clubName?: string;
  adminCode?: string;
}

const heroFeatures = [
  {
    icon: Diamond,
    title: "Luxury Experiences",
    description: "Curated events and premium amenities for distinguished members",
  },
  {
    icon: Users,
    title: "Elite Community",
    description: "Connect with like-minded individuals in an exclusive environment",
  },
  {
    icon: Award,
    title: "Concierge Service",
    description: "24/7 personalized assistance for all your hospitality needs",
  },
  {
    icon: Shield,
    title: "World-Class Security",
    description: "Enterprise-grade security protecting your privacy and data",
  },
] as const;

const testimonials = [
  {
    quote: "Chirp has transformed our member experience completely. The platform's elegance matches our club's standards perfectly.",
    author: "Victoria Ashworth",
    role: "Member",
    club: "Riverside Country Club",
    rating: 5,
  },
  {
    quote: "The operational efficiency and member insights have elevated our service quality to unprecedented levels.",
    author: "Sarah Martinez",
    role: "General Manager", 
    club: "Oceanview Golf Resort",
    rating: 5,
  },
  {
    quote: "Every interaction through Chirp feels premium and personalized. It's exactly what our members deserve.",
    author: "Alexander Pemberton III",
    role: "Platinum Elite Member",
    club: "Metropolitan Tennis Club", 
    rating: 5,
  },
] as const;

export default function Index(): JSX.Element {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loginData, setLoginData] = useState<LoginCredentials>({ email: "", password: "" });
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    clubName: "",
    adminCode: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setErrors({});

    try {
      // Default login credentials - support both username and email
      const defaultCredentials = [
        { email: "admin", password: "admin", role: "chirp-admin" as UserRole },
        { email: "manager", password: "manager", role: "club-admin" as UserRole },
        { email: "member", password: "member", role: "club-member" as UserRole },
        // Also support alternative usernames
        { email: "clubadmin", password: "clubadmin", role: "club-admin" as UserRole },
        { email: "admin@chirp.com", password: "admin", role: "chirp-admin" as UserRole },
        { email: "manager@riverside.club", password: "manager", role: "club-admin" as UserRole },
        { email: "member@riverside.club", password: "member", role: "club-member" as UserRole },
      ];

      // For demo credentials, skip validation
      const isDefaultCredential = defaultCredentials.some(
        cred => cred.email === credentials.email && cred.password === credentials.password
      );

      if (!isDefaultCredential) {
        // Validate credentials only for non-demo logins
        if (!validateEmail(credentials.email)) {
          setErrors({ email: "Please enter a valid email address" });
          return;
        }

        if (!validatePassword(credentials.password)) {
          setErrors({ password: "Password must be at least 8 characters" });
          return;
        }
      }

      // Check for default credentials first
      const defaultCred = defaultCredentials.find(
        cred => cred.email === credentials.email && cred.password === credentials.password
      );

      if (defaultCred) {
        const userData = {
          id: `${defaultCred.role}-${Date.now()}`,
          role: defaultCred.role,
          name: defaultCred.role === "chirp-admin" ? "Platform Administrator"
                : defaultCred.role === "club-admin" ? "Club Administrator"
                : "Club Member",
          email: defaultCred.role === "chirp-admin" ? "admin@chirp.com"
                : defaultCred.role === "club-admin" ? "admin@riverside.club"
                : "member@riverside.club",
          avatar: defaultCred.role === "chirp-admin" ? "PA"
                 : defaultCred.role === "club-admin" ? "CA"
                 : "CM",
          title: defaultCred.role === "chirp-admin" ? "Platform Administrator"
                : defaultCred.role === "club-admin" ? "Club Administrator"
                : "Club Member",
          club: defaultCred.role === "chirp-admin" ? undefined : "Riverside Country Club",
          tier: defaultCred.role === "club-member" ? "Silver Club" : undefined,
          permissions: [],
          preferences: { theme: "light", notifications: true, language: "en" },
          profile: { phone: "", address: "", interests: [] },
          dashboardData: { metrics: {}, recentActivity: [] },
        };

        localStorage.setItem("chirp-user", JSON.stringify(userData));

        // Redirect based on role
        const redirectPath = defaultCred.role === "chirp-admin" ? "/clubs"
                           : defaultCred.role === "club-admin" ? "/dashboard"
                           : "/preferences";
        
        window.location.href = redirectPath;
        return;
      }

      // Simulate API call for other credentials
      await new Promise(resolve => setTimeout(resolve, 1500));

      // For demo purposes, create user based on email pattern
      let role: UserRole = "club-member";
      if (credentials.email.includes("admin@") || credentials.email === "admin") {
        role = "chirp-admin";
      } else if (credentials.email.includes("clubadmin") || credentials.email.includes("manager")) {
        role = "club-admin";
      }

      const userData = {
        id: `user-${Date.now()}`,
        role,
        name: credentials.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
        email: credentials.email,
        avatar: credentials.email.substring(0, 2).toUpperCase(),
        title: role === "chirp-admin" ? "Platform Administrator"
              : role === "club-admin" ? "Club Administrator"
              : "Club Member",
        club: role === "chirp-admin" ? undefined : "Riverside Country Club",
        tier: role === "club-member" ? "Silver Club" : undefined,
        permissions: [],
        preferences: { theme: "light", notifications: true, language: "en" },
        profile: { phone: "", address: "", interests: [] },
        dashboardData: { metrics: {}, recentActivity: [] },
      };

      localStorage.setItem("chirp-user", JSON.stringify(userData));

      const redirectPath = role === "chirp-admin" ? "/clubs"
                         : role === "club-admin" ? "/dashboard"
                         : "/preferences";
      
      window.location.href = redirectPath;

    } catch (error) {
      setErrors({ general: "Login failed. Please check your credentials." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegistrationData) => {
    setIsLoading(true);
    setErrors({});

    try {
      // Validation
      if (!data.fullName.trim()) {
        setErrors({ fullName: "Full name is required" });
        return;
      }

      if (!validateEmail(data.email)) {
        setErrors({ email: "Please enter a valid email address" });
        return;
      }

      if (!validatePassword(data.password)) {
        setErrors({ password: "Password must be at least 8 characters" });
        return;
      }

      if (data.password !== data.confirmPassword) {
        setErrors({ confirmPassword: "Passwords do not match" });
        return;
      }

      if (!data.phone.trim()) {
        setErrors({ phone: "Phone number is required" });
        return;
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Determine role based on admin code
      let role: UserRole = "club-member";
      if (data.adminCode === "CHIRP-PLATFORM-ADMIN") {
        role = "chirp-admin";
      } else if (data.adminCode === "CLUB-ADMIN-ACCESS") {
        role = "club-admin";
      }

      // Create user account
      const userData = {
        id: `user-${Date.now()}`,
        role,
        name: data.fullName,
        email: data.email,
        avatar: data.fullName.split(" ").map(n => n[0]).join("").toUpperCase(),
        title: role === "chirp-admin" ? "Platform Administrator"
              : role === "club-admin" ? "Club Administrator"
              : "Club Member",
        club: role === "chirp-admin" ? undefined : (data.clubName || "Riverside Country Club"),
        tier: role === "club-member" ? "Silver Club" : undefined,
        permissions: [],
        preferences: { theme: "light", notifications: true, language: "en" },
        profile: { phone: data.phone, address: "", interests: [] },
        dashboardData: { metrics: {}, recentActivity: [] },
      };

      localStorage.setItem("chirp-user", JSON.stringify(userData));

      // Redirect to onboarding for members, dashboard for admins
      const redirectPath = role === "club-member" ? "/onboarding"
                         : role === "club-admin" ? "/dashboard"
                         : "/clubs";
      
      window.location.href = redirectPath;

    } catch (error) {
      setErrors({ general: "Registration failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthLogin = (provider: string) => {
    // For demo purposes, simulate OAuth login
    setIsLoading(true);
    
    setTimeout(() => {
      const userData = {
        id: `oauth-${provider}-${Date.now()}`,
        role: "club-member" as UserRole,
        name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
        email: `user@${provider}.com`,
        avatar: provider.substring(0, 2).toUpperCase(),
        title: "Club Member",
        club: "Riverside Country Club",
        tier: "Silver Club",
        permissions: [],
        preferences: { theme: "light", notifications: true, language: "en" },
        profile: { phone: "", address: "", interests: [] },
        dashboardData: { metrics: {}, recentActivity: [] },
      };

      localStorage.setItem("chirp-user", JSON.stringify(userData));
      window.location.href = "/onboarding";
    }, 1500);
  };

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-md border-0 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl font-bold text-slate-900">
                {authMode === "login" ? "Welcome Back" : authMode === "register" ? "Join Chirp" : "Administrator Access"}
              </CardTitle>
              <p className="text-slate-600 mt-2">
                {authMode === "login" ? "Sign in to your account" : authMode === "register" ? "Create your account" : "Administrative portal access"}
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowAuthModal(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {authMode === "login" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email or Username</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter your email or username"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              {errors.general && <p className="text-sm text-red-600">{errors.general}</p>}

              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" 
                onClick={() => handleLogin(loginData)}
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-300" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-500">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => handleOAuthLogin("google")}
                  disabled={isLoading}
                  className="flex items-center justify-center"
                >
                  <Mail className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleOAuthLogin("facebook")}
                  disabled={isLoading}
                  className="flex items-center justify-center"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleOAuthLogin("instagram")}
                  disabled={isLoading}
                  className="flex items-center justify-center"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <button 
                  className="text-blue-600 hover:underline font-medium"
                  onClick={() => {setAuthMode("register"); setErrors({});}}
                >
                  Sign up
                </button>
              </p>
            </div>
          ) : authMode === "register" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={registrationData.fullName}
                  onChange={(e) => setRegistrationData({ ...registrationData, fullName: e.target.value })}
                  className={errors.fullName ? "border-red-500" : ""}
                />
                {errors.fullName && <p className="text-sm text-red-600">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="regEmail">Email Address</Label>
                <Input
                  id="regEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={registrationData.email}
                  onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={registrationData.phone}
                  onChange={(e) => setRegistrationData({ ...registrationData, phone: e.target.value })}
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="regPassword">Password</Label>
                <Input
                  id="regPassword"
                  type="password"
                  placeholder="Create a password (min 8 characters)"
                  value={registrationData.password}
                  onChange={(e) => setRegistrationData({ ...registrationData, password: e.target.value })}
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={registrationData.confirmPassword}
                  onChange={(e) => setRegistrationData({ ...registrationData, confirmPassword: e.target.value })}
                  className={errors.confirmPassword ? "border-red-500" : ""}
                />
                {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="clubName">Club Name (Optional)</Label>
                <Input
                  id="clubName"
                  placeholder="Enter your club name"
                  value={registrationData.clubName}
                  onChange={(e) => setRegistrationData({ ...registrationData, clubName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminCode">Admin Code (Optional)</Label>
                <Input
                  id="adminCode"
                  placeholder="Enter admin code if applicable"
                  value={registrationData.adminCode}
                  onChange={(e) => setRegistrationData({ ...registrationData, adminCode: e.target.value })}
                />
                <p className="text-xs text-slate-500">
                  Contact your club administrator for admin access codes
                </p>
              </div>

              {errors.general && <p className="text-sm text-red-600">{errors.general}</p>}

              <Button 
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700" 
                onClick={() => handleRegister(registrationData)}
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>

              <p className="text-center text-sm text-slate-600">
                Already have an account?{" "}
                <button 
                  className="text-blue-600 hover:underline font-medium"
                  onClick={() => {setAuthMode("login"); setErrors({});}}
                >
                  Sign in
                </button>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
                <Shield className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <p className="text-sm text-amber-800">
                  Administrative access requires special credentials
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminEmail">Administrator Email</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  placeholder="Enter administrator email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminPassword">Administrator Password</Label>
                <Input
                  id="adminPassword"
                  type="password"
                  placeholder="Enter administrator password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              {errors.general && <p className="text-sm text-red-600">{errors.general}</p>}

              <Button 
                className="w-full bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black" 
                onClick={() => handleLogin(loginData)}
                disabled={isLoading}
              >
                {isLoading ? "Authenticating..." : "Administrator Access"}
              </Button>

              <p className="text-center text-sm text-slate-600">
                Back to{" "}
                <button 
                  className="text-blue-600 hover:underline font-medium"
                  onClick={() => {setAuthMode("login"); setErrors({});}}
                >
                  member login
                </button>
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-8 md:px-12 py-8">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-4">
              <ChirpLogo
                variant="full"
                className="h-12 w-auto filter brightness-0 invert drop-shadow-lg"
              />
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 shadow-lg">
                <Crown className="w-4 h-4 mr-2" />
                Award-Winning Platform
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/10 backdrop-blur-sm"
                onClick={() => {setAuthMode("admin"); setShowAuthModal(true);}}
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin Portal
              </Button>
              <Button
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <Button
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
                onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Join Now
              </Button>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-12" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
              <div className="space-y-8">
                <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-tight">
                  Elite Club &
                  <span className="block bg-gradient-to-r from-blue-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
                    Hospitality Experience
                  </span>
                </h1>

                <p className="text-2xl md:text-3xl text-blue-100 max-w-5xl mx-auto leading-relaxed font-light">
                  Discover unparalleled luxury, exclusive member experiences, and world-class hospitality 
                  designed for the most distinguished individuals.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16">
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-16 py-6 text-2xl rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 group"
                  onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
                >
                  <Sparkles className="w-7 h-7 mr-4 group-hover:animate-pulse" />
                  BEGIN MEMBERSHIP
                  <ArrowRight className="w-7 h-7 ml-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md px-12 py-6 text-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300"
                  onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
                >
                  <LogIn className="w-6 h-6 mr-3" />
                  Member Access
                </Button>
              </div>

              {/* Hero Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/20">
                {heroFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="text-center group hover:scale-110 transition-transform duration-300"
                    >
                      <div className="flex items-center justify-center mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center backdrop-blur-sm">
                          <Icon className="w-8 h-8 text-emerald-300" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-blue-200 text-sm">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <ArrowDown className="w-8 h-8" />
        </div>
      </div>

      {/* Premium Features Section */}
      <section className="py-32 px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 text-xl shadow-lg">
              <Trophy className="w-5 h-5 mr-3" />
              Premium Club Experience
            </Badge>
            <h2 className="text-6xl font-bold text-slate-900 leading-tight">
              Redefining
              <span className="block text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text">
                Luxury Standards
              </span>
            </h2>
            <p className="text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Every detail crafted for excellence, every moment designed for distinction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Wine,
                title: "Culinary Excellence",
                description: "Michelin-starred dining experiences, exclusive wine collections, and personalized culinary journeys with world-renowned chefs.",
                features: ["Private Chef Services", "Wine Sommelier", "Exclusive Tastings", "Cultural Cuisine Events"]
              },
              {
                icon: Calendar,
                title: "Exclusive Events",
                description: "Carefully curated social gatherings, cultural experiences, and networking opportunities with distinguished members.",
                features: ["VIP Access", "Cultural Galas", "Private Screenings", "Member Celebrations"]
              },
              {
                icon: Plane,
                title: "Lifestyle Services",
                description: "Complete concierge support for travel, entertainment, and personal services that exceed expectations.",
                features: ["Travel Concierge", "Personal Shopping", "Event Planning", "Luxury Transportation"]
              }
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50 opacity-60"></div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/30 to-transparent rounded-full blur-2xl"></div>
                  
                  <CardContent className="p-10 relative z-10">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">{service.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed text-center">{service.description}</p>
                    
                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span className="text-slate-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-8 md:px-12 bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-3 text-xl shadow-lg">
              <Heart className="w-5 h-5 mr-3" />
              Member Testimonials
            </Badge>
            <h2 className="text-5xl font-bold text-white">
              Experiences Beyond Expectation
            </h2>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto">
              Discover what our distinguished members say about their Chirp experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-2 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>

                  <blockquote className="text-slate-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="text-center">
                    <p className="font-bold text-lg text-slate-900">{testimonial.author}</p>
                    <p className="text-slate-600">{testimonial.role}</p>
                    <p className="text-blue-600 font-semibold text-sm">{testimonial.club}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-8 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-3xl blur-3xl opacity-20"></div>
            <Card className="relative z-10 border-0 shadow-2xl bg-gradient-to-br from-white via-blue-50 to-purple-50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"></div>

              <CardContent className="p-16 relative z-10">
                <div className="space-y-8">
                  <Crown className="w-16 h-16 text-blue-600 mx-auto" />
                  
                  <h2 className="text-5xl font-bold text-slate-900">
                    Ready to Join the Elite?
                  </h2>
                  
                  <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                    Experience the pinnacle of luxury hospitality and become part of an exclusive community 
                    where every detail is crafted for perfection.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                    <Button
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-12 py-4 text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 group"
                      onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
                    >
                      <Diamond className="w-6 h-6 mr-3 group-hover:animate-pulse" />
                      START MEMBERSHIP JOURNEY
                      <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <Button
                      variant="outline"
                      className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 px-8 py-4 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                      onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
                    >
                      <Eye className="w-5 h-5 mr-2" />
                      Existing Member Access
                    </Button>
                  </div>

                  <div className="flex items-center justify-center gap-8 text-slate-500 pt-8 border-t border-slate-200">
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-5 h-5 text-emerald-600" />
                      <span>Secure & Private</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span>Award Winning</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Crown className="w-5 h-5 text-purple-600" />
                      <span>Elite Experience</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      {showAuthModal && <AuthModal />}
    </div>
  );
}
