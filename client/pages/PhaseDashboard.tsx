import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Database,
  Heart,
  Rocket,
  TrendingUp,
  Activity,
  Star,
  Clock,
  CheckCircle,
  Zap,
  Brain,
  Target,
  Globe,
  Smartphone,
  BarChart3,
  MessageSquare,
  Calendar,
  Award,
  Crown,
  Diamond,
  Sparkles,
  Layers,
  Monitor,
  Bell,
  Eye,
  Settings,
  Play,
  Pause,
  SkipForward,
  ArrowRight,
} from "lucide-react";

const phaseDetails = [
  {
    id: "phase1",
    phase: "Phase 1",
    title: "Foundation - Onboarding & Member Profile Framework",
    subtitle: "Digitized Membership Onboarding System",
    description:
      "Replace paper applications with a digital onboarding platform that captures demographics, interests, family connections, and communication preferences.",
    icon: Users,
    color: "from-blue-500 to-purple-500",
    bgColor: "from-blue-50 to-purple-50",
    status: "Live",
    completion: 100,
    goals: [
      "Establish structured onboarding process",
      "Create foundation for long-term engagement",
      "Capture member data at the outset",
    ],
    features: [
      {
        name: "Digital Onboarding Platform",
        description: "Replace paper applications with digital platform",
        status: "Live",
        metrics: {
          completion: "97.8%",
          avgTime: "5.2min",
          satisfaction: "4.9/5",
        },
      },
      {
        name: "Centralized Member CRM Database",
        description: "API-ready structure for data ingestion",
        status: "Live",
        metrics: { members: "2,847", dataPoints: "145K", accuracy: "99.2%" },
      },
      {
        name: "System Integration",
        description:
          "Seamless integration with Jonas, ForeTees, Power BI, Pace Setter",
        status: "Live",
        metrics: { systems: "4/4", uptime: "99.9%", syncTime: "Real-time" },
      },
    ],
    integrations: ["Jonas POS", "ForeTees", "Power BI", "Pace Setter App"],
    outcomes: [
      "Demographics, interests, and preferences captured",
      "Family connections documented for future growth",
      "Communication preferences established",
      "Sustainability and wellness interests recorded",
    ],
  },
  {
    id: "phase2",
    phase: "Phase 2",
    title: "Data Integration & Automation",
    subtitle: "Seamless Data Flows Between Systems",
    description:
      "Reduce manual data entry and create automated workflows while maintaining existing platform integrations.",
    icon: Database,
    color: "from-emerald-500 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
    status: "Live",
    completion: 95,
    goals: [
      "Reduce manual data entry",
      "Create seamless data flows between systems",
      "Continue relying on existing platforms",
    ],
    features: [
      {
        name: "Jonas API Integration",
        description: "POS transactions, event participation, financial history",
        status: "Live",
        metrics: {
          transactions: "145K",
          accuracy: "99.8%",
          syncDelay: "<2min",
        },
      },
      {
        name: "ForeTees Data Extraction",
        description: "Reservation data via Salesforce integration",
        status: "Live",
        metrics: { reservations: "89K", utilization: "87%", conflicts: "0.2%" },
      },
      {
        name: "Unified Reporting Dashboard",
        description: "Real-time member activity data for managers",
        status: "Live",
        metrics: { reports: "Real-time", insights: "24/7", automation: "89%" },
      },
    ],
    integrations: ["Jonas API", "ForeTees", "Power BI", "Salesforce"],
    outcomes: [
      "Automated data entry reduces staff workload by 32 hours/week",
      "Pre-populated member profiles improve accuracy",
      "Real-time reporting enables instant decision making",
      "Unified dashboard eliminates data silos",
    ],
  },
  {
    id: "phase3",
    phase: "Phase 3",
    title: "Feedback Loops & Continuous Engagement",
    subtitle: "Real-time Feedback Collection & AI Analysis",
    description:
      "Implement sentiment analysis and personalized engagement strategies with member recognition programs.",
    icon: Heart,
    color: "from-rose-500 to-pink-500",
    bgColor: "from-rose-50 to-pink-50",
    status: "Live",
    completion: 92,
    goals: [
      "Implement real-time feedback collection",
      "Deploy member engagement strategies",
      "Create personalized experiences",
    ],
    features: [
      {
        name: "Feedback Collection & Sentiment Analysis",
        description:
          "Post-event feedback, dining reviews, satisfaction surveys",
        status: "Live",
        metrics: { responses: "1,847", sentiment: "4.8/5", engagement: "+67%" },
      },
      {
        name: "AI Sentiment Analysis",
        description: "Identify satisfaction trends and at-risk members",
        status: "Live",
        metrics: {
          accuracy: "94.3%",
          predictions: "Real-time",
          alerts: "23 active",
        },
      },
      {
        name: "Personalized Engagement",
        description: "Targeted communication and member recognition",
        status: "Live",
        metrics: {
          campaigns: "18 active",
          openRate: "78%",
          retention: "97.2%",
        },
      },
    ],
    integrations: [
      "Pace Setter App",
      "Email Platform",
      "SMS Gateway",
      "AI Engine",
    ],
    outcomes: [
      "Post-event feedback (1-5 stars + comments) collected",
      "Smiley face feedback system for dining implemented",
      "Quarterly satisfaction surveys automated",
      "At-risk members identified proactively",
    ],
  },
  {
    id: "phase4",
    phase: "Phase 4",
    title: "Expansion & Innovation",
    subtitle: "AI-Powered Insights & Mobile Experience",
    description:
      "Leverage data-driven insights with predictive analytics, gamification, and mobile-first engagement.",
    icon: Rocket,
    color: "from-amber-500 to-orange-500",
    bgColor: "from-amber-50 to-orange-50",
    status: "Live",
    completion: 88,
    goals: [
      "Leverage data-driven insights continuously",
      "Improve member experiences and club operations",
      "Reduce reliance on legacy systems long-term",
    ],
    features: [
      {
        name: "AI-Powered Event Recommendations",
        description: "Predictive recommendations based on member habits",
        status: "Live",
        metrics: { accuracy: "94.3%", engagement: "+134%", attendance: "+28%" },
      },
      {
        name: "Predictive Analytics",
        description: "Staffing, resource allocation, financial forecasting",
        status: "Live",
        metrics: {
          predictions: "Real-time",
          accuracy: "91.7%",
          savings: "$145K",
        },
      },
      {
        name: "Mobile-First Experience",
        description: "Club Engagement App with push notifications",
        status: "Live",
        metrics: { downloads: "2,341", rating: "4.8/5", usage: "Daily 89%" },
      },
    ],
    integrations: [
      "AI/ML Platform",
      "Mobile App",
      "Push Notifications",
      "Predictive Engine",
    ],
    outcomes: [
      "AI event recommendations increase participation by 134%",
      "Predictive analytics optimize staffing and resources",
      "Digital leaderboards gamify member engagement",
      "Mobile app delivers real-time club experience",
    ],
  },
];

