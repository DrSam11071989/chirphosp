import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MessageSquare,
  Star,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Crown,
  Award,
  Target,
  Zap,
  Eye,
  Filter,
  Download,
  RefreshCw,
  Users,
  Calendar,
  Clock,
  BarChart3,
  PieChart,
  Activity,
  Sparkles,
  Diamond,
  Shield,
  Bell,
  Coffee,
  Utensils,
  Wine,
  Dumbbell,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Smile,
  Frown,
  Meh,
  Send,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const sentimentStats = [
  {
    title: "Overall Satisfaction",
    value: "4.8",
    change: "+0.3",
    subtitle: "Out of 5.0 stars",
    icon: Star,
    trend: "up",
    color: "from-amber-500 to-orange-500",
    bgColor: "from-amber-50 to-orange-50",
    description: "Exceptional member satisfaction score",
  },
  {
    title: "Member Feedback",
    value: "1,847",
    change: "+24%",
    subtitle: "Last 30 days",
    icon: MessageSquare,
    trend: "up",
    color: "from-blue-500 to-purple-500",
    bgColor: "from-blue-50 to-purple-50",
    description: "Active member engagement",
  },
  {
    title: "Response Rate",
    value: "89%",
    change: "+12%",
    subtitle: "Member participation",
    icon: Activity,
    trend: "up",
    color: "from-emerald-500 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
    description: "Outstanding feedback participation",
  },
  {
    title: "At-Risk Members",
    value: "23",
    change: "-31%",
    subtitle: "Requiring attention",
    icon: AlertTriangle,
    trend: "down",
    color: "from-red-500 to-pink-500",
    bgColor: "from-red-50 to-pink-50",
    description: "Members needing personalized care",
  },
];

const sentimentBreakdown = [
  {
    sentiment: "Exceptional",
    count: "1,247",
    percentage: "67.5%",
    color: "from-emerald-500 to-green-500",
    icon: Smile,
    description: "Outstanding experiences",
  },
  {
    sentiment: "Satisfied",
    count: "456",
    percentage: "24.7%",
    color: "from-blue-500 to-cyan-500",
    icon: ThumbsUp,
    description: "Positive feedback",
  },
  {
    sentiment: "Neutral",
    count: "121",
    percentage: "6.5%",
    color: "from-slate-400 to-slate-500",
    icon: Meh,
    description: "Room for improvement",
  },
  {
    sentiment: "Concerns",
    count: "23",
    percentage: "1.3%",
    color: "from-red-500 to-rose-500",
    icon: Frown,
    description: "Needs immediate attention",
  },
];

const categoryInsights = [
  {
    category: "Dining Experience",
    rating: 4.9,
    trend: "+0.2",
    feedback: 423,
    highlights: [
      "Michelin-quality cuisine",
      "Exceptional service",
      "Perfect ambiance",
    ],
    concerns: ["Reservation availability"],
    icon: Utensils,
    color: "from-rose-500 to-pink-500",
  },
  {
    category: "Event Experience",
    rating: 4.7,
    trend: "+0.1",
    feedback: 298,
    highlights: [
      "Exclusive access",
      "Premium venues",
      "Professional coordination",
    ],
    concerns: ["Earlier notifications"],
    icon: Calendar,
    color: "from-purple-500 to-indigo-500",
  },
  {
    category: "Concierge Services",
    rating: 4.8,
    trend: "+0.3",
    feedback: 356,
    highlights: [
      "24/7 availability",
      "Personalized attention",
      "Efficient solutions",
    ],
    concerns: ["Response time during peak"],
    icon: Crown,
    color: "from-amber-500 to-yellow-500",
  },
  {
    category: "Facilities & Amenities",
    rating: 4.6,
    trend: "+0.4",
    feedback: 512,
    highlights: ["Premium equipment", "Luxurious spaces", "Cleanliness"],
    concerns: ["Parking availability"],
    icon: Shield,
    color: "from-emerald-500 to-teal-500",
  },
];

const recentFeedback = [
  {
    member: "Alexander Pemberton III",
    rating: 5,
    comment:
      "The Michelin chef's table experience was absolutely extraordinary. Every course was a masterpiece, and the sommelier's wine pairings were perfection.",
    category: "Dining",
    date: "2 hours ago",
    verified: true,
    tier: "Platinum",
    avatar: "AP",
    sentiment: "exceptional",
  },
  {
    member: "Victoria Ashworth",
    rating: 5,
    comment:
      "The spa wellness package exceeded all expectations. The personalized attention and luxurious treatments were world-class.",
    category: "Wellness",
    date: "5 hours ago",
    verified: true,
    tier: "Gold",
    avatar: "VA",
    sentiment: "exceptional",
  },
  {
    member: "Harrison Blackwell",
    rating: 4,
    comment:
      "Wonderful wine tasting event with rare vintages. Would love to see more educational components about the vineyard histories.",
    category: "Events",
    date: "1 day ago",
    verified: true,
    tier: "Platinum",
    avatar: "HB",
    sentiment: "positive",
  },
  {
    member: "Evangeline Morrison",
    rating: 3,
    comment:
      "Good service overall, but had to wait longer than expected for the valet during peak hours. The staff was apologetic and professional.",
    category: "Services",
    date: "2 days ago",
    verified: true,
    tier: "Gold",
    avatar: "EM",
    sentiment: "neutral",
  },
];

