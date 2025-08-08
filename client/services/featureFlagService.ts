/**
 * Feature Flag Service
 * Manages feature flags for different user roles and scopes
 * Supports runtime flag evaluation and A/B testing
 */

export type UserRole = 'platform-admin' | 'club-admin' | 'club-member';
export type FeatureScope = 'platform' | 'club' | 'member' | 'experimental' | 'integration' | 'security';

export interface FeatureFlag {
  key: string;
  scope: FeatureScope;
  role: UserRole | 'all';
  enabled: boolean;
  description: string;
  rolloutPercentage?: number;
  conditions?: Record<string, any>;
  expirationDate?: Date;
}

export interface FeatureFlagContext {
  userId: string;
  userRole: UserRole;
  clubId?: string;
  memberTier?: string;
  experimentGroup?: string;
}

class FeatureFlagService {
  private flags: Map<string, FeatureFlag> = new Map();
  private context: FeatureFlagContext | null = null;

  constructor() {
    this.initializeFlags();
  }

  /**
   * Initialize feature flags from configuration
   */
  private initializeFlags(): void {
    // Platform Admin Features
    this.registerFlag({
      key: 'platform.admin.multiClubManagement',
      scope: 'platform',
      role: 'platform-admin',
      enabled: true,
      description: 'Manage multiple clubs from single dashboard'
    });

    this.registerFlag({
      key: 'platform.admin.globalAnalytics',
      scope: 'platform',
      role: 'platform-admin',
      enabled: true,
      description: 'Access global analytics across all clubs'
    });

    this.registerFlag({
      key: 'platform.admin.aiInsights',
      scope: 'platform',
      role: 'platform-admin',
      enabled: true,
      description: 'AI-powered insights and recommendations'
    });

    // Club Admin Features
    this.registerFlag({
      key: 'club.admin.memberManagement',
      scope: 'club',
      role: 'club-admin',
      enabled: true,
      description: 'Comprehensive member management tools'
    });

    this.registerFlag({
      key: 'club.admin.eventManagement',
      scope: 'club',
      role: 'club-admin',
      enabled: true,
      description: 'Create and manage club events'
    });

    this.registerFlag({
      key: 'club.admin.supportTickets',
      scope: 'club',
      role: 'club-admin',
      enabled: true,
      description: 'Support ticket management system'
    });

    this.registerFlag({
      key: 'club.admin.aiRecommendations',
      scope: 'club',
      role: 'club-admin',
      enabled: true,
      description: 'AI-powered member recommendations'
    });

    // Member Features
    this.registerFlag({
      key: 'member.events.registration',
      scope: 'member',
      role: 'club-member',
      enabled: true,
      description: 'Register for club events'
    });

    this.registerFlag({
      key: 'member.feedback.eventRatings',
      scope: 'member',
      role: 'club-member',
      enabled: true,
      description: 'Rate and review events'
    });

    this.registerFlag({
      key: 'member.personalization.recommendations',
      scope: 'member',
      role: 'club-member',
      enabled: true,
      description: 'Personalized event recommendations'
    });

    this.registerFlag({
      key: 'member.social.networking',
      scope: 'member',
      role: 'club-member',
      enabled: true,
      description: 'Social networking features'
    });

    // Experimental Features
    this.registerFlag({
      key: 'experimental.ai.chatbot',
      scope: 'experimental',
      role: 'all',
      enabled: true,
      description: 'AI-powered chatbot assistance',
      rolloutPercentage: 50
    });

    this.registerFlag({
      key: 'experimental.analytics.realTimeInsights',
      scope: 'experimental',
      role: 'club-admin',
      enabled: true,
      description: 'Real-time analytics dashboard',
      rolloutPercentage: 25
    });

    // Integration Features
    this.registerFlag({
      key: 'integration.stripe.payments',
      scope: 'integration',
      role: 'all',
      enabled: true,
      description: 'Stripe payment processing'
    });

    this.registerFlag({
      key: 'integration.twilio.sms',
      scope: 'integration',
      role: 'club-admin',
      enabled: true,
      description: 'SMS notifications via Twilio'
    });

    // Security Features
    this.registerFlag({
      key: 'security.mfa.required',
      scope: 'security',
      role: 'all',
      enabled: true,
      description: 'Multi-factor authentication requirement'
    });
  }

  /**
   * Set the current user context for flag evaluation
   */
  setContext(context: FeatureFlagContext): void {
    this.context = context;
  }

  /**
   * Register a new feature flag
   */
  registerFlag(flag: FeatureFlag): void {
    this.flags.set(flag.key, flag);
  }

  /**
   * Check if a feature is enabled for the current context
   */
  isEnabled(flagKey: string): boolean {
    const flag = this.flags.get(flagKey);
    if (!flag) {
      console.warn(`Feature flag '${flagKey}' not found`);
      return false;
    }

    // Check if flag is expired
    if (flag.expirationDate && flag.expirationDate < new Date()) {
      return false;
    }

    // Check base enabled status
    if (!flag.enabled) {
      return false;
    }

    // Check role permissions
    if (flag.role !== 'all' && this.context?.userRole !== flag.role) {
      return false;
    }

    // Check rollout percentage
    if (flag.rolloutPercentage !== undefined) {
      const userId = this.context?.userId || '';
      const hash = this.hashString(userId + flagKey);
      const percentage = hash % 100;
      if (percentage >= flag.rolloutPercentage) {
        return false;
      }
    }

    // Check custom conditions
    if (flag.conditions && this.context) {
      return this.evaluateConditions(flag.conditions, this.context);
    }

    return true;
  }

