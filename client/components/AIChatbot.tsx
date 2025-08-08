import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  MessageCircle,
  Send,
  X,
  Bot,
  User,
  ThumbsUp,
  ThumbsDown,
  Minimize2,
  Maximize2,
  Star,
  Search,
  Clock,
  ArrowUp,
  Lightbulb,
  HelpCircle,
  Phone,
  Mail,
  BookOpen,
  Calendar,
  Building,
  CreditCard,
  Settings,
  Utensils,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick-action' | 'suggestion';
  actions?: QuickAction[];
  rating?: number;
}

interface QuickAction {
  id: string;
  label: string;
  action: string;
  icon?: any;
}

interface KnowledgeBaseItem {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  popularity: number;
}

const faqCategories = [
  { id: 'events', name: 'Events & Reservations', icon: Calendar },
  { id: 'membership', name: 'Membership', icon: User },
  { id: 'facilities', name: 'Facilities', icon: Building },
  { id: 'billing', name: 'Billing & Payments', icon: CreditCard },
  { id: 'technical', name: 'Technical Support', icon: Settings },
  { id: 'dining', name: 'Dining & Services', icon: Utensils },
];

const quickActions: QuickAction[] = [
  { id: 'events', label: 'Browse Events', action: 'show_events', icon: Calendar },
  { id: 'book', label: 'Make Reservation', action: 'make_reservation', icon: BookOpen },
  { id: 'hours', label: 'Operating Hours', action: 'show_hours', icon: Clock },
  { id: 'contact', label: 'Contact Staff', action: 'contact_staff', icon: Phone },
  { id: 'billing', label: 'Billing Help', action: 'billing_help', icon: CreditCard },
  { id: 'facilities', label: 'Facilities Info', action: 'facilities_info', icon: Building },
];

const knowledgeBase: KnowledgeBaseItem[] = [
  {
    id: 'kb-001',
    title: 'How to register for events',
    category: 'events',
    content: 'To register for events, navigate to the Events page, select your desired event, and click "Register". You can pay online or have charges added to your member account.',
    tags: ['events', 'registration', 'payment'],
    popularity: 95,
  },
  {
    id: 'kb-002',
    title: 'Club operating hours',
    category: 'facilities',
    content: 'The club is open Monday-Thursday 6:00 AM - 10:00 PM, Friday-Saturday 6:00 AM - 11:00 PM, and Sunday 7:00 AM - 9:00 PM. Dining hours may vary.',
    tags: ['hours', 'schedule', 'facilities'],
    popularity: 87,
  },
  {
    id: 'kb-003',
    title: 'Dress code policy',
    category: 'facilities',
    content: 'Business casual is required in main dining areas. Athletic wear is permitted in fitness facilities and pool areas. Formal attire is required for special events.',
    tags: ['dress-code', 'policy', 'dining'],
    popularity: 76,
  },
  {
    id: 'kb-004',
    title: 'Guest policy and fees',
    category: 'membership',
    content: 'Members may bring guests to most areas of the club. Guest fees apply for dining and activities. Advanced registration is required for events.',
    tags: ['guests', 'fees', 'policy'],
    popularity: 82,
  },
  {
    id: 'kb-005',
    title: 'How to update payment information',
    category: 'billing',
    content: 'Update your payment information in the Preferences section under Billing Information, or contact our membership office at (555) 123-4567.',
    tags: ['billing', 'payment', 'update'],
    popularity: 69,
  },
];