const atRiskMembers = [
  {
    name: "Charlotte Pemberton",
    tier: "Platinum",
    lastFeedback: "3 weeks ago",
    concerns: ["Service speed", "Event notifications"],
    riskLevel: "High",
    engagement: "Low",
    avatar: "CP",
    suggestedAction: "Personal outreach by GM",
  },
  {
    name: "Theodore Blackstone",
    tier: "Gold",
    lastFeedback: "2 weeks ago",
    concerns: ["Facility maintenance", "Staff training"],
    riskLevel: "Medium",
    engagement: "Declining",
    avatar: "TB",
    suggestedAction: "Dedicated service recovery",
  },
  {
    name: "Penelope Ashford",
    tier: "Silver",
    lastFeedback: "1 week ago",
    concerns: ["Value perception"],
    riskLevel: "Medium",
    engagement: "Stable",
    avatar: "PA",
    suggestedAction: "Benefits education session",
  },
];

const engagementInitiatives = [
  {
    title: "Platinum Member Concierge Survey",
    description:
      "Quarterly satisfaction survey for our most distinguished members",
    status: "Active",
    responses: "127/156",
    completion: "81%",
    priority: "High",
    icon: Crown,
  },
  {
    title: "Dining Experience Enhancement",
    description: "Comprehensive feedback collection on culinary offerings",
    status: "Launching",
    responses: "0/450",
    completion: "0%",
    priority: "Medium",
    icon: Utensils,
  },
  {
    title: "Event Satisfaction Follow-up",
    description: "Post-event feedback for recent premium experiences",
    status: "Scheduled",
    responses: "89/200",
    completion: "45%",
    priority: "Medium",
    icon: Calendar,
  },
];