  /**
   * Get all enabled features for the current context
   */
  getEnabledFeatures(): string[] {
    return Array.from(this.flags.keys()).filter(key => this.isEnabled(key));
  }

  /**
   * Get feature flag details
   */
  getFlag(flagKey: string): FeatureFlag | undefined {
    return this.flags.get(flagKey);
  }

  /**
   * Get all flags for a specific scope
   */
  getFlagsByScope(scope: FeatureScope): FeatureFlag[] {
    return Array.from(this.flags.values()).filter(flag => flag.scope === scope);
  }

  /**
   * Get all flags for a specific role
   */
  getFlagsByRole(role: UserRole): FeatureFlag[] {
    return Array.from(this.flags.values()).filter(
      flag => flag.role === role || flag.role === 'all'
    );
  }

  /**
   * Evaluate custom conditions
   */
  private evaluateConditions(
    conditions: Record<string, any>,
    context: FeatureFlagContext
  ): boolean {
    for (const [key, expectedValue] of Object.entries(conditions)) {
      const contextValue = (context as any)[key];
      
      if (Array.isArray(expectedValue)) {
        if (!expectedValue.includes(contextValue)) {
          return false;
        }
      } else if (contextValue !== expectedValue) {
        return false;
      }
    }
    return true;
  }

  /**
   * Simple hash function for rollout percentage calculation
   */
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }

  /**
   * Dynamic flag update (for admin interface)
   */
  updateFlag(flagKey: string, updates: Partial<FeatureFlag>): boolean {
    const existingFlag = this.flags.get(flagKey);
    if (!existingFlag) {
      return false;
    }

    const updatedFlag = { ...existingFlag, ...updates };
    this.flags.set(flagKey, updatedFlag);
    return true;
  }

  /**
   * A/B testing support
   */
  getExperimentVariant(experimentKey: string, variants: string[]): string {
    if (!this.context?.userId) {
      return variants[0]; // Default variant
    }

    const hash = this.hashString(this.context.userId + experimentKey);
    const variantIndex = hash % variants.length;
    return variants[variantIndex];
  }

  /**
   * Feature flag analytics
   */
  trackFeatureUsage(flagKey: string, action: string = 'used'): void {
    if (!this.isEnabled(flagKey)) {
      return;
    }

    // Track feature usage for analytics
    const event = {
      type: 'feature_flag_usage',
      flagKey,
      action,
      userId: this.context?.userId,
      userRole: this.context?.userRole,
      timestamp: new Date().toISOString()
    };

    // Send to analytics service
    this.sendAnalyticsEvent(event);
  }

  /**
   * Send analytics event
   */
  private sendAnalyticsEvent(event: any): void {
    // Implementation would send to analytics service
    console.log('Feature flag analytics:', event);
  }

  /**
   * Load flags from remote configuration
   */
  async loadRemoteFlags(): Promise<void> {
    try {
      const response = await fetch('/api/feature-flags');
      const remoteFlags = await response.json();
      
      remoteFlags.forEach((flag: FeatureFlag) => {
        this.registerFlag(flag);
      });
    } catch (error) {
      console.error('Failed to load remote feature flags:', error);
    }
  }

  /**
   * Export current flag configuration
   */
  exportConfiguration(): Record<string, any> {
    const config: Record<string, any> = {};
    
    this.flags.forEach((flag, key) => {
      config[key] = {
        enabled: flag.enabled,
        scope: flag.scope,
        role: flag.role,
        description: flag.description,
        rolloutPercentage: flag.rolloutPercentage
      };
    });

    return config;
  }
}

// Singleton instance
export const featureFlagService = new FeatureFlagService();

// React hook for feature flags
export function useFeatureFlag(flagKey: string): boolean {
  return featureFlagService.isEnabled(flagKey);
}

// React hook for multiple feature flags
export function useFeatureFlags(flagKeys: string[]): Record<string, boolean> {
  const flags: Record<string, boolean> = {};
  flagKeys.forEach(key => {
    flags[key] = featureFlagService.isEnabled(key);
  });
  return flags;
}

// Role-based feature access
export const FeatureAccess = {
  PlatformAdmin: {
    canAccessMultiClubManagement: () => featureFlagService.isEnabled('platform.admin.multiClubManagement'),
    canAccessGlobalAnalytics: () => featureFlagService.isEnabled('platform.admin.globalAnalytics'),
    canAccessAIInsights: () => featureFlagService.isEnabled('platform.admin.aiInsights'),
    canAccessSystemConfiguration: () => featureFlagService.isEnabled('platform.admin.systemConfiguration'),
  },
  
  ClubAdmin: {
    canManageMembers: () => featureFlagService.isEnabled('club.admin.memberManagement'),
    canManageEvents: () => featureFlagService.isEnabled('club.admin.eventManagement'),
    canAccessSupportTickets: () => featureFlagService.isEnabled('club.admin.supportTickets'),
    canAccessAIRecommendations: () => featureFlagService.isEnabled('club.admin.aiRecommendations'),
    canAccessRealTimeAnalytics: () => featureFlagService.isEnabled('experimental.analytics.realTimeInsights'),
  },
  
  Member: {
    canRegisterForEvents: () => featureFlagService.isEnabled('member.events.registration'),
    canRateEvents: () => featureFlagService.isEnabled('member.feedback.eventRatings'),
    canAccessRecommendations: () => featureFlagService.isEnabled('member.personalization.recommendations'),
    canAccessSocialFeatures: () => featureFlagService.isEnabled('member.social.networking'),
    canUseChatbot: () => featureFlagService.isEnabled('experimental.ai.chatbot'),
  }
};

export default featureFlagService;
