-- ============================================================================
-- Club & Hospitality Intelligence Platform - Database Schema
-- PostgreSQL 15+ Compatible
-- Production-ready with security, indexes, and constraints
-- ============================================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- ============================================================================
-- ENUMS & CUSTOM TYPES
-- ============================================================================

CREATE TYPE user_role AS ENUM ('platform_admin', 'club_admin', 'club_staff', 'club_member');
CREATE TYPE membership_status AS ENUM ('active', 'inactive', 'suspended', 'pending', 'expired');
CREATE TYPE membership_tier AS ENUM ('standard', 'premium', 'executive', 'platinum', 'lifetime');
CREATE TYPE club_status AS ENUM ('active', 'inactive', 'suspended', 'pending');
CREATE TYPE event_status AS ENUM ('draft', 'published', 'cancelled', 'completed');
CREATE TYPE feedback_type AS ENUM ('compliment', 'complaint', 'suggestion', 'review');
CREATE TYPE feedback_category AS ENUM ('dining', 'golf', 'spa', 'tennis', 'facilities', 'staff', 'events', 'general');
CREATE TYPE feedback_status AS ENUM ('new', 'acknowledged', 'in_progress', 'resolved', 'closed');
CREATE TYPE notification_type AS ENUM ('email', 'sms', 'push', 'in_app');
CREATE TYPE notification_status AS ENUM ('pending', 'sent', 'delivered', 'failed', 'read');
CREATE TYPE subscription_plan AS ENUM ('basic', 'standard', 'premium', 'enterprise');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- Organizations/Clubs table
CREATE TABLE clubs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    address JSONB NOT NULL,
    coordinates POINT,
    phone VARCHAR(20),
    email CITEXT,
    website VARCHAR(255),
    established_year INTEGER,
    club_type VARCHAR(50),
    status club_status DEFAULT 'pending',
    subscription_plan subscription_plan DEFAULT 'basic',
    subscription_expires_at TIMESTAMP WITH TIME ZONE,
    settings JSONB DEFAULT '{}',
    integrations JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT clubs_name_check CHECK (LENGTH(name) >= 2),
    CONSTRAINT clubs_slug_check CHECK (slug ~ '^[a-z0-9-]+$'),
    CONSTRAINT clubs_email_check CHECK (email IS NULL OR email ~ '^[^@]+@[^@]+\.[^@]+$')
);

-- Users table with enhanced security
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email CITEXT UNIQUE NOT NULL,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    password_hash VARCHAR(255),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    phone_verified_at TIMESTAMP WITH TIME ZONE,
    avatar_url VARCHAR(500),
    date_of_birth DATE,
    gender VARCHAR(20),
    role user_role DEFAULT 'club_member',
    is_active BOOLEAN DEFAULT true,
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_login_ip INET,
    failed_login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE,
    mfa_enabled BOOLEAN DEFAULT false,
    mfa_secret VARCHAR(32),
    email_notifications BOOLEAN DEFAULT true,
    sms_notifications BOOLEAN DEFAULT false,
    push_notifications BOOLEAN DEFAULT true,
    preferences JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT users_email_check CHECK (email ~ '^[^@]+@[^@]+\.[^@]+$'),
    CONSTRAINT users_name_check CHECK (LENGTH(first_name) >= 1 AND LENGTH(last_name) >= 1),
    CONSTRAINT users_phone_check CHECK (phone IS NULL OR phone ~ '^\+?[1-9]\d{1,14}$')
);

-- Club memberships (many-to-many relationship between users and clubs)
CREATE TABLE club_memberships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    membership_number VARCHAR(50) UNIQUE NOT NULL,
    membership_tier membership_tier DEFAULT 'standard',
    status membership_status DEFAULT 'pending',
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    auto_renew BOOLEAN DEFAULT true,
    billing_address JSONB,
    emergency_contact JSONB,
    family_members JSONB DEFAULT '[]',
    interests TEXT[],
    dietary_restrictions TEXT[],
    special_requirements TEXT,
    referral_code VARCHAR(20),
    referred_by_user_id UUID REFERENCES users(id),
    membership_fees JSONB DEFAULT '{}',
    benefits JSONB DEFAULT '{}',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(club_id, user_id),
    CONSTRAINT membership_dates_check CHECK (expires_at IS NULL OR expires_at > joined_at)
);

