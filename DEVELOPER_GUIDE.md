# Chirp Elite Club Platform - Developer Guide

## 🚀 Quick Start

This is a world-class, enterprise-grade club and hospitality management platform built with modern technologies and MAANG-level architecture standards.

### Prerequisites

- **Node.js**: >= 18.0.0
- **npm**: >= 8.0.0
- **Git**: Latest version
- **Docker**: Optional, for containerized development

### Installation

```bash
# Clone the repository
git clone https://github.com/chirp-platform/club-management.git
cd club-management

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3030`

## 🏗️ Architecture Overview

### Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Styling**: Tailwind CSS + Radix UI
- **State Management**: Zustand + React Query
- **Testing**: Vitest + React Testing Library + Playwright
- **Documentation**: Swagger/OpenAPI 3.0
- **Security**: OWASP-compliant middleware
- **Deployment**: Docker + Kubernetes

### Project Structure

```
chirp-platform/
├── client/                 # Frontend React application
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Base UI components (shadcn/ui)
│   │   └── __tests__/    # Component tests
│   ├── pages/            # Page components
│   ├── contexts/         # React contexts
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services
│   ├── lib/              # Utility functions
│   └── types/            # TypeScript type definitions
├── server/               # Backend Express application
│   ├── routes/           # API route handlers
│   ├── middleware/       # Custom middleware
│   ├── config/           # Configuration files
│   └── models/           # Data models
├── shared/               # Shared types and utilities
├── tests/                # Test configuration and setup
├── docs/                 # Additional documentation
└── k8s/                  # Kubernetes deployment files
```

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev                 # Start development server
npm run typecheck          # Type checking
npm run typecheck:watch    # Type checking in watch mode

# Building
npm run build              # Build for production
npm run build:client      # Build client only
npm run build:server      # Build server only

# Testing
npm run test               # Run unit tests
npm run test:ui            # Run tests with UI
npm run test:coverage      # Run tests with coverage
npm run test:e2e           # Run E2E tests
npm run test:integration   # Run integration tests

# Code Quality
npm run lint               # Lint code
npm run lint:fix           # Fix linting issues
npm run format             # Check formatting
npm run format:fix         # Fix formatting
npm run validate           # Run all validations

# Security
npm run security:audit     # Audit dependencies
npm run security:scan      # Scan for vulnerabilities

# Documentation
npm run docs:generate      # Generate TypeDoc documentation
npm run docs:serve         # Serve documentation

# Docker & Deployment
npm run docker:build       # Build Docker image
npm run docker:dev         # Start with Docker Compose
npm run k8s:deploy         # Deploy to Kubernetes