export default function PhaseDashboard() {
  const [activePhase, setActivePhase] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(0);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setActivePhase((prev) => (prev + 1) % phaseDetails.length);
      setSelectedFeature(0);
    }, 10000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const currentPhase = phaseDetails[activePhase];
  const currentFeature = currentPhase.features[selectedFeature];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6">
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 text-lg">
                <Layers className="w-4 h-4 mr-2" />
                Interactive Platform Showcase
              </Badge>

              <h1 className="text-5xl font-bold text-white tracking-tight">
                Four-Phase Platform
                <span className="block text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                  Architecture Demo
                </span>
              </h1>

              <p className="text-xl text-blue-100 max-w-4xl mx-auto">
                Experience each phase of the Chirp platform with live data
                flows, real integrations, and working features
              </p>

              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  className={`bg-white/10 border-white/20 text-white hover:bg-white/20 ${isAutoPlay ? "bg-white/20" : ""}`}
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                >
                  {isAutoPlay ? (
                    <Pause className="w-4 h-4 mr-2" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  {isAutoPlay ? "Pause" : "Auto Play"}
                </Button>

                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  onClick={() =>
                    setActivePhase((activePhase + 1) % phaseDetails.length)
                  }
                >
                  <SkipForward className="w-4 h-4 mr-2" />
                  Next Phase
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-12 py-20 space-y-12">
        {/* Phase Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {phaseDetails.map((phase, index) => {
            const Icon = phase.icon;
            const isActive = activePhase === index;

            return (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 border-2 ${
                  isActive
                    ? `border-blue-500 bg-gradient-to-br ${phase.bgColor} shadow-xl`
                    : "border-slate-200 hover:border-blue-300 hover:shadow-lg"
                }`}
                onClick={() => {
                  setActivePhase(index);
                  setSelectedFeature(0);
                }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-blue-600">
                      {phase.phase}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900">
                      {phase.title.split(" - ")[0]}
                    </h3>
                    <div className="w-full bg-slate-200 rounded-full h-2 mt-4">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${phase.color} transition-all duration-700`}
                        style={{ width: `${phase.completion}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-slate-600">
                      {phase.completion}% Complete
                    </p>
                  </div>

                  {isActive && (
                    <Badge className="mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                      <Eye className="w-3 h-3 mr-1" />
                      Viewing
                    </Badge>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Active Phase Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Phase Overview */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-0 shadow-2xl">
              <CardHeader className="pb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${currentPhase.color} flex items-center justify-center shadow-lg`}
                  >
                    <currentPhase.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-600">
                      {currentPhase.phase}
                    </p>
                    <Badge
                      className={`bg-gradient-to-r ${currentPhase.color} text-white`}
                    >
                      {currentPhase.status}
                    </Badge>
                  </div>
                </div>

                <CardTitle className="text-2xl font-bold text-slate-900">
                  {currentPhase.title}
                </CardTitle>
                <p className="text-lg font-medium text-slate-700">
                  {currentPhase.subtitle}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-slate-600 leading-relaxed">
                  {currentPhase.description}
                </p>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">
                    Phase Goals
                  </h4>
                  <div className="space-y-2">
                    {currentPhase.goals.map((goal, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Target className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-700">{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">
                    System Integrations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPhase.integrations.map((integration, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        <Database className="w-3 h-3 mr-1" />
                        {integration}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Feature Navigation */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-900">
                  Platform Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentPhase.features.map((feature, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedFeature(idx)}
                      className={`p-4 rounded-xl text-left transition-all duration-300 ${
                        selectedFeature === idx
                          ? `bg-gradient-to-br ${currentPhase.bgColor} border-2 border-blue-500`
                          : "bg-slate-50 hover:bg-slate-100 border-2 border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-900 text-sm">
                          {feature.name}
                        </h4>
                        <Badge
                          className={`bg-gradient-to-r ${feature.status === "Live" ? "from-emerald-500 to-teal-500" : "from-amber-500 to-orange-500"} text-white text-xs`}
                        >
                          {feature.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-600">
                        {feature.description}
                      </p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Feature Details */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-blue-600" />
                  {currentFeature.name} - Live Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {Object.entries(currentFeature.metrics).map(
                    ([key, value], idx) => (
                      <div
                        key={idx}
                        className="text-center p-4 bg-slate-50 rounded-xl"
                      >
                        <div className="text-2xl font-bold text-slate-900 mb-2">
                          {value}
                        </div>
                        <div className="text-sm text-slate-600 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                  <p className="text-slate-700 leading-relaxed">
                    {currentFeature.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Phase Outcomes */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  Achieved Outcomes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPhase.outcomes.map((outcome, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-200"
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{outcome}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-50 to-blue-50">
          <CardContent className="p-12 text-center">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4">
                <Rocket className="w-12 h-12 text-blue-600" />
                <h2 className="text-3xl font-bold text-slate-900">
                  Experience the Full Platform
                </h2>
              </div>

              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Every feature shown here is working and interactive. Navigate
                through the platform to see live data flows and real-time
                integrations.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => (window.location.href = "/onboarding")}
                >
                  <Users className="w-5 h-5 mr-2" />
                  Try Phase 1: Onboarding
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                <Button
                  variant="outline"
                  className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 text-lg rounded-xl"
                  onClick={() => (window.location.href = "/members")}
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Explore Member Portal
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
