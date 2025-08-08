import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Building,
  Plus,
  Search,
  Edit3,
  Trash2,
  MapPin,
  Phone,
  Mail,
  Users,
  Calendar,
  DollarSign,
  Activity,
  Eye,
  Settings,
  Crown,
  Star,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";

const demoClubs = [
  {
    id: "1",
    name: "Riverside Country Club",
    address: "123 Club Drive, Beverly Hills, CA 90210",
    phone: "+1 (555) 123-4567",
    email: "info@riverside.club",
    website: "www.riverside.club",
    status: "Active",
    established: 1925,
    memberCount: 2847,
    tier: "Premium",
    monthlyRevenue: 485000,
    lastActivity: "2024-01-15T16:30:00Z",
    features: ["Golf Course", "Spa", "Tennis Courts", "Fine Dining"],
    admin: "Sarah Martinez",
    adminEmail: "sarah.martinez@riverside.club",
  },
  {
    id: "2",
    name: "Oceanview Golf Resort",
    address: "456 Ocean Drive, Malibu, CA 90265",
    phone: "+1 (555) 987-6543",
    email: "info@oceanview.golf",
    website: "www.oceanview.golf",
    status: "Active",
    established: 1952,
    memberCount: 1456,
    tier: "Standard",
    monthlyRevenue: 245000,
    lastActivity: "2024-01-15T14:20:00Z",
    features: ["Golf Course", "Pro Shop", "Clubhouse"],
    admin: "Michael Thompson",
    adminEmail: "michael.thompson@oceanview.golf",
  },
  {
    id: "3",
    name: "Metropolitan Tennis Club",
    address: "789 Metro Ave, New York, NY 10021",
    phone: "+1 (555) 456-7890",
    email: "info@metro.tennis",
    website: "www.metro.tennis",
    status: "Pending Setup",
    established: 1978,
    memberCount: 892,
    tier: "Standard",
    monthlyRevenue: 125000,
    lastActivity: "2024-01-14T10:15:00Z",
    features: ["Tennis Courts", "Fitness Center", "Lounge"],
    admin: "Jennifer Chen",
    adminEmail: "jennifer.chen@metro.tennis",
  },
];

export default function ClubManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showAddClub, setShowAddClub] = useState(false);

  const filteredClubs = demoClubs.filter((club) => {
    const matchesSearch =
      club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || club.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-100 text-emerald-700";
      case "Pending Setup":
        return "bg-amber-100 text-amber-700";
      case "Inactive":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "Premium":
        return "bg-gradient-to-r from-amber-500 to-yellow-500 text-white";
      case "Standard":
        return "bg-gradient-to-r from-blue-500 to-indigo-500 text-white";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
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
                  <Building className="h-8 w-8 text-blue-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Club Management
                  </h1>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Centralized administration for all clubs in the Chirp platform
                </p>
                <div className="flex items-center gap-2 text-blue-400">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Platform Administrator Access
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Platform Analytics
                </Button>
                <Button
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg"
                  onClick={() => setShowAddClub(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Club
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-8">
        {/* Search and Filters */}
        <Card className="border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search clubs by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 border-2 rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-blue-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Pending Setup">Pending Setup</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">3</p>
                <p className="text-sm text-slate-600">Total Clubs</p>
                <p className="text-xs text-emerald-600 mt-1">+1 this month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">5,195</p>
                <p className="text-sm text-slate-600">Total Members</p>
                <p className="text-xs text-emerald-600 mt-1">+234 this month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">$855K</p>
                <p className="text-sm text-slate-600">Platform Revenue</p>
                <p className="text-xs text-emerald-600 mt-1">+18% this month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-amber-600" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 mb-1">99.9%</p>
                <p className="text-sm text-slate-600">Platform Uptime</p>
                <p className="text-xs text-emerald-600 mt-1">
                  All systems operational
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredClubs.map((club) => (
            <Card
              key={club.id}
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {club.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {club.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        Est. {club.established}
                      </p>
                      <div className="flex gap-2 mt-1">
                        <Badge
                          className={`text-xs ${getStatusBadge(club.status)}`}
                        >
                          {club.status}
                        </Badge>
                        <Badge className={`text-xs ${getTierBadge(club.tier)}`}>
                          {club.tier}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit3 className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-3 h-3" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    {club.address}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4" />
                    {club.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail className="w-4 h-4" />
                    {club.email}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">
                      {club.memberCount.toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-600">Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">
                      {formatCurrency(club.monthlyRevenue)}
                    </p>
                    <p className="text-xs text-slate-600">Monthly Revenue</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">
                      {club.features.length}
                    </p>
                    <p className="text-xs text-slate-600">Features</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-900">
                    Club Administrator
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-xs">
                      {club.admin
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {club.admin}
                      </p>
                      <p className="text-xs text-slate-600">
                        {club.adminEmail}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-3 h-3 mr-1" />
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                  >
                    <Users className="w-3 h-3 mr-1" />
                    Manage Members
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <Card className="border-0 shadow-xl">
            <CardContent className="p-12 text-center">
              <Building className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                No clubs found
              </h3>
              <p className="text-slate-600">
                Try adjusting your search criteria or add a new club.
              </p>
              <Button
                className="mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                onClick={() => setShowAddClub(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Club
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Club Modal Placeholder */}
      {showAddClub && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Add New Club</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddClub(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clubName">Club Name</Label>
                  <Input id="clubName" placeholder="Enter club name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="established">Year Established</Label>
                  <Input id="established" type="number" placeholder="1925" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Club Drive, Beverly Hills, CA 90210"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="info@club.com" />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowAddClub(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Club
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
