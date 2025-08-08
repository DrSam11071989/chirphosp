import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Calendar,
  Plus,
  Edit3,
  Trash2,
  Users,
  MapPin,
  Clock,
  Crown,
  Star,
  Award,
  Wine,
  Utensils,
  Music,
  Coffee,
  Car,
  Camera,
  Send,
  Eye,
  Filter,
  Download,
  Search,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Info,
  Bell,
  Mail,
  Phone,
  Globe,
  Target,
  Zap,
  Heart,
  Gift,
  Sparkles,
  Diamond,
  Plane,
  Building,
  Settings,
  BarChart3,
  TrendingUp,
  DollarSign,
  ChevronRight,
  ArrowUpRight,
  RefreshCw,
  Copy,
} from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  endTime: string;
  venue: string;
  capacity: number;
  registrations: number;
  price: number;
  isPrivate: boolean;
  requiresApproval: boolean;
  tags: string[];
  organizer: string;
  club: string;
  status: "draft" | "published" | "cancelled" | "completed";
  image?: string;
  amenities: string[];
  dressCode: string;
  rsvpDeadline: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

interface NewEvent {
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  endTime: string;
  venue: string;
  capacity: number;
  price: number;
  isPrivate: boolean;
  requiresApproval: boolean;
  tags: string[];
  amenities: string[];
  dressCode: string;
  rsvpDeadline: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

const eventCategories = [
  { id: "dining", label: "Fine Dining", icon: Utensils, color: "from-rose-500 to-pink-500" },
  { id: "social", label: "Social Events", icon: Users, color: "from-blue-500 to-cyan-500" },
  { id: "wellness", label: "Wellness & Spa", icon: Heart, color: "from-emerald-500 to-teal-500" },
  { id: "entertainment", label: "Entertainment", icon: Music, color: "from-purple-500 to-indigo-500" },
  { id: "sports", label: "Sports & Recreation", icon: Target, color: "from-amber-500 to-yellow-500" },
  { id: "business", label: "Business & Networking", icon: Building, color: "from-slate-600 to-slate-700" },
  { id: "cultural", label: "Cultural Events", icon: Award, color: "from-violet-500 to-purple-500" },
  { id: "seasonal", label: "Seasonal Celebrations", icon: Sparkles, color: "from-orange-500 to-red-500" },
];

const venues = [
  "Main Dining Room",
  "Private Dining Room",
  "Terrace Lounge",
  "Wine Cellar",
  "Pool Deck",
  "Spa & Wellness Center", 
  "Tennis Courts",
  "Golf Course",
  "Library Lounge",
  "Ballroom",
  "Garden Pavilion",
  "Executive Boardroom",
];

const amenities = [
  "Valet Parking",
  "Professional Photography",
  "Live Music",
  "Wine Pairing",
  "Cocktail Service",
  "Concierge Support",
  "Transportation",
  "Audio/Visual Equipment",
  "Floral Arrangements",
  "Personal Chef",
  "Sommelier Service",
  "Gift Bags",
];

const dressCodes = [
  "Casual Elegant",
  "Business Formal",
  "Black Tie",
  "Cocktail Attire",
  "Smart Casual",
  "Resort Casual",
  "Formal",
  "Creative Black Tie",
];

export default function EventManagement() {
  const [activeTab, setActiveTab] = useState<"events" | "create" | "analytics">("events");
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newEvent, setNewEvent] = useState<NewEvent>({
    title: "",
    description: "",
    category: "",
    date: "",
    time: "",
    endTime: "",
    venue: "",
    capacity: 50,
    price: 0,
    isPrivate: false,
    requiresApproval: false,
    tags: [],
    amenities: [],
    dressCode: "",
    rsvpDeadline: "",
    contactInfo: {
      name: "",
      email: "",
      phone: "",
    },
  });

  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem("chirp-user") || "{}");
  const userRole = userData.role;
  const clubName = userData.club || "All Clubs";

  // Load events from localStorage on mount
  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("chirp-events") || "[]");
    setEvents(storedEvents);
    setFilteredEvents(storedEvents);
  }, []);

  // Filter events based on search and filters
  useEffect(() => {
    let filtered = events;

    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter(event => event.category === filterCategory);
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter(event => event.status === filterStatus);
    }

    // Filter by club for club admins (platform admins can see all)
    if (userRole === "club-admin") {
      filtered = filtered.filter(event => event.club === clubName);
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, filterCategory, filterStatus, userRole, clubName]);

  const handleInputChange = useCallback((field: string, value: any) => {
    if (field.includes('.')) {
      const [section, subField] = field.split('.');
      setNewEvent(prev => ({
        ...prev,
        [section]: {
          ...prev[section as keyof NewEvent],
          [subField]: value,
        },
      }));
    } else {
      setNewEvent(prev => ({ ...prev, [field]: value }));
    }
  }, []);

  const handleTagAdd = useCallback((tag: string) => {
    if (tag && !newEvent.tags.includes(tag)) {
      setNewEvent(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  }, [newEvent.tags]);

  const handleTagRemove = useCallback((tag: string) => {
    setNewEvent(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
  }, []);

  const handleAmenityToggle = useCallback((amenity: string) => {
    setNewEvent(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  }, []);

  const validateEvent = (): boolean => {
    return !!(
      newEvent.title.trim() &&
      newEvent.description.trim() &&
      newEvent.category &&
      newEvent.date &&
      newEvent.time &&
      newEvent.venue &&
      newEvent.capacity > 0
    );
  };

  const handleSubmitEvent = async () => {
    if (!validateEvent()) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const eventData: Event = {
        id: editingEvent?.id || `event-${Date.now()}`,
        ...newEvent,
        registrations: editingEvent?.registrations || 0,
        organizer: userData.name || "Event Organizer",
        club: userRole === "chirp-admin" ? "Platform Event" : clubName,
        status: "draft",
      };

      const updatedEvents = editingEvent
        ? events.map(event => event.id === editingEvent.id ? eventData : event)
        : [...events, eventData];

      setEvents(updatedEvents);
      localStorage.setItem("chirp-events", JSON.stringify(updatedEvents));

      // Reset form
      setNewEvent({
        title: "",
        description: "",
        category: "",
        date: "",
        time: "",
        endTime: "",
        venue: "",
        capacity: 50,
        price: 0,
        isPrivate: false,
        requiresApproval: false,
        tags: [],
        amenities: [],
        dressCode: "",
        rsvpDeadline: "",
        contactInfo: { name: "", email: "", phone: "" },
      });

      setEditingEvent(null);
      setShowEventModal(false);
      setActiveTab("events");

    } catch (error) {
      console.error("Failed to submit event:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setNewEvent({
      title: event.title,
      description: event.description,
      category: event.category,
      date: event.date,
      time: event.time,
      endTime: event.endTime,
      venue: event.venue,
      capacity: event.capacity,
      price: event.price,
      isPrivate: event.isPrivate,
      requiresApproval: event.requiresApproval,
      tags: event.tags,
      amenities: event.amenities,
      dressCode: event.dressCode,
      rsvpDeadline: event.rsvpDeadline,
      contactInfo: event.contactInfo,
    });
    setActiveTab("create");
  };

  const handleDeleteEvent = (eventId: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      const updatedEvents = events.filter(event => event.id !== eventId);
      setEvents(updatedEvents);
      localStorage.setItem("chirp-events", JSON.stringify(updatedEvents));
    }
  };

  const handleStatusChange = (eventId: string, newStatus: Event["status"]) => {
    const updatedEvents = events.map(event =>
      event.id === eventId ? { ...event, status: newStatus } : event
    );
    setEvents(updatedEvents);
    localStorage.setItem("chirp-events", JSON.stringify(updatedEvents));
  };

  const getStatusColor = (status: Event["status"]) => {
    switch (status) {
      case "draft": return "bg-slate-100 text-slate-700";
      case "published": return "bg-emerald-100 text-emerald-700";
      case "cancelled": return "bg-red-100 text-red-700";
      case "completed": return "bg-blue-100 text-blue-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  const getCategoryIcon = (categoryId: string) => {
    const category = eventCategories.find(cat => cat.id === categoryId);
    return category?.icon || Calendar;
  };

  const getCategoryColor = (categoryId: string) => {
    const category = eventCategories.find(cat => cat.id === categoryId);
    return category?.color || "from-slate-500 to-slate-600";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric", 
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const eventStats = {
    total: events.length,
    published: events.filter(e => e.status === "published").length,
    draft: events.filter(e => e.status === "draft").length,
    totalRegistrations: events.reduce((sum, e) => sum + e.registrations, 0),
  };

  const renderEventsTab = () => (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Total Events", value: eventStats.total, icon: Calendar, color: "from-blue-500 to-cyan-500" },
          { title: "Published", value: eventStats.published, icon: CheckCircle, color: "from-emerald-500 to-teal-500" },
          { title: "Drafts", value: eventStats.draft, icon: Edit3, color: "from-amber-500 to-yellow-500" },
          { title: "Total RSVPs", value: eventStats.totalRegistrations, icon: Users, color: "from-purple-500 to-indigo-500" },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-sm text-slate-600">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters and Search */}
      <Card className="border-0 shadow-xl">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search events by title, description, or venue..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-2 rounded-xl"
              />
            </div>
            <div className="flex gap-3">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48 h-12 border-2 rounded-xl">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {eventCategories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32 h-12 border-2 rounded-xl">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>

              <Button
                onClick={() => setActiveTab("create")}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white h-12 px-6"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredEvents.map((event) => {
          const Icon = getCategoryIcon(event.category);
          return (
            <Card key={event.id} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${getCategoryColor(event.category)}`}></div>
              
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getCategoryColor(event.category)} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                    {event.isPrivate && (
                      <Badge variant="outline" className="text-xs">
                        <Crown className="w-3 h-3 mr-1" />
                        Private
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {event.description}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-500" />
                      <span>{formatTime(event.time)} - {formatTime(event.endTime)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-500" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-500" />
                      <span>{event.registrations}/{event.capacity} registered</span>
                    </div>
                    {event.price > 0 && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        <span>${event.price}</span>
                      </div>
                    )}
                  </div>

                  {event.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {event.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {event.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{event.tags.length - 3} more
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditEvent(event)}
                      >
                        <Edit3 className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteEvent(event.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                    
                    <Select value={event.status} onValueChange={(status: Event["status"]) => handleStatusChange(event.id, status)}>
                      <SelectTrigger className="w-32 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredEvents.length === 0 && (
        <Card className="border-0 shadow-xl">
          <CardContent className="p-12 text-center">
            <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No events found
            </h3>
            <p className="text-slate-600 mb-6">
              {searchTerm || filterCategory !== "all" || filterStatus !== "all"
                ? "Try adjusting your search criteria or filters."
                : "Start by creating your first event."}
            </p>
            <Button
              onClick={() => setActiveTab("create")}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Event
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderCreateTab = () => (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          {editingEvent ? "Edit Event" : "Create New Event"}
        </h2>
        <p className="text-slate-600">
          {editingEvent ? "Update event details" : "Design a memorable experience for your members"}
        </p>
      </div>

      <Card className="border-0 shadow-2xl">
        <CardContent className="p-8 space-y-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Event Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base font-medium">
                  Event Title *
                </Label>
                <Input
                  id="title"
                  placeholder="Enter event title..."
                  value={newEvent.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-base font-medium">
                  Category *
                </Label>
                <Select value={newEvent.category} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {eventCategories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-medium">
                Description *
              </Label>
              <Textarea
                id="description"
                placeholder="Describe your event in detail..."
                value={newEvent.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="min-h-32 text-base resize-none"
              />
            </div>
          </div>

          {/* Date and Time */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-500" />
              Schedule
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-base font-medium">
                  Event Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-base font-medium">
                  Start Time *
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => handleInputChange("time", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime" className="text-base font-medium">
                  End Time
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={newEvent.endTime}
                  onChange={(e) => handleInputChange("endTime", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rsvpDeadline" className="text-base font-medium">
                  RSVP Deadline
                </Label>
                <Input
                  id="rsvpDeadline"
                  type="date"
                  value={newEvent.rsvpDeadline}
                  onChange={(e) => handleInputChange("rsvpDeadline", e.target.value)}
                  className="h-12 text-base"
                />
              </div>
            </div>
          </div>

          {/* Venue and Capacity */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-500" />
              Venue & Capacity
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="venue" className="text-base font-medium">
                  Venue *
                </Label>
                <Select value={newEvent.venue} onValueChange={(value) => handleInputChange("venue", value)}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Select venue" />
                  </SelectTrigger>
                  <SelectContent>
                    {venues.map(venue => (
                      <SelectItem key={venue} value={venue}>
                        {venue}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity" className="text-base font-medium">
                  Capacity *
                </Label>
                <Input
                  id="capacity"
                  type="number"
                  min="1"
                  value={newEvent.capacity}
                  onChange={(e) => handleInputChange("capacity", parseInt(e.target.value) || 0)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-base font-medium">
                  Price ($)
                </Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={newEvent.price}
                  onChange={(e) => handleInputChange("price", parseFloat(e.target.value) || 0)}
                  className="h-12 text-base"
                />
              </div>
            </div>
          </div>

          {/* Amenities and Services */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              Amenities & Services
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {amenities.map((amenity) => (
                <div
                  key={amenity}
                  onClick={() => handleAmenityToggle(amenity)}
                  className={`p-3 border-2 rounded-xl cursor-pointer transition-all text-center ${
                    newEvent.amenities.includes(amenity)
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 hover:border-emerald-300 text-slate-600"
                  }`}
                >
                  <span className="font-medium text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dress Code */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Crown className="w-5 h-5 text-indigo-500" />
              Event Style
            </h3>

            <div className="space-y-2">
              <Label htmlFor="dressCode" className="text-base font-medium">
                Dress Code
              </Label>
              <Select value={newEvent.dressCode} onValueChange={(value) => handleInputChange("dressCode", value)}>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select dress code" />
                </SelectTrigger>
                <SelectContent>
                  {dressCodes.map(code => (
                    <SelectItem key={code} value={code}>
                      {code}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Settings className="w-5 h-5 text-slate-600" />
              Event Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="isPrivate"
                  checked={newEvent.isPrivate}
                  onCheckedChange={(checked) => handleInputChange("isPrivate", checked)}
                />
                <Label htmlFor="isPrivate" className="text-base font-medium cursor-pointer">
                  Private Event
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="requiresApproval"
                  checked={newEvent.requiresApproval}
                  onCheckedChange={(checked) => handleInputChange("requiresApproval", checked)}
                />
                <Label htmlFor="requiresApproval" className="text-base font-medium cursor-pointer">
                  Requires Approval
                </Label>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-500" />
              Contact Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="contactName" className="text-base font-medium">
                  Contact Name
                </Label>
                <Input
                  id="contactName"
                  placeholder="Event coordinator name"
                  value={newEvent.contactInfo.name}
                  onChange={(e) => handleInputChange("contactInfo.name", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactEmail" className="text-base font-medium">
                  Contact Email
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="contact@email.com"
                  value={newEvent.contactInfo.email}
                  onChange={(e) => handleInputChange("contactInfo.email", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone" className="text-base font-medium">
                  Contact Phone
                </Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={newEvent.contactInfo.phone}
                  onChange={(e) => handleInputChange("contactInfo.phone", e.target.value)}
                  className="h-12 text-base"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-between pt-8 border-t border-slate-200">
            <Button
              variant="outline"
              onClick={() => {
                setActiveTab("events");
                setEditingEvent(null);
                setNewEvent({
                  title: "",
                  description: "",
                  category: "",
                  date: "",
                  time: "",
                  endTime: "",
                  venue: "",
                  capacity: 50,
                  price: 0,
                  isPrivate: false,
                  requiresApproval: false,
                  tags: [],
                  amenities: [],
                  dressCode: "",
                  rsvpDeadline: "",
                  contactInfo: { name: "", email: "", phone: "" },
                });
              }}
              className="px-8 py-3"
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmitEvent}
              disabled={!validateEvent() || isSubmitting}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  {editingEvent ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {editingEvent ? "Update Event" : "Create Event"}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Event Analytics
        </h2>
        <p className="text-slate-600">
          Insights and performance metrics for your events
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="border-0 shadow-xl">
          <CardContent className="p-6 text-center">
            <BarChart3 className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Registration Trends</h3>
            <p className="text-3xl font-bold text-blue-600 mb-1">+47%</p>
            <p className="text-sm text-slate-600">vs. last month</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Avg. Attendance</h3>
            <p className="text-3xl font-bold text-emerald-600 mb-1">87%</p>
            <p className="text-sm text-slate-600">of capacity filled</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-6 text-center">
            <DollarSign className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Revenue</h3>
            <p className="text-3xl font-bold text-amber-600 mb-1">$12.4K</p>
            <p className="text-sm text-slate-600">this month</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-xl">
        <CardContent className="p-8 text-center">
          <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Detailed Analytics Coming Soon
          </h3>
          <p className="text-slate-600">
            Advanced event analytics, member engagement metrics, and performance insights will be available soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-8 md:px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-2xl">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Event Management
                  </h1>
                  <p className="text-xl text-blue-100">
                    {userRole === "chirp-admin" ? "Platform Events" : clubName}
                  </p>
                </div>
              </div>

              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Create, manage, and analyze world-class events that deliver exceptional experiences for your members.
              </p>

              {/* Tab Navigation */}
              <div className="flex items-center justify-center gap-4 mt-8">
                {[
                  { id: "events" as const, label: "Events", icon: Calendar },
                  { id: "create" as const, label: "Create", icon: Plus },
                  { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-white text-slate-900 shadow-lg"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 md:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          {activeTab === "events" && renderEventsTab()}
          {activeTab === "create" && renderCreateTab()}
          {activeTab === "analytics" && renderAnalyticsTab()}
        </div>
      </div>
    </div>
  );
}
