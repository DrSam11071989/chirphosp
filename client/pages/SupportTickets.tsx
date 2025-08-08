import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Ticket,
  Plus,
  Filter,
  Search,
  Clock,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  User,
  Calendar,
  Tag,
  TrendingUp,
  Users,
  AlertTriangle,
} from 'lucide-react';

interface SupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  description: string;
  category: 'technical' | 'billing' | 'member-service' | 'facilities' | 'events' | 'general';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'pending-member' | 'resolved' | 'closed';
  memberId: string;
  memberName: string;
  memberTier: string;
  assignedTo?: string;
  assignedToName?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  responseTime?: number; // in hours
  resolutionTime?: number; // in hours
  satisfactionRating?: number;
  tags: string[];
  comments: TicketComment[];
}

interface TicketComment {
  id: string;
  author: string;
  authorType: 'admin' | 'member' | 'system';
  content: string;
  createdAt: string;
  isInternal: boolean;
}

interface TicketMetrics {
  totalTickets: number;
  openTickets: number;
  averageResponseTime: number;
  averageResolutionTime: number;
  satisfactionScore: number;
  ticketsByCategory: Record<string, number>;
  ticketsByPriority: Record<string, number>;
}

export default function SupportTickets(): JSX.Element {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<SupportTicket[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [metrics, setMetrics] = useState<TicketMetrics | null>(null);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockTickets: SupportTicket[] = [
      {
        id: 'ticket-001',
        ticketNumber: 'CHIRP-2024-001',
        subject: 'Unable to register for Wine Tasting Event',
        description: 'Member reports getting an error message when trying to register for the upcoming wine tasting event. The error occurs after clicking the register button.',
        category: 'technical',
        priority: 'high',
        status: 'open',
        memberId: 'mb-001',
        memberName: 'Alexander Pemberton III',
        memberTier: 'Platinum',
        createdAt: '2024-01-20T09:30:00Z',
        updatedAt: '2024-01-20T09:30:00Z',
        tags: ['event-registration', 'web-issue'],
        comments: [
          {
            id: 'comment-001',
            author: 'Alexander Pemberton III',
            authorType: 'member',
            content: 'I keep getting a "Payment processing error" when I try to register. I\'ve tried multiple credit cards.',
            createdAt: '2024-01-20T09:30:00Z',
            isInternal: false,
          },
        ],
      },
      {
        id: 'ticket-002',
        ticketNumber: 'CHIRP-2024-002',
        subject: 'Request for dietary accommodation',
        description: 'Member requesting gluten-free options for upcoming gala dinner. Has celiac disease and needs special menu preparation.',
        category: 'member-service',
        priority: 'medium',
        status: 'in-progress',
        memberId: 'mb-003',
        memberName: 'Diana Thornfield',
        memberTier: 'Silver',
        assignedTo: 'ca-001',
        assignedToName: 'Sarah Martinez',
        createdAt: '2024-01-19T14:15:00Z',
        updatedAt: '2024-01-20T08:00:00Z',
        responseTime: 2,
        tags: ['dietary', 'special-needs', 'gala'],
        comments: [
          {
            id: 'comment-002',
            author: 'Diana Thornfield',
            authorType: 'member',
            content: 'I have celiac disease and need to ensure all dishes are completely gluten-free. I can provide a medical certificate if needed.',
            createdAt: '2024-01-19T14:15:00Z',
            isInternal: false,
          },
          {
            id: 'comment-003',
            author: 'Sarah Martinez',
            authorType: 'admin',
            content: 'I\'ve contacted our chef about gluten-free options. We can definitely accommodate this request.',
            createdAt: '2024-01-20T08:00:00Z',
            isInternal: false,
          },
        ],
      },
      {
        id: 'ticket-003',
        ticketNumber: 'CHIRP-2024-003',
        subject: 'Tennis court lighting malfunction',
        description: 'Court 3 lighting system is flickering and occasionally turns off completely during evening play.',
        category: 'facilities',
        priority: 'high',
        status: 'resolved',
        memberId: 'mb-008',
        memberName: 'Marcus Champion',
        memberTier: 'Platinum',
        assignedTo: 'ca-009',
        assignedToName: 'Helena Blackwood',
        createdAt: '2024-01-18T16:45:00Z',
        updatedAt: '2024-01-19T10:30:00Z',
        resolvedAt: '2024-01-19T10:30:00Z',
        responseTime: 1,
        resolutionTime: 18,
        satisfactionRating: 5,
        tags: ['facilities', 'tennis', 'lighting', 'safety'],
        comments: [
          {
            id: 'comment-004',
            author: 'Marcus Champion',
            authorType: 'member',
            content: 'The lights on court 3 keep flickering. It\'s becoming a safety hazard during evening matches.',
            createdAt: '2024-01-18T16:45:00Z',
            isInternal: false,
          },
          {
            id: 'comment-005',
            author: 'Helena Blackwood',
            authorType: 'admin',
            content: 'Thank you for reporting this. I\'ll have our facilities team inspect the lighting system immediately.',
            createdAt: '2024-01-18T17:30:00Z',
            isInternal: false,
          },
          {
            id: 'comment-006',
            author: 'Helena Blackwood',
            authorType: 'admin',
            content: 'The lighting system has been repaired and tested. Court 3 is now fully operational.',
            createdAt: '2024-01-19T10:30:00Z',
            isInternal: false,
          },
        ],
      },
      {
        id: 'ticket-004',
        ticketNumber: 'CHIRP-2024-004',
        subject: 'Billing inquiry - duplicate charge',
        description: 'Member noticed duplicate charges for January membership fee on their statement.',
        category: 'billing',
        priority: 'medium',
        status: 'pending-member',
        memberId: 'mb-005',
        memberName: 'Sophia Blackwell',
        memberTier: 'Platinum',
        assignedTo: 'ca-004',
        assignedToName: 'Richard Pemberton',
        createdAt: '2024-01-17T11:20:00Z',
        updatedAt: '2024-01-19T15:45:00Z',
        responseTime: 4,
        tags: ['billing', 'duplicate-charge', 'membership'],
        comments: [
          {
            id: 'comment-007',
            author: 'Sophia Blackwell',
            authorType: 'member',
            content: 'I see two identical charges for my January membership fee. Can you please investigate?',
            createdAt: '2024-01-17T11:20:00Z',
            isInternal: false,
          },
          {
            id: 'comment-008',
            author: 'Richard Pemberton',
            authorType: 'admin',
            content: 'I\'ve reviewed your account and confirmed there was a duplicate charge. We\'ll process a refund within 3-5 business days. Could you please confirm your preferred refund method?',
            createdAt: '2024-01-19T15:45:00Z',
            isInternal: false,
          },
        ],
      },
      {
        id: 'ticket-005',
        ticketNumber: 'CHIRP-2024-005',
        subject: 'Special event arrangement request',
        description: 'Member requesting to host a private birthday celebration in the dining room for 25 guests.',
        category: 'events',
        priority: 'low',
        status: 'open',
        memberId: 'mb-009',
        memberName: 'Elizabeth Vanderbilt',
        memberTier: 'Diamond',
        createdAt: '2024-01-20T10:15:00Z',
        updatedAt: '2024-01-20T10:15:00Z',
        tags: ['private-event', 'birthday', 'dining'],
        comments: [
          {
            id: 'comment-009',
            author: 'Elizabeth Vanderbilt',
            authorType: 'member',
            content: 'I would like to arrange a private birthday dinner for my husband on February 15th. We\'ll need seating for 25 guests and would prefer the private dining room.',
            createdAt: '2024-01-20T10:15:00Z',
            isInternal: false,
          },
        ],
      },
    ];

    const mockMetrics: TicketMetrics = {
      totalTickets: 45,
      openTickets: 12,
      averageResponseTime: 2.3,
      averageResolutionTime: 24.5,
      satisfactionScore: 4.6,
      ticketsByCategory: {
        technical: 15,
        'member-service': 12,
        facilities: 8,
        billing: 6,
        events: 4,
        general: 3,
      },
      ticketsByPriority: {
        critical: 2,
        high: 8,
        medium: 22,
        low: 13,
      },
    };

    setTickets(mockTickets);
    setFilteredTickets(mockTickets);
    setMetrics(mockMetrics);
  }, []);

  // Filter tickets based on search and filters
  useEffect(() => {
    let filtered = tickets.filter((ticket) => {
      const matchesSearch = 
        ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.memberName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
      const matchesCategory = categoryFilter === 'all' || ticket.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });

    setFilteredTickets(filtered);
  }, [tickets, searchTerm, statusFilter, priorityFilter, categoryFilter]);

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'in-progress': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'pending-member': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-300';
      case 'closed': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const TicketMetricsCard = (): JSX.Element => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Tickets</p>
              <p className="text-2xl font-bold">{metrics?.totalTickets}</p>
            </div>
            <Ticket className="h-8 w-8 text-blue-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Open Tickets</p>
              <p className="text-2xl font-bold text-orange-600">{metrics?.openTickets}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-orange-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Response</p>
              <p className="text-2xl font-bold">{metrics?.averageResponseTime}h</p>
            </div>
            <Clock className="h-8 w-8 text-green-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Resolution</p>
              <p className="text-2xl font-bold">{metrics?.averageResolutionTime}h</p>
            </div>
            <CheckCircle className="h-8 w-8 text-blue-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Satisfaction</p>
              <p className="text-2xl font-bold">{metrics?.satisfactionScore}/5</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const TicketDetailsDialog = ({ ticket }: { ticket: SupportTicket }): JSX.Element => (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3">
          <span>{ticket.ticketNumber}</span>
          <Badge className={getPriorityColor(ticket.priority)}>
            {ticket.priority.toUpperCase()}
          </Badge>
          <Badge className={getStatusColor(ticket.status)}>
            {ticket.status.replace('-', ' ').toUpperCase()}
          </Badge>
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        {/* Ticket Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Subject</Label>
            <p className="text-lg font-semibold">{ticket.subject}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Member</Label>
            <p className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {ticket.memberName} ({ticket.memberTier})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-sm font-medium">Category</Label>
            <p className="capitalize">{ticket.category.replace('-', ' ')}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Created</Label>
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formatDate(ticket.createdAt)}
            </p>
          </div>
          <div>
            <Label className="text-sm font-medium">Assigned To</Label>
            <p>{ticket.assignedToName || 'Unassigned'}</p>
          </div>
        </div>

        {/* Description */}
        <div>
          <Label className="text-sm font-medium">Description</Label>
          <p className="mt-2 p-4 bg-gray-50 rounded-lg">{ticket.description}</p>
        </div>

        {/* Tags */}
        {ticket.tags.length > 0 && (
          <div>
            <Label className="text-sm font-medium">Tags</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {ticket.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="flex items-center gap-1">
                  <Tag className="h-3 w-3" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Comments */}
        <div>
          <Label className="text-sm font-medium">Comments & Communication</Label>
          <div className="mt-4 space-y-4">
            {ticket.comments.map((comment) => (
              <div
                key={comment.id}
                className={`p-4 rounded-lg ${
                  comment.authorType === 'admin' 
                    ? 'bg-blue-50 border-l-4 border-blue-400' 
                    : 'bg-gray-50 border-l-4 border-gray-400'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="font-medium">{comment.author}</span>
                  <Badge variant="outline" className="text-xs">
                    {comment.authorType}
                  </Badge>
                  <span className="text-sm text-muted-foreground ml-auto">
                    {formatDate(comment.createdAt)}
                  </span>
                </div>
                <p className="text-gray-700">{comment.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Add Comment
          </Button>
          <Button variant="outline">
            <User className="h-4 w-4 mr-2" />
            Assign Ticket
          </Button>
          {ticket.status !== 'resolved' && (
            <Button>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark Resolved
            </Button>
          )}
        </div>
      </div>
    </DialogContent>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Support Tickets</h1>
          <p className="text-muted-foreground">Manage member support requests and inquiries</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Ticket
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Support Ticket</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="member">Member</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mb-001">Alexander Pemberton III</SelectItem>
                    <SelectItem value="mb-002">Charles Windsor</SelectItem>
                    <SelectItem value="mb-003">Diana Thornfield</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="member-service">Member Service</SelectItem>
                    <SelectItem value="facilities">Facilities</SelectItem>
                    <SelectItem value="events">Events</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input placeholder="Brief description of the issue" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea placeholder="Detailed description of the issue" rows={4} />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateDialogOpen(false)}>
                  Create Ticket
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Metrics */}
      {metrics && <TicketMetricsCard />}

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tickets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="pending-member">Pending Member</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="technical">Technical</SelectItem>
                <SelectItem value="billing">Billing</SelectItem>
                <SelectItem value="member-service">Member Service</SelectItem>
                <SelectItem value="facilities">Facilities</SelectItem>
                <SelectItem value="events">Events</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tickets List */}
      <Tabs defaultValue="list" className="w-full">
        <TabsList>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {filteredTickets.map((ticket) => (
            <Card key={ticket.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{ticket.subject}</h3>
                      <Badge className={getPriorityColor(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                      <Badge className={getStatusColor(ticket.status)}>
                        {ticket.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Ticket className="h-4 w-4" />
                        {ticket.ticketNumber}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {ticket.memberName} ({ticket.memberTier})
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(ticket.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-4 w-4" />
                        {ticket.category.replace('-', ' ')}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-3 line-clamp-2">{ticket.description}</p>

                    {ticket.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {ticket.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {ticket.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{ticket.tags.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    {ticket.assignedToName && (
                      <div className="text-sm text-muted-foreground">
                        <Users className="h-4 w-4 inline mr-1" />
                        {ticket.assignedToName}
                      </div>
                    )}
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedTicket(ticket)}
                        >
                          View Details
                        </Button>
                      </DialogTrigger>
                      {selectedTicket && <TicketDetailsDialog ticket={selectedTicket} />}
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredTickets.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No tickets found</h3>
                <p className="text-muted-foreground">
                  No support tickets match your current filters.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="kanban">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {['open', 'in-progress', 'pending-member', 'resolved', 'closed'].map((status) => (
              <Card key={status}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(status).split(' ')[0]}`} />
                    {status.replace('-', ' ').toUpperCase()}
                    <Badge variant="secondary" className="ml-auto">
                      {filteredTickets.filter(t => t.status === status).length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {filteredTickets
                    .filter(ticket => ticket.status === status)
                    .map((ticket) => (
                      <Card key={ticket.id} className="p-3 cursor-pointer hover:shadow-md transition-shadow">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge className={getPriorityColor(ticket.priority)} size="sm">
                              {ticket.priority.charAt(0).toUpperCase()}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {ticket.ticketNumber}
                            </span>
                          </div>
                          <h4 className="font-medium text-sm line-clamp-2">{ticket.subject}</h4>
                          <div className="text-xs text-muted-foreground">
                            {ticket.memberName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatDate(ticket.createdAt)}
                          </div>
                        </div>
                      </Card>
                    ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
