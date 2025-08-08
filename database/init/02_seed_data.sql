-- ============================================================================
-- SEED DATA - Club & Hospitality Intelligence Platform
-- Production-ready sample data for development and demo
-- ============================================================================

-- Insert demo clubs
INSERT INTO clubs (id, name, slug, description, address, coordinates, phone, email, website, established_year, club_type, status, subscription_plan) VALUES
(
    '01234567-1234-1234-1234-123456789001'::UUID,
    'Riverside Country Club',
    'riverside-country-club',
    'Premier country club offering world-class golf, dining, and hospitality services in the heart of Beverly Hills.',
    '{"street": "123 Riverside Drive", "city": "Beverly Hills", "state": "CA", "zipCode": "90210", "country": "USA"}',
    POINT(-118.4065, 34.0901),
    '+1-555-123-4567',
    'info@riverside.club',
    'https://riverside.club',
    1925,
    'Country Club',
    'active',
    'premium'
),
(
    '01234567-1234-1234-1234-123456789002'::UUID,
    'Oceanview Golf Resort',
    'oceanview-golf-resort',
    'Spectacular oceanfront golf resort with championship course and luxury amenities.',
    '{"street": "456 Ocean Boulevard", "city": "Malibu", "state": "CA", "zipCode": "90265", "country": "USA"}',
    POINT(-118.7798, 34.0259),
    '+1-555-234-5678',
    'contact@oceanview.club',
    'https://oceanview.club',
    1963,
    'Golf Club',
    'active',
    'standard'
),
(
    '01234567-1234-1234-1234-123456789003'::UUID,
    'Metropolitan Tennis Club',
    'metropolitan-tennis-club',
    'Exclusive urban tennis club with rooftop courts and premium business facilities.',
    '{"street": "789 Park Avenue", "city": "New York", "state": "NY", "zipCode": "10021", "country": "USA"}',
    POINT(-73.9566, 40.7736),
    '+1-555-345-6789',
    'membership@metro-tennis.club',
    'https://metro-tennis.club',
    1888,
    'Tennis Club',
    'active',
    'premium'
);

-- Insert demo users
INSERT INTO users (id, email, first_name, last_name, phone, role, is_active, preferences) VALUES
(
    '11111111-1111-1111-1111-111111111111'::UUID,
    'admin@chirp.com',
    'Platform',
    'Administrator',
    '+1-555-000-0001',
    'platform_admin',
    true,
    '{"theme": "dark", "notifications": {"email": true, "sms": false, "push": true}}'
),
(
    '22222222-2222-2222-2222-222222222222'::UUID,
    'sarah.martinez@riverside.club',
    'Sarah',
    'Martinez',
    '+1-555-123-0001',
    'club_admin',
    true,
    '{"theme": "light", "notifications": {"email": true, "sms": true, "push": true}}'
),
(
    '33333333-3333-3333-3333-333333333333'::UUID,
    'david.thompson@oceanview.club',
    'David',
    'Thompson',
    '+1-555-234-0001',
    'club_admin',
    true,
    '{"theme": "light", "notifications": {"email": true, "sms": false, "push": true}}'
),
(
    '44444444-4444-4444-4444-444444444444'::UUID,
    'jennifer.chen@metro-tennis.club',
    'Jennifer',
    'Chen',
    '+1-555-345-0001',
    'club_admin',
    true,
    '{"theme": "auto", "notifications": {"email": true, "sms": true, "push": true}}'
),
(
    '55555555-5555-5555-5555-555555555555'::UUID,
    'alexander@pemberton.estate',
    'Alexander',
    'Pemberton III',
    '+1-555-123-4567',
    'club_member',
    true,
    '{"theme": "light", "notifications": {"email": true, "sms": false, "push": true}}'
),
(
    '66666666-6666-6666-6666-666666666666'::UUID,
    'victoria.ashworth@global-ventures.com',
    'Victoria',
    'Ashworth',
    '+1-555-234-5678',
    'club_member',
    true,
    '{"theme": "light", "notifications": {"email": true, "sms": false, "push": false}}'
),
(
    '77777777-7777-7777-7777-777777777777'::UUID,
    'charles@wellington-holdings.com',
    'Charles',
    'Wellington IV',
    '+1-555-345-6789',
    'club_member',
    true,
    '{"theme": "light", "notifications": {"email": true, "sms": true, "push": true}}'
),
(
    '88888888-8888-8888-8888-888888888888'::UUID,
    'elena.rodriguez@techcorp.com',
    'Elena',
    'Rodriguez',
    '+1-555-456-7890',
    'club_member',
    true,
    '{"theme": "dark", "notifications": {"email": true, "sms": false, "push": true}}'
),
(
    '99999999-9999-9999-9999-999999999999'::UUID,
    'michael.foster@investment.group',
    'Michael',
    'Foster',
    '+1-555-567-8901',
    'club_member',
    true,
    '{"theme": "auto", "notifications": {"email": true, "sms": true, "push": false}}'
);

