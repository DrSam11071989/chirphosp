import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  TrendingUp,
  Calendar,
  DollarSign,
  Activity,
  Heart,
  Star,
  Bell,
  ArrowUpRight,
  Eye,
  Download,
  RefreshCw,
  BarChart3,
  UserPlus,
  CreditCard,
  Clock,
  Crown,
  Wine,
  MapPin,
  Plus,
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const dashboardMetrics = [
    {
      title: "Total Members",
      value: "2,847",
      change: "+89 this month",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      percentage: "+3.2%",
    },
    {
      title: "Monthly Revenue",
      value: "$485,000",
      change: "+$52K vs last month",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      percentage: "+12.1%",
    },
    {
      title: "Member Satisfaction",
      value: "4.8/5",
      change: "+0.3 this quarter",
      icon: Heart,
      color: "text-rose-600",
      bgColor: "bg-rose-100",
      percentage: "+6.7%",
    },
    {
      title: "Events This Month",
      value: "18",
      change: "+5 vs last month",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      percentage: "+38.5%",
    },
  ];

  const recentActivity = [
    {
      title: "New Member Joined",
      description: "Alexander Pemberton III completed onboarding",
      time: "2 minutes ago",
      icon: UserPlus,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Wine Tasting Event",
      description: "85% capacity reached for tonight's event",
      time: "8 minutes ago",
      icon: Wine,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "5-Star Review",
      description: "Victoria Ashworth rated spa services",
      time: "15 minutes ago",
      icon: Star,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "Payment Processed",
      description: "$15,500 membership renewal received",
      time: "1 hour ago",
      icon: CreditCard,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
  ];

  const upcomingEvents = [
    {
      title: "Wine Collection Tasting",
      date: "Tonight, 7:00 PM",
      attendees: 45,
      capacity: 50,
      status: "Almost Full",
      location: "Wine Cellar",
    },
    {
      title: "Golf Tournament Finals",
      date: "Tomorrow, 9:00 AM",
      attendees: 32,
      capacity: 32,
      status: "Full",
      location: "Championship Course",
    },
    {
      title: "Art Gallery Opening",
      date: "Jan 20, 6:00 PM",
      attendees: 28,
      capacity: 75,
      status: "Available",
      location: "Gallery Hall",
    },
  ];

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
                  <BarChart3 className="h-8 w-8 text-blue-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Executive Dashboard
                  </h1>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Real-time insights and operational analytics for{" "}
                  {currentUser?.club || "Riverside Country Club"}
                </p>
                <div className="flex items-center gap-6 text-blue-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-sm font-medium">Live Data</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {formatTime(currentTime)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {formatDate(currentTime)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Data
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${metric.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-emerald-600">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="text-xs font-medium">
                        {metric.percentage}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 mb-1">
                      {metric.value}
                    </p>
                    <p className="text-sm text-slate-600">{metric.title}</p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {metric.change}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-600" />
                  Recent Activity
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg ${activity.bgColor} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className={`w-5 h-5 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">
                        {activity.title}
                      </p>
                      <p className="text-sm text-slate-600 truncate">
                        {activity.description}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Upcoming Events
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Event
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => {
                const occupancyPercentage =
                  (event.attendees / event.capacity) * 100;

                return (
                  <div
                    key={index}
                    className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {event.title}
                        </p>
                        <p className="text-xs text-slate-600">{event.date}</p>
                      </div>
                      <Badge
                        className={`text-xs ${
                          event.status === "Full"
                            ? "bg-red-100 text-red-700"
                            : event.status === "Almost Full"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {event.status}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>
                          {event.attendees}/{event.capacity} attendees
                        </span>
                        <span>{occupancyPercentage.toFixed(0)}% capacity</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            occupancyPercentage >= 90
                              ? "bg-red-500"
                              : occupancyPercentage >= 75
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                          }`}
                          style={{ width: `${occupancyPercentage}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Membership Overview */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-600" />
              Membership Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">156</p>
                    <p className="text-sm text-slate-600">members</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900">
                    Platinum Elite
                  </h3>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 transition-all duration-500"
                      style={{ width: "67%" }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">67% of members</span>
                    <span className="font-medium text-slate-900">$324,000</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">89</p>
                    <p className="text-sm text-slate-600">members</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900">
                    Gold Preferred
                  </h3>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 transition-all duration-500"
                      style={{ width: "23%" }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">23% of members</span>
                    <span className="font-medium text-slate-900">$142,000</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">34</p>
                    <p className="text-sm text-slate-600">members</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900">Silver Club</h3>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-slate-400 to-slate-500 transition-all duration-500"
                      style={{ width: "10%" }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">10% of members</span>
                    <span className="font-medium text-slate-900">$19,000</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
