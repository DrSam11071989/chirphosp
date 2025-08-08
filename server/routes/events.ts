/**
 * Events management API routes
 */

import { Router, Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorHandler";
import { authenticateUser, requireRole } from "../middleware/auth";
import type { ApiResponse, PaginatedResponse } from "@shared/types";

const router = Router();

// Apply authentication to all event routes
router.use(authenticateUser);

// Demo events data
const demoEvents = [
  {
    id: "event-1",
    title: "Annual Charity Golf Tournament",
    description: "Join us for our signature charity event supporting local education initiatives. This championship-style tournament features prizes, dinner, and networking opportunities.",
    category: "Golf",
    startDate: "2024-03-15T09:00:00Z",
    endDate: "2024-03-15T18:00:00Z",
    capacity: 144,
    registered: 127,
    waitlist: 23,
    price: 350,
    location: "Championship Golf Course",
    organizer: "Events Committee",
    tags: ["Charity", "Golf", "Networking", "Premium"],
    targetSegments: ["High-Value Members", "Golf Enthusiasts"],
    status: "published",
    registrationDeadline: "2024-03-10T23:59:59Z",
    images: ["/api/placeholder/400/300"],
    requirements: ["Golf attire required", "Handicap certificate"],
    schedule: [
      { time: "09:00", activity: "Registration & Continental Breakfast" },
      { time: "10:00", activity: "Shotgun Start" },
      { time: "15:00", activity: "Awards Ceremony" },
      { time: "16:00", activity: "Charity Dinner" },
    ],
  },
  {
    id: "event-2",
    title: "Wine & Dine Experience",
    description: "Exclusive wine tasting with renowned sommelier Jean-Pierre Dubois and five-course pairing dinner prepared by our Michelin-starred chef.",
    category: "Dining",
    startDate: "2024-02-28T18:30:00Z",
    endDate: "2024-02-28T22:00:00Z",
    capacity: 48,
    registered: 48,
    waitlist: 15,
    price: 195,
    location: "Main Dining Room",
    organizer: "Culinary Team",
    tags: ["Wine", "Dining", "Premium", "Exclusive"],
    targetSegments: ["High-Value Members", "Culinary Enthusiasts"],
    status: "published",
    registrationDeadline: "2024-02-25T23:59:59Z",
    images: ["/api/placeholder/400/300"],
    requirements: ["Smart casual attire", "21+ only"],
    schedule: [
      { time: "18:30", activity: "Welcome Reception" },
      { time: "19:00", activity: "Wine Tasting Begins" },
      { time: "20:00", activity: "Five-Course Dinner" },
      { time: "22:00", activity: "Coffee & Digestifs" },
    ],
  },
  {
    id: "event-3",
    title: "Business Leaders Breakfast",
    description: "Monthly networking breakfast for executive members featuring guest speaker and industry insights.",
    category: "Business",
    startDate: "2024-02-20T07:30:00Z",
    endDate: "2024-02-20T09:00:00Z",
    capacity: 32,
    registered: 28,
    waitlist: 0,
    price: 0,
    location: "Executive Lounge",
    organizer: "Business Development",
    tags: ["Networking", "Business", "Breakfast", "Executive"],
    targetSegments: ["High-Value Members", "Business Professionals"],
    status: "published",
    registrationDeadline: "2024-02-18T23:59:59Z",
    images: ["/api/placeholder/400/300"],
    requirements: ["Business attire", "RSVP required"],
    schedule: [
      { time: "07:30", activity: "Networking & Breakfast" },
      { time: "08:00", activity: "Guest Speaker Presentation" },
      { time: "08:30", activity: "Q&A Session" },
      { time: "09:00", activity: "Closing Remarks" },
    ],
  },
  {
    id: "event-4",
    title: "Spa Wellness Retreat",
    description: "Full-day wellness experience including yoga, meditation, spa treatments, and healthy cuisine.",
    category: "Wellness",
    startDate: "2024-03-10T08:00:00Z",
    endDate: "2024-03-10T17:00:00Z",
    capacity: 24,
    registered: 18,
    waitlist: 0,
    price: 280,
    location: "Spa & Wellness Center",
    organizer: "Wellness Team",
    tags: ["Wellness", "Spa", "Yoga", "Meditation"],
    targetSegments: ["All Members", "Wellness Enthusiasts"],
    status: "published",
    registrationDeadline: "2024-03-05T23:59:59Z",
    images: ["/api/placeholder/400/300"],
    requirements: ["Comfortable attire", "Yoga mat provided"],
    schedule: [
      { time: "08:00", activity: "Welcome & Healthy Breakfast" },
      { time: "09:00", activity: "Morning Yoga Session" },
      { time: "10:30", activity: "Spa Treatment Options" },
      { time: "12:30", activity: "Mindful Lunch" },
      { time: "14:00", activity: "Meditation Workshop" },
      { time: "16:00", activity: "Closing Circle" },
    ],
  },
];

// Get all events with filtering and pagination
router.get("/", asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const category = req.query.category as string;
  const status = req.query.status as string;
  const upcoming = req.query.upcoming === "true";
  const search = req.query.search as string;

  let filteredEvents = [...demoEvents];

  // Apply filters
  if (category) {
    filteredEvents = filteredEvents.filter(event => event.category === category);
  }

  if (status) {
    filteredEvents = filteredEvents.filter(event => event.status === status);
  }

  if (upcoming) {
    const now = new Date();
    filteredEvents = filteredEvents.filter(event => new Date(event.startDate) > now);
  }

  if (search) {
    filteredEvents = filteredEvents.filter(event =>
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase()) ||
      event.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
    );
  }

  // Sort by start date
  filteredEvents.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedEvents = filteredEvents.slice(startIndex, endIndex);

  const response: PaginatedResponse<typeof demoEvents[0]> = {
    data: paginatedEvents,
    pagination: {
      page,
      limit,
      total: filteredEvents.length,
      totalPages: Math.ceil(filteredEvents.length / limit),
    },
    status: "success",
  };

  res.json(response);
}));