-- Insert club memberships
INSERT INTO club_memberships (id, club_id, user_id, membership_number, membership_tier, status, joined_at, emergency_contact, interests) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'RCC-ADMIN-001',
    'premium',
    'active',
    '2019-01-15 08:00:00+00',
    '{"name": "Maria Martinez", "phone": "+1-555-123-0002", "relationship": "Spouse"}',
    ARRAY['management', 'hospitality', 'analytics']
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'RCC-PLAT-001',
    'platinum',
    'active',
    '2019-03-15 10:30:00+00',
    '{"name": "Victoria Pemberton", "phone": "+1-555-123-4568", "relationship": "Spouse"}',
    ARRAY['golf', 'dining', 'wine', 'networking']
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'RCC-EXEC-001',
    'executive',
    'active',
    '2020-07-22 14:15:00+00',
    '{"name": "Michael Ashworth", "phone": "+1-555-234-5679", "relationship": "Spouse"}',
    ARRAY['tennis', 'spa', 'business', 'wellness']
),
(
    'dddddddd-dddd-dddd-dddd-dddddddddddd'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '77777777-7777-7777-7777-777777777777'::UUID,
    'RCC-LIFE-001',
    'lifetime',
    'active',
    '2015-01-10 09:00:00+00',
    '{"name": "Eleanor Wellington", "phone": "+1-555-345-6790", "relationship": "Wife"}',
    ARRAY['golf', 'wine', 'classical_music', 'art']
),
(
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'::UUID,
    '01234567-1234-1234-1234-123456789002'::UUID,
    '33333333-3333-3333-3333-333333333333'::UUID,
    'OGR-ADMIN-001',
    'premium',
    'active',
    '2018-05-20 11:00:00+00',
    '{"name": "Lisa Thompson", "phone": "+1-555-234-0002", "relationship": "Wife"}',
    ARRAY['management', 'golf', 'sailing']
),
(
    'ffffffff-ffff-ffff-ffff-ffffffffffff'::UUID,
    '01234567-1234-1234-1234-123456789002'::UUID,
    '88888888-8888-8888-8888-888888888888'::UUID,
    'OGR-EXEC-001',
    'executive',
    'active',
    '2021-09-12 16:30:00+00',
    '{"name": "Carlos Rodriguez", "phone": "+1-555-456-7891", "relationship": "Husband"}',
    ARRAY['technology', 'sailing', 'fitness', 'photography']
),
(
    'gggggggg-gggg-gggg-gggg-gggggggggggg'::UUID,
    '01234567-1234-1234-1234-123456789003'::UUID,
    '44444444-4444-4444-4444-444444444444'::UUID,
    'MTC-ADMIN-001',
    'premium',
    'active',
    '2017-11-08 13:45:00+00',
    '{"name": "James Chen", "phone": "+1-555-345-0002", "relationship": "Spouse"}',
    ARRAY['management', 'tennis', 'business']
),
(
    'hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh'::UUID,
    '01234567-1234-1234-1234-123456789003'::UUID,
    '99999999-9999-9999-9999-999999999999'::UUID,
    'MTC-PLAT-001',
    'platinum',
    'active',
    '2022-03-05 12:20:00+00',
    '{"name": "Amanda Foster", "phone": "+1-555-567-8902", "relationship": "Wife"}',
    ARRAY['tennis', 'finance', 'networking', 'fitness']
);