export default function AIChatbot(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        content: "👋 Hello! I'm your AI assistant. I'm here to help you with any questions about our club, events, facilities, or services. How can I assist you today?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick-action',
        actions: quickActions.slice(0, 4),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = (): void => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addMessage = (content: string, sender: 'user' | 'bot', type: 'text' | 'quick-action' | 'suggestion' = 'text', actions?: QuickAction[]): void => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      content,
      sender,
      timestamp: new Date(),
      type,
      actions,
    };
    setMessages(prev => [...prev, message]);
  };

  const simulateTyping = (): Promise<void> => {
    setIsTyping(true);
    return new Promise(resolve => {
      setTimeout(() => {
        setIsTyping(false);
        resolve();
      }, 1000 + Math.random() * 2000);
    });
  };

  const generateBotResponse = async (userInput: string): Promise<void> => {
    await simulateTyping();

    const input = userInput.toLowerCase();
    let response = '';
    let actions: QuickAction[] = [];

    // Knowledge base search
    const relevantKB = knowledgeBase.filter(item => 
      item.tags.some(tag => input.includes(tag)) ||
      item.title.toLowerCase().includes(input) ||
      item.content.toLowerCase().includes(input)
    );

    if (input.includes('event') || input.includes('register') || input.includes('reservation')) {
      response = "I can help you with events and reservations! Here are some quick actions:";
      actions = [
        { id: 'browse-events', label: 'Browse Events', action: 'show_events' },
        { id: 'register-event', label: 'Event Registration Help', action: 'event_help' },
        { id: 'cancel-registration', label: 'Cancel Registration', action: 'cancel_help' },
      ];
    } else if (input.includes('hour') || input.includes('open') || input.includes('close')) {
      response = "Our club hours are:\n\n🕕 Monday-Thursday: 6:00 AM - 10:00 PM\n🕕 Friday-Saturday: 6:00 AM - 11:00 PM\n🕕 Sunday: 7:00 AM - 9:00 PM\n\nDining hours may vary. Would you like specific facility hours?";
      actions = [
        { id: 'dining-hours', label: 'Dining Hours', action: 'dining_hours' },
        { id: 'fitness-hours', label: 'Fitness Center', action: 'fitness_hours' },
        { id: 'pool-hours', label: 'Pool Hours', action: 'pool_hours' },
      ];
    } else if (input.includes('billing') || input.includes('payment') || input.includes('fee')) {
      response = "I can help with billing and payment questions. Here are common billing topics:";
      actions = [
        { id: 'update-payment', label: 'Update Payment Info', action: 'update_payment' },
        { id: 'view-statement', label: 'View Statement', action: 'view_statement' },
        { id: 'billing-contact', label: 'Contact Billing', action: 'billing_contact' },
      ];
    } else if (input.includes('dress') || input.includes('attire') || input.includes('clothing')) {
      response = "Here's our dress code policy:\n\n👔 **Main Dining Areas**: Business casual required\n🏃 **Fitness & Pool**: Athletic wear permitted\n🎭 **Special Events**: Formal attire required\n\nWould you like more specific guidelines?";
      actions = [
        { id: 'formal-events', label: 'Formal Event Attire', action: 'formal_attire' },
        { id: 'casual-dining', label: 'Casual Dining Areas', action: 'casual_attire' },
      ];
    } else if (input.includes('guest') || input.includes('visitor') || input.includes('bring')) {
      response = "Members may bring guests to most club areas. Guest fees apply for dining and activities. Would you like details about:";
      actions = [
        { id: 'guest-fees', label: 'Guest Fees', action: 'guest_fees' },
        { id: 'guest-registration', label: 'Guest Registration', action: 'guest_registration' },
        { id: 'guest-policy', label: 'Full Guest Policy', action: 'guest_policy' },
      ];
    } else if (input.includes('contact') || input.includes('phone') || input.includes('email')) {
      response = "Here are the best ways to contact us:\n\n📞 **Main Line**: (555) 123-4567\n📧 **Email**: info@chirp.com\n💬 **Live Chat**: Available 24/7 (right here!)\n🏃 **In Person**: Front desk during operating hours\n\nWhat type of assistance do you need?";
      actions = [
        { id: 'emergency', label: 'Emergency Contact', action: 'emergency_contact' },
        { id: 'concierge', label: 'Concierge Services', action: 'concierge_contact' },
        { id: 'membership', label: 'Membership Office', action: 'membership_contact' },
      ];
    } else if (relevantKB.length > 0) {
      const bestMatch = relevantKB[0];
      response = `I found this information that might help:\n\n**${bestMatch.title}**\n\n${bestMatch.content}\n\nWas this helpful? I can provide more specific information if needed.`;
    } else {
      response = "I'd be happy to help! Here are some things I can assist you with:";
      actions = quickActions.slice(0, 6);
    }

    addMessage(response, 'bot', actions.length > 0 ? 'quick-action' : 'text', actions);
  };

  const handleSendMessage = async (): Promise<void> => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, 'user');
    const userMessage = inputValue;
    setInputValue('');

    await generateBotResponse(userMessage);
  };

  const handleQuickAction = async (action: string): Promise<void> => {
    await simulateTyping();

    switch (action) {
      case 'show_events':
        addMessage("Here are our upcoming events. You can view the full calendar and register through the Events page.", 'bot');
        break;
      case 'make_reservation':
        addMessage("To make a reservation, you can:\n\n1. Use our online booking system\n2. Call us at (555) 123-4567\n3. Visit the front desk\n\nWhat would you like to reserve?", 'bot');
        break;
      case 'show_hours':
        addMessage("Our operating hours:\n\n🕕 Mon-Thu: 6:00 AM - 10:00 PM\n🕕 Fri-Sat: 6:00 AM - 11:00 PM\n🕕 Sunday: 7:00 AM - 9:00 PM", 'bot');
        break;
      case 'contact_staff':
        addMessage("You can reach our staff:\n\n📞 Front Desk: (555) 123-4567\n📧 Email: info@chirp.com\n💼 Concierge: Available during business hours", 'bot');
        break;
      default:
        addMessage("I can help you with that! Could you provide more details about what you need assistance with?", 'bot');
    }
  };

  const handleRating = (messageId: string, rating: number): void => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, rating } : msg
    ));
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 z-50"
        title="Open AI Assistant"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    );
  }

  return (
    <Card 
      className={cn(
        "fixed bottom-6 right-6 z-50 shadow-2xl border-0 bg-white/95 backdrop-blur-md transition-all duration-300",
        isMinimized ? "w-80 h-16" : "w-96 h-[600px]"
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
            <p className="text-sm text-blue-100">Here to help 24/7</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white hover:bg-white/20 h-8 w-8 p-0"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          <CardContent className="flex-1 p-0 flex flex-col h-[500px]">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50 to-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.sender === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {message.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  
                  <div
                    className={cn(
                      "max-w-[280px] p-3 rounded-2xl",
                      message.sender === 'user'
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "bg-white border border-slate-200 text-slate-900"
                    )}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line">
                      {message.content}
                    </p>
                    
                    {message.actions && message.actions.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {message.actions.map((action) => (
                          <Button
                            key={action.id}
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuickAction(action.action)}
                            className="w-full justify-start text-xs hover:bg-blue-50"
                          >
                            {action.icon && <action.icon className="h-3 w-3 mr-2" />}
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    )}
                    
                    {message.sender === 'bot' && message.id !== 'welcome' && (
                      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100">
                        <span className="text-xs text-slate-500">Helpful?</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRating(message.id, 1)}
                          className={cn(
                            "h-6 w-6 p-0",
                            message.rating === 1 ? "text-green-600" : "text-slate-400"
                          )}
                        >
                          <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRating(message.id, -1)}
                          className={cn(
                            "h-6 w-6 p-0",
                            message.rating === -1 ? "text-red-600" : "text-slate-400"
                          )}
                        >
                          <ThumbsDown className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-slate-400 to-slate-500 flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animation-delay-200"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animation-delay-400"></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            {messages.length <= 1 && (
              <div className="p-4 border-t border-slate-200 bg-slate-50">
                <p className="text-xs text-slate-600 mb-3">Popular topics:</p>
                <div className="flex flex-wrap gap-2">
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-blue-50 text-xs"
                    onClick={() => handleQuickAction('show_events')}
                  >
                    <Calendar className="h-3 w-3 mr-1" />
                    Events
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-blue-50 text-xs"
                    onClick={() => handleQuickAction('show_hours')}
                  >
                    <Clock className="h-3 w-3 mr-1" />
                    Hours
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-blue-50 text-xs"
                    onClick={() => handleQuickAction('contact_staff')}
                  >
                    <Phone className="h-3 w-3 mr-1" />
                    Contact
                  </Badge>
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-slate-200 bg-white">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-xl border-slate-300 focus:border-blue-500"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl px-4"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-slate-500">
                  Powered by AI • Available 24/7
                </p>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600">Online</span>
                </div>
              </div>
            </div>
          </CardContent>
        </>
      )}
    </Card>
  );
}