// Get event by ID
router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const event = demoEvents.find(e => e.id === eventId);

  if (!event) {
    throw new AppError(
      "Event not found",
      404,
      "EVENT_NOT_FOUND"
    );
  }

  const response: ApiResponse<typeof event> = {
    data: event,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Register for event
router.post("/:id/register", asyncHandler(async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const event = demoEvents.find(e => e.id === eventId);

  if (!event) {
    throw new AppError(
      "Event not found",
      404,
      "EVENT_NOT_FOUND"
    );
  }

  // Check if event is full
  if (event.registered >= event.capacity) {
    // Add to waitlist
    const registration = {
      id: `reg-${Date.now()}`,
      eventId,
      memberId: req.user?.id || "unknown",
      memberName: req.user?.name || "Unknown Member",
      status: "waitlisted",
      registeredAt: new Date().toISOString(),
      position: event.waitlist + 1,
    };

    const response: ApiResponse<typeof registration> = {
      data: registration,
      status: "success",
      message: "Added to waitlist successfully",
      timestamp: new Date().toISOString(),
    };

    return res.json(response);
  }

  // Check registration deadline
  if (new Date() > new Date(event.registrationDeadline)) {
    throw new AppError(
      "Registration deadline has passed",
      400,
      "REGISTRATION_CLOSED"
    );
  }

  const registration = {
    id: `reg-${Date.now()}`,
    eventId,
    memberId: req.user?.id || "unknown",
    memberName: req.user?.name || "Unknown Member",
    status: "confirmed",
    registeredAt: new Date().toISOString(),
    paymentStatus: event.price > 0 ? "pending" : "not_required",
    specialRequests: req.body.specialRequests || "",
  };

  const response: ApiResponse<typeof registration> = {
    data: registration,
    status: "success",
    message: "Registration successful",
    timestamp: new Date().toISOString(),
  };

  res.status(201).json(response);
}));