-- Events table
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    created_by_user_id UUID NOT NULL REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(150) NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    category VARCHAR(50),
    tags TEXT[],
    status event_status DEFAULT 'draft',
    starts_at TIMESTAMP WITH TIME ZONE NOT NULL,
    ends_at TIMESTAMP WITH TIME ZONE NOT NULL,
    timezone VARCHAR(50) DEFAULT 'UTC',
    location JSONB,
    is_virtual BOOLEAN DEFAULT false,
    virtual_meeting_url VARCHAR(500),
    capacity INTEGER,
    min_attendees INTEGER DEFAULT 1,
    registration_opens_at TIMESTAMP WITH TIME ZONE,
    registration_closes_at TIMESTAMP WITH TIME ZONE,
    price_cents INTEGER DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'USD',
    is_members_only BOOLEAN DEFAULT true,
    target_audience TEXT[],
    dress_code VARCHAR(100),
    requirements TEXT[],
    includes TEXT[],
    cancellation_policy TEXT,
    images JSONB DEFAULT '[]',
    agenda JSONB DEFAULT '[]',
    organizer_info JSONB,
    external_links JSONB DEFAULT '{}',
    seo_metadata JSONB DEFAULT '{}',
    analytics_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    UNIQUE(club_id, slug),
    CONSTRAINT events_dates_check CHECK (ends_at > starts_at),
    CONSTRAINT events_capacity_check CHECK (capacity IS NULL OR capacity > 0),
    CONSTRAINT events_price_check CHECK (price_cents >= 0)
);

-- Event registrations
CREATE TABLE event_registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    club_membership_id UUID NOT NULL REFERENCES club_memberships(id) ON DELETE CASCADE,
    registration_status VARCHAR(20) DEFAULT 'confirmed',
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    confirmed_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    attended BOOLEAN,
    checked_in_at TIMESTAMP WITH TIME ZONE,
    guest_count INTEGER DEFAULT 0,
    guest_details JSONB DEFAULT '[]',
    special_requests TEXT,
    dietary_restrictions TEXT,
    payment_status payment_status DEFAULT 'pending',
    payment_amount_cents INTEGER DEFAULT 0,
    payment_reference VARCHAR(100),
    refund_amount_cents INTEGER DEFAULT 0,
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(event_id, user_id),
    CONSTRAINT registration_guest_count_check CHECK (guest_count >= 0),
    CONSTRAINT registration_payment_check CHECK (payment_amount_cents >= 0)
);

-- Feedback and reviews
CREATE TABLE feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    club_membership_id UUID NOT NULL REFERENCES club_memberships(id) ON DELETE CASCADE,
    event_id UUID REFERENCES events(id) ON DELETE SET NULL,
    type feedback_type NOT NULL,
    category feedback_category NOT NULL,
    subject VARCHAR(255),
    content TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    status feedback_status DEFAULT 'new',
    is_anonymous BOOLEAN DEFAULT false,
    is_public BOOLEAN DEFAULT false,
    sentiment_score DECIMAL(3,2),
    sentiment_confidence DECIMAL(3,2),
    sentiment_keywords TEXT[],
    priority_score INTEGER DEFAULT 0,
    response_required BOOLEAN DEFAULT false,
    response_deadline TIMESTAMP WITH TIME ZONE,
    tags TEXT[],
    attachments JSONB DEFAULT '[]',
    location VARCHAR(100),
    occurred_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT feedback_content_check CHECK (LENGTH(content) >= 10),
    CONSTRAINT feedback_sentiment_score_check CHECK (sentiment_score IS NULL OR (sentiment_score >= -1 AND sentiment_score <= 1))
);

-- Feedback responses
CREATE TABLE feedback_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    feedback_id UUID NOT NULL REFERENCES feedback(id) ON DELETE CASCADE,
    responder_user_id UUID NOT NULL REFERENCES users(id),
    response_text TEXT NOT NULL,
    is_public BOOLEAN DEFAULT false,
    action_taken TEXT,
    follow_up_required BOOLEAN DEFAULT false,
    follow_up_date TIMESTAMP WITH TIME ZONE,
    satisfaction_rating INTEGER CHECK (satisfaction_rating >= 1 AND satisfaction_rating <= 5),
    attachments JSONB DEFAULT '[]',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT response_text_check CHECK (LENGTH(response_text) >= 10)
);

-- ============================================================================
-- ANALYTICS & REPORTING TABLES
-- ============================================================================