export default function Feedback() {
  return (
    <div className="min-h-screen">
      {/* Cinematic Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-teal-900 to-blue-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-emerald-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Heart className="h-8 w-8 text-rose-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Member Engagement Analytics
                  </h1>
                </div>
                <p className="text-xl text-emerald-100 max-w-2xl">
                  Advanced sentiment analysis and member satisfaction insights
                </p>
                <div className="flex items-center gap-2 text-emerald-400">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Real-time sentiment tracking • Updated continuously
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Sentiment
                </Button>
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Analysis
                </Button>
                <Button className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-lg">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Insights
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-12">
        {/* Sentiment Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sentimentStats.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon =
              stat.trend === "up" ? ArrowUpRight : ArrowDownRight;

            return (
              <Card
                key={index}
                className="relative overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-50`}
                ></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-2xl"></div>

                <CardContent className="relative z-10 p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div
                      className={`flex items-center gap-1 px-3 py-1 rounded-full ${
                        stat.trend === "up"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <TrendIcon className="w-3 h-3" />
                      <span className="text-xs font-semibold">
                        {stat.change}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-slate-600">
                      {stat.title}
                    </h3>
                    <p className="text-4xl font-bold text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500">{stat.subtitle}</p>
                    <p className="text-xs text-slate-400 pt-2">
                      {stat.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Sentiment Analysis & Category Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sentiment Distribution */}
          <Card className="border-0 shadow-2xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-emerald-600" />
                    Sentiment Distribution
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Member emotion analysis
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Details
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {sentimentBreakdown.map((sentiment, index) => {
                const Icon = sentiment.icon;
                return (
                  <div key={index} className="relative group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sentiment.color} flex items-center justify-center shadow-md`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">
                            {sentiment.sentiment}
                          </h4>
                          <p className="text-sm text-slate-600">
                            {sentiment.count} responses
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-900">
                          {sentiment.percentage}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                      {sentiment.description}
                    </p>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${sentiment.color}`}
                        style={{ width: sentiment.percentage }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Category Performance */}
          <Card className="lg:col-span-2 border-0 shadow-2xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    Category Performance Analysis
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Detailed insights by service category
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Target className="w-4 h-4 mr-2" />
                  Set Targets
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {categoryInsights.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-2xl border-2 border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-md flex-shrink-0`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-slate-900">
                              {category.category}
                            </h4>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`w-3 h-3 ${
                                      star <= category.rating
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-slate-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="font-bold text-slate-900">
                                {category.rating}
                              </span>
                              <span
                                className={`text-sm font-medium ${
                                  category.trend.startsWith("+")
                                    ? "text-emerald-600"
                                    : "text-red-600"
                                }`}
                              >
                                {category.trend}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-slate-600">
                              {category.feedback} reviews
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-sm font-medium text-emerald-700 mb-2">
                              ✓ Top Highlights
                            </h5>
                            <ul className="space-y-1">
                              {category.highlights.map((highlight, idx) => (
                                <li
                                  key={idx}
                                  className="text-xs text-slate-600"
                                >
                                  • {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-amber-700 mb-2">
                              ⚠ Areas for Enhancement
                            </h5>
                            <ul className="space-y-1">
                              {category.concerns.map((concern, idx) => (
                                <li
                                  key={idx}
                                  className="text-xs text-slate-600"
                                >
                                  • {concern}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Recent Feedback & At-Risk Members */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Premium Feedback */}
          <Card className="border-0 shadow-2xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-600" />
                    Latest Member Feedback
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Recent verified reviews
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {recentFeedback.map((feedback, index) => (
                <div
                  key={index}
                  className="space-y-4 p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                        {feedback.avatar}
                      </div>
                      <div
                        className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-white ${
                          feedback.tier === "Platinum"
                            ? "bg-amber-400"
                            : feedback.tier === "Gold"
                              ? "bg-yellow-400"
                              : "bg-slate-400"
                        }`}
                      ></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-slate-900">
                          {feedback.member}
                        </h4>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3 h-3 ${
                                star <= feedback.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        "{feedback.comment}"
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              feedback.tier === "Platinum"
                                ? "bg-amber-100 text-amber-700"
                                : feedback.tier === "Gold"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {feedback.tier}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            {feedback.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              feedback.sentiment === "exceptional"
                                ? "bg-emerald-100 text-emerald-700"
                                : feedback.sentiment === "positive"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {feedback.sentiment}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {feedback.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                variant="link"
                className="text-purple-600 p-0 w-full justify-center"
              >
                View All Feedback
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>

          {/* At-Risk Members */}
          <Card className="border-0 shadow-2xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Members Requiring Attention
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    AI-identified retention risks
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Zap className="w-4 h-4 mr-2" />
                  Auto-Actions
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {atRiskMembers.map((member, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border-2 border-red-200 bg-red-50/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center text-white font-semibold text-sm">
                        {member.avatar}
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                        <AlertTriangle className="w-2 h-2 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-slate-900">
                          {member.name}
                        </h4>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            member.riskLevel === "High"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {member.riskLevel} Risk
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        Last feedback: {member.lastFeedback}
                      </p>
                      <div className="space-y-2">
                        <div>
                          <h5 className="text-xs font-medium text-slate-700 mb-1">
                            Concerns:
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {member.concerns.map((concern, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-700"
                              >
                                {concern}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-slate-600">
                            Suggested: {member.suggestedAction}
                          </span>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 px-2 text-xs"
                            >
                              <Mail className="w-3 h-3 mr-1" />
                              Contact
                            </Button>
                            <Button
                              size="sm"
                              className="h-6 px-2 text-xs bg-red-600 hover:bg-red-700"
                            >
                              <Send className="w-3 h-3 mr-1" />
                              Action
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                variant="link"
                className="text-red-600 p-0 w-full justify-center"
              >
                View Retention Dashboard
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Engagement Initiatives */}
        <Card className="border-0 shadow-2xl">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Target className="w-6 h-6 text-emerald-600" />
                  Active Engagement Initiatives
                </CardTitle>
                <p className="text-slate-600">
                  Member feedback campaigns and satisfaction programs
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Campaign
                </Button>
                <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create Initiative
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {engagementInitiatives.map((initiative, index) => {
                const Icon = initiative.icon;
                const completionPercent = parseInt(initiative.completion);

                return (
                  <div
                    key={index}
                    className="p-6 rounded-2xl border-2 border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                initiative.status === "Active"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : initiative.status === "Launching"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {initiative.status}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            initiative.priority === "High"
                              ? "bg-red-100 text-red-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {initiative.priority}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">
                          {initiative.title}
                        </h4>
                        <p className="text-sm text-slate-600 mb-4">
                          {initiative.description}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Progress</span>
                          <span className="font-medium text-slate-900">
                            {initiative.responses}
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                            style={{ width: `${completionPercent}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>{initiative.completion} complete</span>
                          <Button
                            variant="link"
                            className="h-auto p-0 text-xs text-emerald-600"
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