-- Insert demo events
INSERT INTO events (id, club_id, created_by_user_id, title, slug, description, category, status, starts_at, ends_at, capacity, price_cents, target_audience) VALUES
(
    'event001-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'Annual Charity Golf Tournament',
    'annual-charity-golf-tournament-2024',
    'Join us for our signature charity event supporting local education initiatives. Championship-style tournament with prizes, dinner, and networking.',
    'Golf',
    'published',
    '2024-03-15 09:00:00+00',
    '2024-03-15 18:00:00+00',
    144,
    35000,
    ARRAY['golf_enthusiasts', 'charity_supporters', 'business_network']
),
(
    'event002-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'Wine & Dine Experience',
    'wine-dine-experience-february',
    'Exclusive wine tasting with renowned sommelier and five-course pairing dinner by our Michelin-starred chef.',
    'Dining',
    'published',
    '2024-02-28 18:30:00+00',
    '2024-02-28 22:00:00+00',
    48,
    19500,
    ARRAY['culinary_enthusiasts', 'wine_lovers', 'premium_members']
),
(
    'event003-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'Business Leaders Breakfast',
    'business-leaders-breakfast-february',
    'Monthly networking breakfast for executive members with guest speaker and industry insights.',
    'Business',
    'published',
    '2024-02-20 07:30:00+00',
    '2024-02-20 09:00:00+00',
    32,
    0,
    ARRAY['business_professionals', 'executives', 'entrepreneurs']
),
(
    'event004-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789002'::UUID,
    '33333333-3333-3333-3333-333333333333'::UUID,
    'Sunset Sailing Championship',
    'sunset-sailing-championship-2024',
    'Annual sailing competition followed by beachside celebration and awards ceremony.',
    'Sailing',
    'published',
    '2024-04-20 15:00:00+00',
    '2024-04-20 20:00:00+00',
    80,
    12500,
    ARRAY['sailing_enthusiasts', 'competitive_members', 'ocean_lovers']
),
(
    'event005-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789003'::UUID,
    '44444444-4444-4444-4444-444444444444'::UUID,
    'Tennis Pro-Am Tournament',
    'tennis-pro-am-tournament-spring',
    'Professional tennis exhibition matches followed by member tournament and rooftop reception.',
    'Tennis',
    'published',
    '2024-05-18 10:00:00+00',
    '2024-05-18 17:00:00+00',
    96,
    8500,
    ARRAY['tennis_players', 'sports_enthusiasts', 'social_members']
);

-- Insert event registrations
INSERT INTO event_registrations (id, event_id, user_id, club_membership_id, registration_status, registered_at, guest_count, payment_status, payment_amount_cents) VALUES
(
    'reg00001-1234-5678-9abc-def012345678'::UUID,
    'event001-1234-5678-9abc-def012345678'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::UUID,
    'confirmed',
    '2024-01-15 10:30:00+00',
    1,
    'completed',
    35000
),
(
    'reg00002-1234-5678-9abc-def012345678'::UUID,
    'event002-1234-5678-9abc-def012345678'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'cccccccc-cccc-cccc-cccc-cccccccccccc'::UUID,
    'confirmed',
    '2024-01-16 14:20:00+00',
    0,
    'completed',
    19500
),
(
    'reg00003-1234-5678-9abc-def012345678'::UUID,
    'event003-1234-5678-9abc-def012345678'::UUID,
    '77777777-7777-7777-7777-777777777777'::UUID,
    'dddddddd-dddd-dddd-dddd-dddddddddddd'::UUID,
    'confirmed',
    '2024-01-17 09:45:00+00',
    0,
    'completed',
    0
);

