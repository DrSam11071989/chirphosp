import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Search,
  Filter,
  UserPlus,
  Crown,
  Star,
  Award,
  Calendar,
  Phone,
  Mail,
  MapPin,
  TrendingUp,
  Activity,
  Heart,
  Gift,
  Settings,
  Eye,
  Edit3,
  MoreHorizontal,
  Download,
  Upload,
  Sparkles,
  Diamond,
  Shield,
  Zap,
  Clock,
  Target,
  Bell,
  Coffee,
  Wine,
  Utensils,
  Car,
  Plane,
  ChevronRight,
  ChevronDown,
  X,
  Plus,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Globe,
  Building,
  Briefcase,
} from "lucide-react";

// Demo member data
const demoMembers = [
  {
    id: "1",
    name: "Alexander Pemberton III",
    email: "alexander@pemberton.estate",
    tier: "Platinum Elite",
    memberSince: "2019-06-01",
    status: "Active",
    avatar: "AP",
    phone: "+1 (555) 987-6543",
    address: "456 Estate Boulevard, Beverly Hills, CA 90210",
    lastActivity: "2024-01-15T16:30:00Z",
    totalSpent: "$125,450",
    eventsAttended: 247,
    referrals: 8,
    satisfaction: 4.9,
    tierColor: "from-amber-500 to-yellow-500",
    interests: ["Golf", "Wine Tasting", "Fine Dining", "Tennis"],
  },
  {
    id: "2",
    name: "Victoria Ashworth",
    email: "victoria.ashworth@gmail.com",
    tier: "Gold Preferred",
    memberSince: "2020-09-12",
    status: "Active",
    avatar: "VA",
    phone: "+1 (555) 456-7890",
    address: "789 Park Avenue, Manhattan, NY 10021",
    lastActivity: "2024-01-15T13:15:00Z",
    totalSpent: "$67,890",
    eventsAttended: 156,
    referrals: 5,
    satisfaction: 4.7,
    tierColor: "from-yellow-500 to-amber-500",
    interests: ["Spa & Wellness", "Art Exhibitions", "Networking"],
  },
  {
    id: "3",
    name: "Charles Wellington",
    email: "charles@wellington.co.uk",
    tier: "Silver Club",
    memberSince: "2021-03-20",
    status: "Active",
    avatar: "CW",
    phone: "+1 (555) 234-5678",
    address: "321 Royal Street, San Francisco, CA 94102",
    lastActivity: "2024-01-14T19:45:00Z",
    totalSpent: "$32,150",
    eventsAttended: 89,
    referrals: 2,
    satisfaction: 4.5,
    tierColor: "from-slate-400 to-slate-500",
    interests: ["Business Networking", "Cultural Events"],
  },
  {
    id: "4",
    name: "Isabella Rodriguez",
    email: "isabella@rodriguez.estate",
    tier: "Platinum Elite",
    memberSince: "2018-11-08",
    status: "Active",
    avatar: "IR",
    phone: "+1 (555) 345-6789",
    address: "654 Luxury Lane, Miami, FL 33139",
    lastActivity: "2024-01-15T14:20:00Z",
    totalSpent: "$198,750",
    eventsAttended: 312,
    referrals: 12,
    satisfaction: 5.0,
    tierColor: "from-amber-500 to-yellow-500",
    interests: ["Fashion", "Travel", "Culinary Arts", "Yachting"],
  },
];

const memberStats = [
  {
    title: "Total Members",
    value: "2,847",
    change: "+89 this month",
    trend: "up",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Active Members",
    value: "2,341",
    change: "+67 this week",
    trend: "up",
    icon: Activity,
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
  },
  {
    title: "Avg Satisfaction",
    value: "4.8/5",
    change: "+0.3 this quarter",
    trend: "up",
    icon: Heart,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
  },
  {
    title: "Revenue/Member",
    value: "$1,250",
    change: "+$150 vs last month",
    trend: "up",
    icon: TrendingUp,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

export default function Members() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTier, setSelectedTier] = useState("all");
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [allMembers, setAllMembers] = useState(demoMembers);

  // Load members from localStorage on component mount
  useEffect(() => {
    const storedMembers = JSON.parse(localStorage.getItem("chirp-members") || "[]");
    setAllMembers([...demoMembers, ...storedMembers]);
  }, []);

  const filteredMembers = allMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === "all" || member.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const getTierBadgeColor = (tier: string) => {
    switch (tier) {
      case "Platinum Elite":
        return "bg-gradient-to-r from-amber-500 to-yellow-500 text-white";
      case "Gold Preferred":
        return "bg-gradient-to-r from-yellow-500 to-amber-500 text-white";
      case "Silver Club":
        return "bg-gradient-to-r from-slate-400 to-slate-500 text-white";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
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
                  <Users className="h-8 w-8 text-blue-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Member Directory
                  </h1>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Comprehensive member management and engagement insights
                </p>
                <div className="flex items-center gap-2 text-blue-400">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Real-time member activity • Live updates
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {memberStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-emerald-600">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="text-xs font-medium">+12%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 mb-1">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-600">{stat.title}</p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {stat.change}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search members by name, email, or interests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 border-2 rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-blue-500"
                >
                  <option value="all">All Tiers</option>
                  <option value="Platinum Elite">Platinum Elite</option>
                  <option value="Gold Preferred">Gold Preferred</option>
                  <option value="Silver Club">Silver Club</option>
                </select>
                <Button variant="outline" className="h-12 px-4">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <Card
              key={member.id}
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() =>
                setSelectedMember(
                  selectedMember === member.id ? null : member.id,
                )
              }
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.tierColor} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                    >
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {member.name}
                      </h3>
                      <p className="text-sm text-slate-600">{member.email}</p>
                      <Badge
                        className={`text-xs ${getTierBadgeColor(member.tier)} mt-1`}
                      >
                        {member.tier}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(member.satisfaction)
                              ? "text-amber-500 fill-amber-500"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-slate-600">
                      {member.satisfaction}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    Member since {formatDate(member.memberSince)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Activity className="w-4 h-4" />
                    Last active {getTimeAgo(member.lastActivity)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <TrendingUp className="w-4 h-4" />
                    Total spent: {member.totalSpent}
                  </div>
                </div>

                {selectedMember === member.id && (
                  <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-lg font-bold text-slate-900">
                          {member.eventsAttended}
                        </p>
                        <p className="text-xs text-slate-600">
                          Events Attended
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-slate-900">
                          {member.referrals}
                        </p>
                        <p className="text-xs text-slate-600">Referrals</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-900">
                        Interests
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {member.interests.map((interest, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Mail className="w-3 h-3 mr-1" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-3 h-3 mr-1" />
                        View Profile
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <Card className="border-0 shadow-xl">
            <CardContent className="p-12 text-center">
              <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                No members found
              </h3>
              <p className="text-slate-600">
                Try adjusting your search criteria or filters.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