// Cancel event registration
router.delete("/:id/register", asyncHandler(async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const event = demoEvents.find(e => e.id === eventId);

  if (!event) {
    throw new AppError(
      "Event not found",
      404,
      "EVENT_NOT_FOUND"
    );
  }

  const response: ApiResponse<any> = {
    data: {
      eventId,
      memberId: req.user?.id,
      status: "cancelled",
      cancelledAt: new Date().toISOString(),
    },
    status: "success",
    message: "Registration cancelled successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Create new event (admin only)
router.post("/", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const {
    title,
    description,
    category,
    startDate,
    endDate,
    capacity,
    price,
    location,
    tags,
    targetSegments,
    requirements,
  } = req.body;

  // Validate required fields
  if (!title || !description || !category || !startDate || !capacity || !location) {
    throw new AppError(
      "Missing required fields",
      400,
      "VALIDATION_ERROR"
    );
  }

  const newEvent = {
    id: `event-${Date.now()}`,
    title,
    description,
    category,
    startDate,
    endDate: endDate || startDate,
    capacity,
    registered: 0,
    waitlist: 0,
    price: price || 0,
    location,
    organizer: req.user?.name || "Unknown Organizer",
    tags: tags || [],
    targetSegments: targetSegments || ["All Members"],
    status: "draft",
    registrationDeadline: new Date(new Date(startDate).getTime() - 24 * 60 * 60 * 1000).toISOString(),
    images: [],
    requirements: requirements || [],
    schedule: [],
  };

  const response: ApiResponse<typeof newEvent> = {
    data: newEvent,
    status: "success",
    message: "Event created successfully",
    timestamp: new Date().toISOString(),
  };

  res.status(201).json(response);
}));

// Update event (admin only)
router.put("/:id", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const updates = req.body;

  const event = demoEvents.find(e => e.id === eventId);
  if (!event) {
    throw new AppError(
      "Event not found",
      404,
      "EVENT_NOT_FOUND"
    );
  }

  // In a real app, you would update the database here
  const updatedEvent = { ...event, ...updates };

  const response: ApiResponse<typeof updatedEvent> = {
    data: updatedEvent,
    status: "success",
    message: "Event updated successfully",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get event registrations (admin only)
router.get("/:id/registrations", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const event = demoEvents.find(e => e.id === eventId);

  if (!event) {
    throw new AppError(
      "Event not found",
      404,
      "EVENT_NOT_FOUND"
    );
  }

  // Mock registrations data
  const registrations = [
    {
      id: "reg-1",
      eventId,
      memberId: "member-1",
      memberName: "Alexander Pemberton III",
      status: "confirmed",
      registeredAt: "2024-01-15T10:30:00Z",
      paymentStatus: "paid",
      specialRequests: "Vegetarian meal please",
    },
    {
      id: "reg-2",
      eventId,
      memberId: "member-2",
      memberName: "Victoria Ashworth",
      status: "confirmed",
      registeredAt: "2024-01-16T14:20:00Z",
      paymentStatus: "paid",
      specialRequests: "",
    },
  ];

  const response: ApiResponse<typeof registrations> = {
    data: registrations,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

// Get event statistics (admin only)
router.get("/stats/overview", requireRole("club-admin", "chirp-admin"), asyncHandler(async (req: Request, res: Response) => {
  const stats = {
    totalEvents: demoEvents.length,
    upcomingEvents: demoEvents.filter(e => new Date(e.startDate) > new Date()).length,
    totalRegistrations: demoEvents.reduce((sum, e) => sum + e.registered, 0),
    averageAttendance: 87.5,
    revenue: {
      totalRevenue: 52450,
      averageTicketPrice: 156,
      paidEvents: demoEvents.filter(e => e.price > 0).length,
    },
    popularCategories: [
      { category: "Dining", events: 8, registrations: 234 },
      { category: "Golf", events: 6, registrations: 189 },
      { category: "Business", events: 4, registrations: 98 },
      { category: "Wellness", events: 3, registrations: 67 },
    ],
  };

  const response: ApiResponse<typeof stats> = {
    data: stats,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  res.json(response);
}));

export { router as eventRoutes };