-- Member activity tracking
CREATE TABLE member_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    club_membership_id UUID NOT NULL REFERENCES club_memberships(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL,
    activity_category VARCHAR(50),
    description TEXT,
    location VARCHAR(100),
    duration_minutes INTEGER,
    amount_spent_cents INTEGER DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    occurred_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT activity_duration_check CHECK (duration_minutes IS NULL OR duration_minutes > 0),
    CONSTRAINT activity_amount_check CHECK (amount_spent_cents >= 0)
);

-- Engagement metrics
CREATE TABLE member_engagement_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    club_membership_id UUID NOT NULL REFERENCES club_memberships(id) ON DELETE CASCADE,
    metric_date DATE NOT NULL,
    visit_count INTEGER DEFAULT 0,
    total_duration_minutes INTEGER DEFAULT 0,
    total_spent_cents INTEGER DEFAULT 0,
    events_attended INTEGER DEFAULT 0,
    feedback_submitted INTEGER DEFAULT 0,
    engagement_score DECIMAL(5,2) DEFAULT 0,
    satisfaction_score DECIMAL(3,2),
    activity_categories TEXT[],
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(club_id, user_id, metric_date),
    CONSTRAINT engagement_score_check CHECK (engagement_score >= 0 AND engagement_score <= 100)
);

-- Club analytics
CREATE TABLE club_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    metric_date DATE NOT NULL,
    total_members INTEGER DEFAULT 0,
    active_members INTEGER DEFAULT 0,
    new_members INTEGER DEFAULT 0,
    churned_members INTEGER DEFAULT 0,
    total_events INTEGER DEFAULT 0,
    total_registrations INTEGER DEFAULT 0,
    total_revenue_cents INTEGER DEFAULT 0,
    total_feedback INTEGER DEFAULT 0,
    avg_satisfaction_score DECIMAL(3,2),
    avg_engagement_score DECIMAL(5,2),
    facility_utilization JSONB DEFAULT '{}',
    popular_activities TEXT[],
    peak_hours JSONB DEFAULT '{}',
    demographics JSONB DEFAULT '{}',
    retention_metrics JSONB DEFAULT '{}',
    financial_metrics JSONB DEFAULT '{}',
    operational_metrics JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(club_id, metric_date)
);

-- ============================================================================
-- SYSTEM TABLES
-- ============================================================================

-- API keys and tokens
CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    key_hash VARCHAR(255) UNIQUE NOT NULL,
    club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    permissions TEXT[] DEFAULT '{}',
    rate_limit INTEGER DEFAULT 1000,
    is_active BOOLEAN DEFAULT true,
    last_used_at TIMESTAMP WITH TIME ZONE,
    last_used_ip INET,
    expires_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit log
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    table_name VARCHAR(100) NOT NULL,
    record_id UUID NOT NULL,
    action VARCHAR(20) NOT NULL,
    old_values JSONB,
    new_values JSONB,
    changed_by_user_id UUID REFERENCES users(id),
    changed_by_api_key_id UUID REFERENCES api_keys(id),
    ip_address INET,
    user_agent TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB DEFAULT '{}',
    status notification_status DEFAULT 'pending',
    priority INTEGER DEFAULT 0,
    sent_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    expires_at TIMESTAMP WITH TIME ZONE,
    retry_count INTEGER DEFAULT 0,
    error_message TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Session management
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    refresh_token VARCHAR(255),
    ip_address INET,
    user_agent TEXT,
    location JSONB,
    is_active BOOLEAN DEFAULT true,
    last_activity_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Updated timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers to all relevant tables
CREATE TRIGGER clubs_updated_at BEFORE UPDATE ON clubs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER club_memberships_updated_at BEFORE UPDATE ON club_memberships FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER event_registrations_updated_at BEFORE UPDATE ON event_registrations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER feedback_updated_at BEFORE UPDATE ON feedback FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER feedback_responses_updated_at BEFORE UPDATE ON feedback_responses FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER member_engagement_metrics_updated_at BEFORE UPDATE ON member_engagement_metrics FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER club_analytics_updated_at BEFORE UPDATE ON club_analytics FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER api_keys_updated_at BEFORE UPDATE ON api_keys FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER notifications_updated_at BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Audit log trigger function
CREATE OR REPLACE FUNCTION audit_trigger()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        INSERT INTO audit_logs (table_name, record_id, action, old_values)
        VALUES (TG_TABLE_NAME, OLD.id, 'DELETE', row_to_json(OLD));
        RETURN OLD;
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO audit_logs (table_name, record_id, action, old_values, new_values)
        VALUES (TG_TABLE_NAME, NEW.id, 'UPDATE', row_to_json(OLD), row_to_json(NEW));
        RETURN NEW;
    ELSIF TG_OP = 'INSERT' THEN
        INSERT INTO audit_logs (table_name, record_id, action, new_values)
        VALUES (TG_TABLE_NAME, NEW.id, 'INSERT', row_to_json(NEW));
        RETURN NEW;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Apply audit triggers to sensitive tables
