export interface UserPersona {
  id: string;
  name: string;
  email: string;
  role: 'platform-admin' | 'club-admin' | 'club-member';
  avatar: string;
  title: string;
  club?: string;
  tier?: string;
  preferences?: {
    theme: string;
    notifications: boolean;
    language: string;
  };
  profile?: {
    phone: string;
    address: string;
    interests: string[];
  };
}

export const demoUsers: UserPersona[] = [
  {
    id: 'demo-platform-admin',
    name: 'Alexander Sterling',
    email: 'admin@chirp.com',
    role: 'platform-admin',
    avatar: 'AS',
    title: 'Platform Administrator',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0001',
      address: '1 Chirp Plaza, San Francisco, CA',
      interests: ['Technology', 'Platform Management', 'Analytics'],
    },
  },
  {
    id: 'demo-club-admin',
    name: 'Sarah Martinez',
    email: 'manager@riverside.club',
    role: 'club-admin',
    avatar: 'SM',
    title: 'General Manager',
    club: 'Riverside Country Club',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0002',
      address: '1000 Riverside Drive, Beverly Hills, CA',
      interests: ['Event Management', 'Member Relations', 'Hospitality'],
    },
  },
  {
    id: 'demo-club-member',
    name: 'Alexander Pemberton III',
    email: 'member@riverside.club',
    role: 'club-member',
    avatar: 'AP',
    title: 'Platinum Elite Member',
    club: 'Riverside Country Club',
    tier: 'Platinum Elite',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0003',
      address: '123 Elite Avenue, Beverly Hills, CA',
      interests: ['Golf', 'Wine Collection', 'Art', 'Tennis'],
    },
  },
];

/**
 * Get current user based on email and password for demo purposes
 */
export const getCurrentUser = (email: string, password: string): UserPersona | null => {
  // Demo credentials mapping
  const credentialsMap: Record<string, UserPersona> = {
    'admin': demoUsers[0], // Platform Admin
    'manager': demoUsers[1], // Club Admin
    'member': demoUsers[2], // Club Member
    'clubadmin': demoUsers[1], // Alternative Club Admin
    'admin@chirp.com': demoUsers[0],
    'manager@riverside.club': demoUsers[1],
    'member@riverside.club': demoUsers[2],
  };

  // Check if credentials match
  const user = credentialsMap[email];
  if (user && (password === email || password === user.role.split('-')[0])) {
    return user;
  }

  return null;
};