-- Insert demo feedback
INSERT INTO feedback (id, club_id, user_id, club_membership_id, event_id, type, category, subject, content, rating, status, sentiment_score, sentiment_confidence) VALUES
(
    'fb000001-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::UUID,
    'event002-1234-5678-9abc-def012345678'::UUID,
    'compliment',
    'dining',
    'Exceptional Wine & Dine Experience',
    'The new chef''s tasting menu was absolutely exceptional. Every course was perfectly executed and the wine pairings were spot on. The sommelier''s knowledge and presentation added tremendous value to the evening.',
    5,
    'acknowledged',
    0.92,
    0.95
),
(
    'fb000002-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'cccccccc-cccc-cccc-cccc-cccccccccccc'::UUID,
    NULL,
    'suggestion',
    'spa',
    'Extended Spa Hours Request',
    'The spa facilities are wonderful, but it would be great to have extended hours on weekends for working professionals. Perhaps opening earlier on Saturdays would accommodate busy schedules.',
    4,
    'in_progress',
    0.65,
    0.82
),
(
    'fb000003-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '77777777-7777-7777-7777-777777777777'::UUID,
    'dddddddd-dddd-dddd-dddd-dddddddddddd'::UUID,
    NULL,
    'complaint',
    'golf',
    'Golf Course Maintenance Issue',
    'The greens on hole 7 were in poor condition during my round yesterday. This needs immediate attention as it affects the quality of play for all members.',
    2,
    'new',
    -0.42,
    0.88
);

-- Insert feedback responses
INSERT INTO feedback_responses (id, feedback_id, responder_user_id, response_text, is_public, action_taken) VALUES
(
    'fbr00001-1234-5678-9abc-def012345678'::UUID,
    'fb000001-1234-5678-9abc-def012345678'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'Thank you so much for your wonderful feedback! We''re delighted you enjoyed the wine and dine experience. I''ll share your compliments with our chef and sommelier team.',
    true,
    'Shared feedback with culinary team and sommelier'
),
(
    'fbr00002-1234-5678-9abc-def012345678'::UUID,
    'fb000002-1234-5678-9abc-def012345678'::UUID,
    '22222222-2222-2222-2222-222222222222'::UUID,
    'Thank you for this excellent suggestion. We''re currently reviewing our spa operating hours and will consider extending weekend availability. I''ll have our spa director contact you directly to discuss options.',
    false,
    'Initiated spa hours review and scheduled follow-up with member'
);

-- Insert member activities
INSERT INTO member_activities (id, club_id, user_id, club_membership_id, activity_type, activity_category, description, location, duration_minutes, amount_spent_cents, occurred_at) VALUES
(
    'act00001-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::UUID,
    'golf_round',
    'recreation',
    '18-hole round with business associates',
    'Championship Golf Course',
    240,
    15000,
    '2024-01-20 14:30:00+00'
),
(
    'act00002-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'cccccccc-cccc-cccc-cccc-cccccccccccc'::UUID,
    'dining',
    'food_beverage',
    'Business lunch in main dining room',
    'Main Dining Room',
    90,
    8500,
    '2024-01-19 12:00:00+00'
),
(
    'act00003-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '77777777-7777-7777-7777-777777777777'::UUID,
    'dddddddd-dddd-dddd-dddd-dddddddddddd'::UUID,
    'spa_treatment',
    'wellness',
    'Full spa package with massage and facial',
    'Spa & Wellness Center',
    180,
    35000,
    '2024-01-18 10:00:00+00'
);

-- Insert engagement metrics
INSERT INTO member_engagement_metrics (id, club_id, user_id, club_membership_id, metric_date, visit_count, total_duration_minutes, total_spent_cents, events_attended, feedback_submitted, engagement_score, satisfaction_score, activity_categories) VALUES
(
    'eng00001-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::UUID,
    '2024-01-01',
    15,
    1800,
    125000,
    3,
    2,
    95.0,
    4.8,
    ARRAY['golf', 'dining', 'events']
),
(
    'eng00002-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'cccccccc-cccc-cccc-cccc-cccccccccccc'::UUID,
    '2024-01-01',
    12,
    1440,
    89000,
    2,
    1,
    87.0,
    4.6,
    ARRAY['spa', 'dining', 'business']
),
(
    'eng00003-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '77777777-7777-7777-7777-777777777777'::UUID,
    'dddddddd-dddd-dddd-dddd-dddddddddddd'::UUID,
    '2024-01-01',
    18,
    2160,
    156000,
    4,
    1,
    92.0,
    4.2,
    ARRAY['golf', 'wine', 'events', 'spa']
);