CREATE TRIGGER clubs_audit AFTER INSERT OR UPDATE OR DELETE ON clubs FOR EACH ROW EXECUTE FUNCTION audit_trigger();
CREATE TRIGGER users_audit AFTER INSERT OR UPDATE OR DELETE ON users FOR EACH ROW EXECUTE FUNCTION audit_trigger();
CREATE TRIGGER club_memberships_audit AFTER INSERT OR UPDATE OR DELETE ON club_memberships FOR EACH ROW EXECUTE FUNCTION audit_trigger();

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Users indexes
CREATE INDEX idx_users_email ON users USING btree (email);
CREATE INDEX idx_users_role ON users USING btree (role);
CREATE INDEX idx_users_is_active ON users USING btree (is_active);
CREATE INDEX idx_users_created_at ON users USING btree (created_at);
CREATE INDEX idx_users_phone ON users USING btree (phone) WHERE phone IS NOT NULL;

-- Clubs indexes
CREATE INDEX idx_clubs_status ON clubs USING btree (status);
CREATE INDEX idx_clubs_subscription_plan ON clubs USING btree (subscription_plan);
CREATE INDEX idx_clubs_created_at ON clubs USING btree (created_at);
CREATE INDEX idx_clubs_slug ON clubs USING btree (slug);
CREATE INDEX idx_clubs_coordinates ON clubs USING gist (coordinates);

-- Club memberships indexes
CREATE INDEX idx_club_memberships_club_id ON club_memberships USING btree (club_id);
CREATE INDEX idx_club_memberships_user_id ON club_memberships USING btree (user_id);
CREATE INDEX idx_club_memberships_status ON club_memberships USING btree (status);
CREATE INDEX idx_club_memberships_tier ON club_memberships USING btree (membership_tier);
CREATE INDEX idx_club_memberships_joined_at ON club_memberships USING btree (joined_at);

-- Events indexes
CREATE INDEX idx_events_club_id ON events USING btree (club_id);
CREATE INDEX idx_events_status ON events USING btree (status);
CREATE INDEX idx_events_starts_at ON events USING btree (starts_at);
CREATE INDEX idx_events_category ON events USING btree (category);
CREATE INDEX idx_events_tags ON events USING gin (tags);
CREATE INDEX idx_events_slug ON events USING btree (club_id, slug);

-- Event registrations indexes
CREATE INDEX idx_event_registrations_event_id ON event_registrations USING btree (event_id);
CREATE INDEX idx_event_registrations_user_id ON event_registrations USING btree (user_id);
CREATE INDEX idx_event_registrations_status ON event_registrations USING btree (registration_status);
CREATE INDEX idx_event_registrations_registered_at ON event_registrations USING btree (registered_at);

-- Feedback indexes
CREATE INDEX idx_feedback_club_id ON feedback USING btree (club_id);
CREATE INDEX idx_feedback_user_id ON feedback USING btree (user_id);
CREATE INDEX idx_feedback_type ON feedback USING btree (type);
CREATE INDEX idx_feedback_category ON feedback USING btree (category);
CREATE INDEX idx_feedback_status ON feedback USING btree (status);
CREATE INDEX idx_feedback_rating ON feedback USING btree (rating);
CREATE INDEX idx_feedback_created_at ON feedback USING btree (created_at);
CREATE INDEX idx_feedback_sentiment_score ON feedback USING btree (sentiment_score);

-- Member activities indexes
CREATE INDEX idx_member_activities_club_id ON member_activities USING btree (club_id);
CREATE INDEX idx_member_activities_user_id ON member_activities USING btree (user_id);
CREATE INDEX idx_member_activities_type ON member_activities USING btree (activity_type);
CREATE INDEX idx_member_activities_occurred_at ON member_activities USING btree (occurred_at);
CREATE INDEX idx_member_activities_category ON member_activities USING btree (activity_category);

