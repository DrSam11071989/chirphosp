import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Users,
  Settings,
  Eye,
  EyeOff,
  LogIn,
  Sparkles,
  Shield,
  User,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";
import ChirpLogo from "@/components/ChirpLogo";
import { demoUsers, getCurrentUser, type UserPersona } from "@/data/personas";

const loginPersonas = [
  {
    role: "club-manager",
    title: "Club Manager",
    name: "Sarah Martinez",
    email: "sarah.martinez@riverside.club",
    password: "demo123",
    description:
      "Full dashboard access with analytics, member management, and operational insights",
    features: [
      "Member Analytics",
      "Revenue Reporting",
      "Staff Management",
      "Event Planning",
    ],
    icon: Users,
    color: "from-blue-500 to-purple-500",
    bgColor: "from-blue-50 to-purple-50",
  },
  {
    role: "club-member",
    title: "Club Member",
    name: "Alexander Pemberton III",
    email: "alexander@pemberton.estate",
    password: "demo123",
    description:
      "Member portal with personalized experiences, reservations, and feedback",
    features: [
      "Event RSVPs",
      "Dining Reservations",
      "Feedback Submission",
      "Personal Profile",
    ],
    icon: Star,
    color: "from-amber-500 to-orange-500",
    bgColor: "from-amber-50 to-orange-50",
  },
  {
    role: "chirp-admin",
    title: "Chirp Admin",
    name: "Tech Administrator",
    email: "admin@chirp.com",
    password: "admin123",
    description:
      "Platform administration with system monitoring and integration management",
    features: [
      "System Health",
      "API Management",
      "User Administration",
      "Analytics",
    ],
    icon: Settings,
    color: "from-slate-600 to-slate-700",
    bgColor: "from-slate-50 to-slate-100",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handlePersonaSelect = async (index: number) => {
    const persona = loginPersonas[index];
    setSelectedPersona(index);
    setEmail(persona.email);
    setPassword(persona.password);
    setLoginError("");

    // Auto-login for seamless demo experience
    await handleDirectLogin(persona.email, persona.password);
  };

  const handleDirectLogin = async (email: string, password: string) => {
    setIsLoading(true);
    setLoginError("");

    // Simulate login delay for smooth UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = getCurrentUser(email, password);
    if (user) {
      // Store user in localStorage for demo purposes
      localStorage.setItem("chirp-user", JSON.stringify(user));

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
        default:
          window.location.href = "/dashboard";
      }
    } else {
      setLoginError(
        "Invalid credentials. Please try one of the demo accounts.",
      );
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");

    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const user = getCurrentUser(email, password);
    if (user) {
      // Store user in localStorage for demo purposes
      localStorage.setItem("chirp-user", JSON.stringify(user));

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
        default:
          window.location.href = "/dashboard";
      }
    } else {
      setLoginError(
        "Invalid credentials. Please try one of the demo accounts.",
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <ChirpLogo variant="full" className="h-12 w-auto" />
            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
              <Crown className="w-4 h-4 mr-2" />
              Interactive Demo
            </Badge>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Experience the Future of
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
              Club Management
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose a persona below to explore how Chirp transforms experiences
            for every stakeholder
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Persona Selection */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <User className="w-6 h-6 text-blue-600" />
                Select Your Role
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {loginPersonas.map((persona, index) => {
                  const Icon = persona.icon;
                  const isSelected = selectedPersona === index;

                  return (
                    <Card
                      key={index}
                      className={`cursor-pointer transition-all duration-300 border-2 hover:shadow-xl ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 shadow-lg"
                          : "border-slate-200 hover:border-blue-300"
                      }`}
                      onClick={() => handlePersonaSelect(index)}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${persona.bgColor} opacity-50 rounded-xl`}
                      ></div>

                      <CardContent className="relative z-10 p-6">
                        <div className="text-center space-y-4">
                          <div
                            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${persona.color} flex items-center justify-center mx-auto shadow-lg`}
                          >
                            <Icon className="w-8 h-8 text-white" />
                          </div>

                          <div>
                            <h3 className="text-lg font-bold text-slate-900">
                              {persona.title}
                            </h3>
                            <p className="text-slate-700 font-medium">
                              {persona.name}
                            </p>
                            <p className="text-sm text-slate-600 mt-2">
                              {persona.description}
                            </p>
                          </div>

                          <div className="space-y-2">
                            {persona.features.map((feature, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-xs text-slate-600"
                              >
                                <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                                {feature}
                              </div>
                            ))}
                          </div>

                          {isSelected && (
                            <div className="space-y-2">
                              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Selected - Click Below to Login
                              </Badge>
                              <Button
                                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDirectLogin(
                                    persona.email,
                                    persona.password,
                                  );
                                }}
                                disabled={isLoading}
                              >
                                {isLoading ? (
                                  <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Logging In...
                                  </>
                                ) : (
                                  <>
                                    <LogIn className="w-4 h-4 mr-2" />
                                    INSTANT LOGIN AS{" "}
                                    {persona.title.toUpperCase()}
                                  </>
                                )}
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-2">
                      Demo Credentials
                    </h3>
                    <p className="text-sm text-amber-700 mb-3">
                      All demo accounts use simple credentials for easy testing.
                      In production, enterprise-grade security and
                      authentication would be implemented.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div>
                        <p className="font-medium text-amber-800">
                          Club Manager
                        </p>
                        <p className="text-amber-600">demo123</p>
                      </div>
                      <div>
                        <p className="font-medium text-amber-800">
                          Club Member
                        </p>
                        <p className="text-amber-600">demo123</p>
                      </div>
                      <div>
                        <p className="font-medium text-amber-800">
                          Chirp Admin
                        </p>
                        <p className="text-amber-600">admin123</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-2xl">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-2">
                  <LogIn className="w-6 h-6 text-blue-600" />
                  Sign In
                </CardTitle>
                <p className="text-slate-600">Access your dashboard</p>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-slate-700 font-medium flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="h-12 border-2 rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="password"
                      className="text-slate-700 font-medium flex items-center gap-2"
                    >
                      <Lock className="w-4 h-4" />
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="h-12 border-2 rounded-xl pr-12"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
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

                  {loginError && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <p className="text-sm text-red-700">{loginError}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading || !email || !password}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Signing In...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4 mr-2" />
                        LOGIN TO DASHBOARD
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>

                <div className="text-center pt-6 border-t border-slate-200">
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <Shield className="w-4 h-4" />
                    Enterprise Security & Single Sign-On Ready
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            This is a fully interactive demo with real-time data flows and
            working features.
            <br />
            No actual user data is stored or transmitted.
          </p>
        </div>
      </div>
    </div>
  );
}