-- Insert club analytics
INSERT INTO club_analytics (id, club_id, metric_date, total_members, active_members, new_members, total_events, total_registrations, total_revenue_cents, total_feedback, avg_satisfaction_score, avg_engagement_score) VALUES
(
    'analytics01-1234-5678-9abc-def012345'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '2024-01-01',
    2847,
    2698,
    23,
    12,
    456,
    48500000,
    89,
    4.8,
    89.4
),
(
    'analytics02-1234-5678-9abc-def012345'::UUID,
    '01234567-1234-1234-1234-123456789002'::UUID,
    '2024-01-01',
    1892,
    1789,
    18,
    8,
    234,
    32500000,
    67,
    4.6,
    82.1
),
(
    'analytics03-1234-5678-9abc-def012345'::UUID,
    '01234567-1234-1234-1234-123456789003'::UUID,
    '2024-01-01',
    1456,
    1378,
    12,
    6,
    189,
    27500000,
    45,
    4.7,
    85.7
);

-- Insert sample notifications
INSERT INTO notifications (id, club_id, user_id, type, title, message, status, priority, created_at) VALUES
(
    'notif001-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '55555555-5555-5555-5555-555555555555'::UUID,
    'email',
    'Event Registration Confirmed',
    'Your registration for the Annual Charity Golf Tournament has been confirmed. We look forward to seeing you on March 15th.',
    'delivered',
    1,
    '2024-01-15 10:35:00+00'
),
(
    'notif002-1234-5678-9abc-def012345678'::UUID,
    '01234567-1234-1234-1234-123456789001'::UUID,
    '66666666-6666-6666-6666-666666666666'::UUID,
    'push',
    'Spa Hours Update',
    'We''re reviewing extended spa hours based on your feedback. Thank you for your suggestion!',
    'delivered',
    0,
    '2024-01-19 15:20:00+00'
);

-- Insert API keys for demo
INSERT INTO api_keys (id, name, key_hash, club_id, permissions, rate_limit, is_active) VALUES
(
    'apikey01-1234-5678-9abc-def012345678'::UUID,
    'Riverside Club API Key',
    crypt('chirp-riverside-2024-api-key', gen_salt('bf', 12)),
    '01234567-1234-1234-1234-123456789001'::UUID,
    ARRAY['read:members', 'write:events', 'read:analytics'],
    10000,
    true
),
(
    'apikey02-1234-5678-9abc-def012345678'::UUID,
    'Platform Admin API Key',
    crypt('chirp-platform-admin-2024', gen_salt('bf', 12)),
    NULL,
    ARRAY['*'],
    50000,
    true
);

-- Update sequences to prevent conflicts
SELECT setval(pg_get_serial_sequence('clubs', 'id'), 1000, false);
SELECT setval(pg_get_serial_sequence('users', 'id'), 1000, false);

-- Create indexes for better performance on demo data
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_member_activities_club_user_date 
ON member_activities (club_id, user_id, occurred_at DESC);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_engagement_metrics_club_date 
ON member_engagement_metrics (club_id, metric_date DESC);

-- Analyze tables for optimal query planning
ANALYZE clubs;
ANALYZE users;
ANALYZE club_memberships;
ANALYZE events;
ANALYZE event_registrations;
ANALYZE feedback;
ANALYZE member_activities;
ANALYZE member_engagement_metrics;
ANALYZE club_analytics;
ANALYZE notifications;

-- Set up database statistics
UPDATE pg_stat_reset();