# Performance
npm run performance:lighthouse  # Run Lighthouse audit
npm run analyze:bundle         # Analyze bundle size
```

### Development Workflow

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Follow coding standards**:
   - Use TypeScript strictly (no `any` types)
   - Follow ESLint rules
   - Write tests for new features
   - Use conventional commit messages

3. **Test your changes**:
   ```bash
   npm run validate  # Runs typecheck, lint, and tests
   ```

4. **Create a pull request**:
   - Ensure all checks pass
   - Include tests and documentation
   - Follow the PR template

## 🧪 Testing Strategy

### Unit Testing

- **Framework**: Vitest + React Testing Library
- **Coverage Target**: 80%+ for critical paths
- **Location**: `__tests__` folders next to components

```typescript
// Example unit test
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MyComponent from '../MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });
});
```

### Integration Testing

- **Framework**: Vitest with custom configuration
- **Purpose**: Test API endpoints and service integration
- **Location**: `tests/integration/`

### E2E Testing

- **Framework**: Playwright
- **Browsers**: Chrome, Firefox, Safari, Mobile
- **Location**: `tests/e2e/`

```typescript
// Example E2E test
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-testid="login-button"]');
  await page.fill('[data-testid="email"]', 'admin');
  await page.fill('[data-testid="password"]', 'admin');
  await page.click('[data-testid="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```

## 🔒 Security

### OWASP Compliance

Our security implementation follows OWASP guidelines:

1. **Input Validation & Sanitization**
   - DOMPurify for HTML sanitization
   - XSS protection middleware
   - SQL injection prevention

2. **Authentication & Authorization**
   - JWT tokens with short expiration
   - Role-based access control (RBAC)
   - Rate limiting on auth endpoints

3. **Security Headers**
   ```typescript
   // Automatically set by our security middleware
   'X-Content-Type-Options': 'nosniff'
   'X-Frame-Options': 'DENY'
   'X-XSS-Protection': '1; mode=block'
   'Content-Security-Policy': '...'
   ```

4. **Rate Limiting**
   - General API: 100 requests/minute
   - Auth endpoints: 5 attempts/15 minutes
   - Sensitive operations: 10 requests/hour

### Security Testing

```bash
npm run security:audit    # Audit npm dependencies
npm run security:scan     # Static analysis with Semgrep
```

## 📊 Performance

### Monitoring

- **Bundle Analysis**: Webpack Bundle Analyzer
- **Lighthouse**: Automated performance audits
- **Core Web Vitals**: Tracked in production

### Optimization Strategies

1. **Code Splitting**: Dynamic imports for routes
2. **Lazy Loading**: Components and images
3. **Caching**: Service worker and HTTP caching
4. **CDN**: Static assets served via CDN

## 🚀 Deployment

### Docker Deployment

```bash
# Build image
docker build -t chirp-platform .

# Run container
docker run -p 3000:3000 chirp-platform
```

### Kubernetes Deployment

```bash
# Deploy to cluster
kubectl apply -f k8s/

# Check deployment
kubectl get pods -l app=chirp-platform
```

### Environment Variables

```bash
# Development
NODE_ENV=development
VITE_API_URL=http://localhost:3030/api

# Production
NODE_ENV=production
VITE_API_URL=https://api.chirp-platform.com
```

## 🔧 API Documentation

### Swagger/OpenAPI

- **Development**: `http://localhost:3030/api-docs`
- **Production**: `https://api.chirp-platform.com/api-docs`

### API Authentication

```typescript
// Include JWT token in requests
const response = await fetch('/api/users', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

### Response Format

```typescript
// Success response
{
  "success": true,
  "data": {...},
  "message": "Operation completed successfully"
}

// Error response
{
  "success": false,
  "message": "Error description",
  "errors": [...],
  "code": "ERROR_CODE"
}
```

## 🎨 UI/UX Guidelines

### Design System

- **Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: System fonts + Google Fonts

### Accessibility

- **WCAG 2.1 AA** compliance
- **Screen reader** support
- **Keyboard navigation**
- **Color contrast** ratios

### Responsive Design

- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Testing**: Chrome DevTools + real devices

## 🤝 Contributing

### Code Standards

1. **TypeScript**: Strict mode enabled
2. **ESLint**: All rules must pass
3. **Prettier**: Automatic formatting
4. **Conventional Commits**: Required format

### Commit Message Format

```
type(scope): description

feat(auth): add OAuth login support
fix(ui): resolve button alignment issue
docs(api): update authentication docs
```

### Pull Request Process

1. Create feature branch from `main`
2. Make changes with tests
3. Ensure all checks pass
4. Create PR with description
5. Address review feedback
6. Merge after approval

## 🐛 Debugging

### Development Tools

1. **React DevTools**: Component inspection
2. **Redux DevTools**: State management
3. **Network Tab**: API debugging
4. **Console Logs**: Server-side debugging

### Common Issues

1. **Port conflicts**: Change port in `vite.config.ts`
2. **CORS errors**: Check server configuration
3. **Build failures**: Clear `node_modules` and reinstall
4. **Type errors**: Run `npm run typecheck`

### Logging

```typescript
// Use structured logging
import { logger } from './middleware/logger';

logger.info('User logged in', { userId, timestamp });
logger.error('Database connection failed', { error, context });
```

## 📱 Mobile Development

### PWA Features

- **Service Worker**: Offline functionality
- **App Manifest**: Install to home screen
- **Push Notifications**: Real-time updates

### Mobile Testing

```bash
# Test on different devices
npm run test:e2e -- --project="Mobile Chrome"
npm run test:e2e -- --project="Mobile Safari"
```

## 🔍 Monitoring & Analytics

### Production Monitoring

- **Error Tracking**: Sentry integration
- **Performance**: Web Vitals tracking
- **Analytics**: Custom event tracking

### Health Checks

```bash
# Check application health
curl http://localhost:3030/api/health

# Response
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "version": "2.0.0"
}
```

## 📚 Additional Resources

- [API Documentation](http://localhost:3030/api-docs)
- [Component Storybook](./docs/storybook.md)
- [Deployment Guide](./docs/deployment.md)
- [Security Checklist](./docs/security.md)
- [Performance Guide](./docs/performance.md)

## 🆘 Support

- **Technical Issues**: Create GitHub issue
- **Security Concerns**: security@chirp.com
- **General Questions**: platform@chirp.com

---

*This documentation is maintained by the Chirp Platform Team. Last updated: January 2024*