-- Engagement metrics indexes
CREATE INDEX idx_member_engagement_metrics_club_id ON member_engagement_metrics USING btree (club_id);
CREATE INDEX idx_member_engagement_metrics_user_id ON member_engagement_metrics USING btree (user_id);
CREATE INDEX idx_member_engagement_metrics_date ON member_engagement_metrics USING btree (metric_date);
CREATE INDEX idx_member_engagement_metrics_score ON member_engagement_metrics USING btree (engagement_score);

-- Club analytics indexes
CREATE INDEX idx_club_analytics_club_id ON club_analytics USING btree (club_id);
CREATE INDEX idx_club_analytics_date ON club_analytics USING btree (metric_date);

-- Notifications indexes
CREATE INDEX idx_notifications_user_id ON notifications USING btree (user_id);
CREATE INDEX idx_notifications_status ON notifications USING btree (status);
CREATE INDEX idx_notifications_type ON notifications USING btree (type);
CREATE INDEX idx_notifications_created_at ON notifications USING btree (created_at);
CREATE INDEX idx_notifications_priority ON notifications USING btree (priority);

-- Audit logs indexes
CREATE INDEX idx_audit_logs_table_name ON audit_logs USING btree (table_name);
CREATE INDEX idx_audit_logs_record_id ON audit_logs USING btree (record_id);
CREATE INDEX idx_audit_logs_action ON audit_logs USING btree (action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs USING btree (created_at);
CREATE INDEX idx_audit_logs_user_id ON audit_logs USING btree (changed_by_user_id);

-- Sessions indexes
CREATE INDEX idx_user_sessions_user_id ON user_sessions USING btree (user_id);
CREATE INDEX idx_user_sessions_token ON user_sessions USING btree (session_token);
CREATE INDEX idx_user_sessions_active ON user_sessions USING btree (is_active);
CREATE INDEX idx_user_sessions_expires_at ON user_sessions USING btree (expires_at);

-- API keys indexes
CREATE INDEX idx_api_keys_hash ON api_keys USING btree (key_hash);
CREATE INDEX idx_api_keys_club_id ON api_keys USING btree (club_id);
CREATE INDEX idx_api_keys_user_id ON api_keys USING btree (user_id);
CREATE INDEX idx_api_keys_active ON api_keys USING btree (is_active);

-- ============================================================================
-- SECURITY - ROW LEVEL SECURITY
-- ============================================================================

-- Enable RLS on sensitive tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE club_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE member_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create security policies (examples - customize based on business rules)
CREATE POLICY users_own_data ON users
    FOR ALL
    TO authenticated_user
    USING (id = current_user_id());

CREATE POLICY club_data_access ON club_memberships
    FOR ALL
    TO authenticated_user
    USING (
        user_id = current_user_id() OR
        club_id IN (
            SELECT club_id FROM club_memberships 
            WHERE user_id = current_user_id() 
            AND status = 'active'
        )
    );

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function to get current user ID (to be set by application)
CREATE OR REPLACE FUNCTION current_user_id()
RETURNS UUID AS $$
BEGIN
    RETURN NULLIF(current_setting('app.current_user_id', true), '')::UUID;
EXCEPTION
    WHEN OTHERS THEN
        RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate engagement score
CREATE OR REPLACE FUNCTION calculate_engagement_score(
    p_visit_count INTEGER,
    p_total_duration_minutes INTEGER,
    p_events_attended INTEGER,
    p_feedback_submitted INTEGER,
    p_total_spent_cents INTEGER
)
RETURNS DECIMAL(5,2) AS $$
DECLARE
    score DECIMAL(5,2) := 0;
BEGIN
    -- Visit frequency (0-30 points)
    score := score + LEAST(p_visit_count * 2, 30);
    
    -- Time spent (0-25 points)
    score := score + LEAST(p_total_duration_minutes / 60.0 * 0.5, 25);
    
    -- Event participation (0-25 points)
    score := score + LEAST(p_events_attended * 5, 25);
    
    -- Feedback engagement (0-10 points)
    score := score + LEAST(p_feedback_submitted * 2, 10);
    
    -- Spending activity (0-10 points)
    score := score + LEAST(p_total_spent_cents / 10000.0, 10);
    
    RETURN LEAST(score, 100);
END;
$$ LANGUAGE plpgsql;
