# Chirp Club - Microservices Architecture

A comprehensive Club & Hospitality Intelligence Reporting Platform built with modern microservices architecture.

## 🏗️ Architecture Overview

This application follows a microservices architecture pattern with the following tech stack:

### Frontend

- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **React Query** for state management
- **React Router** for navigation

### Backend Microservices

- **Node.js** with TypeScript
- **Strapi** for content management
- **Express.js** for API services

### Databases

- **MongoDB** - Document storage for member data, feedback, events
- **PostgreSQL** - Relational data for transactions, analytics
- **Dgraph/Neo4J** - Graph database for relationship mapping

### Infrastructure

- **Docker & Kubernetes** - Containerization and orchestration
- **AWS/Azure** - Cloud provider
- **Redis** - Caching and session storage
- **RabbitMQ** - Message queue for async communication

### Security & IAM

- **Keycloak/Okta** - Identity and access management
- **JWT** - Token-based authentication

### AI/ML & Analytics

- **Python** - Data processing and ML models
- **Custom ML Models** - Member behavior prediction
- **LLMs** - Natural language processing for feedback analysis

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+
- Python 3.9+ (for ML services)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd chirp-club
cp .env.example .env
# Update .env with your configuration
```

### 2. Start Infrastructure Services

```bash
# Start databases and supporting services
docker-compose up -d mongodb postgresql redis keycloak strapi

# Wait for services to be ready
docker-compose logs -f
```

### 3. Start Development Server

```bash
# Install dependencies
npm install

# Start frontend development server
npm run dev
```

### 4. Access Services

- **Frontend**: http://localhost:8080
- **Strapi CMS**: http://localhost:1337
- **Keycloak**: http://localhost:8080 (admin/admin)
- **Kibana**: http://localhost:5601
- **RabbitMQ Management**: http://localhost:15672 (admin/password)

## 🔧 Microservices Architecture

### Core Services

#### 1. Authentication Service (Port 3001)

- **Technology**: Node.js, Keycloak integration
- **Database**: PostgreSQL
- **Responsibilities**:
  - User authentication and authorization
  - JWT token management
  - Role-based access control (RBAC)
  - Integration with Keycloak/Okta

#### 2. User Service (Port 3002)

- **Technology**: Node.js, Express
- **Database**: PostgreSQL
- **Responsibilities**:
  - User profile management
  - Personal information CRUD
  - User preferences and settings

#### 3. Member Service (Port 3003)

- **Technology**: Node.js, Express
- **Database**: MongoDB, Dgraph
- **Responsibilities**:
  - Member registration and onboarding
  - Membership management
  - Family member relationships
  - Member segmentation

#### 4. Feedback Service (Port 3004)

- **Technology**: Node.js, Express
- **Database**: MongoDB
- **Responsibilities**:
  - Feedback collection and management
  - Sentiment analysis integration
  - Review and rating systems
  - Response management

#### 5. Analytics Service (Port 3005)

- **Technology**: Node.js, Express
- **Database**: PostgreSQL, MongoDB
- **Responsibilities**:
  - Dashboard metrics calculation
  - Trend analysis
  - Report generation
  - Real-time analytics

#### 6. ML Service (Port 8000)

- **Technology**: Python, FastAPI
- **Database**: MongoDB, Redis
- **Responsibilities**:
  - Predictive analytics
  - Member behavior analysis
  - Recommendation engine
  - Sentiment analysis
  - Risk assessment

#### 7. Event Service (Port 3006)

- **Technology**: Node.js, Express
- **Database**: MongoDB
- **Responsibilities**:
  - Event management
  - Registration handling
  - AI-powered event recommendations
  - Attendance tracking

#### 8. Notification Service (Port 3007)

- **Technology**: Node.js, Express
- **Database**: Redis, PostgreSQL
- **Responsibilities**:
  - Email notifications
  - SMS alerts
  - Push notifications
  - Communication preferences

## 📊 Data Flow Architecture

```
Frontend (React)
    ↓
API Gateway (Optional)
    ↓
Authentication Service ← → Keycloak/Okta
    ↓
Business Services (Member, Feedback, Analytics)
    ↓
Databases (MongoDB, PostgreSQL, Dgraph)
    ↓
ML Service (Python) ← → External APIs
```

## 🔐 Security Implementation

### Authentication Flow

1. User logs in through frontend
2. Frontend sends credentials to Auth Service
3. Auth Service validates with Keycloak/Okta
4. JWT tokens issued and stored securely
5. All API calls include Bearer token
6. Services validate tokens with Auth Service

### Authorization

- **Role-Based Access Control (RBAC)**
- **Resource-Level Permissions**
- **API Rate Limiting**
- **Input Validation and Sanitization**

## 🧪 Development Workflow

### Frontend Development

```bash
# Start frontend dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

### Backend Services Development

Each microservice should have its own repository and follow this structure:

```
service-name/
├── src/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   └── routes/
├── tests/
├── Dockerfile
├── package.json
└── README.md
```

### Database Migrations

```bash
# PostgreSQL migrations
npm run migrate:up
npm run migrate:down

# MongoDB migrations
npm run mongo:migrate
```

## 📈 Monitoring & Observability

### Logging

- **Centralized Logging**: Elasticsearch + Kibana
- **Structured Logging**: JSON format with correlation IDs
- **Log Levels**: Error, Warn, Info, Debug

### Metrics

- **Application Metrics**: Custom business metrics
- **Infrastructure Metrics**: CPU, Memory, Network
- **Database Metrics**: Query performance, connections

### Tracing

- **Distributed Tracing**: Track requests across services
- **Performance Monitoring**: Response times, error rates

## 🚀 Deployment

### Docker Deployment

```bash
# Build all services
docker-compose build

# Deploy to staging
docker-compose -f docker-compose.staging.yml up -d

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

### Kubernetes Deployment

```bash
# Apply configurations
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -n chirp-club

# View logs
kubectl logs -f deployment/member-service -n chirp-club
```

### CI/CD Pipeline

1. **Code Commit** → Git webhook triggers pipeline
2. **Build & Test** → Run unit and integration tests
3. **Security Scan** → Vulnerability assessment
4. **Build Images** → Create Docker images
5. **Deploy to Staging** → Automated deployment
6. **Integration Tests** → End-to-end testing
7. **Deploy to Production** → Manual approval required

## 🔧 Configuration Management

### Environment Variables

Each service uses environment-specific configuration:

- `development.env`
- `staging.env`
- `production.env`

### Feature Flags

Dynamic feature toggling without deployments:

```javascript
if (featureFlag.isEnabled("NEW_DASHBOARD")) {
  // New dashboard code
}
```

## 📚 API Documentation

### API Standards

- **RESTful APIs** with proper HTTP methods
- **OpenAPI/Swagger** documentation
- **Consistent Response Formats**
- **Error Handling Standards**

### API Endpoints

- Auth Service: `http://localhost:3001/api/v1/`
- Member Service: `http://localhost:3003/api/v1/`
- Feedback Service: `http://localhost:3004/api/v1/`
- Analytics Service: `http://localhost:3005/api/v1/`

## 🧩 Integration Points

### External Integrations

- **Payment Gateways**: Stripe, PayPal
- **Email Services**: SendGrid, AWS SES
- **SMS Services**: Twilio, AWS SNS
- **Cloud Storage**: AWS S3, Azure Blob
- **Analytics**: Google Analytics, Mixpanel

### Third-Party APIs

- **Weather APIs**: For event planning
- **Maps APIs**: For location services
- **Social Media**: For member engagement
- **CRM Systems**: For member management

## 🛠️ Development Tools

### Code Quality

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Jest** - Unit testing
- **Cypress** - E2E testing

### Development Dependencies

```bash
# Install development dependencies
npm install --save-dev @types/node typescript nodemon

# Install testing dependencies
npm install --save-dev jest supertest @testing-library/react
```

## 📝 Contributing

1. Follow the microservices patterns
2. Maintain API contracts
3. Write comprehensive tests
4. Update documentation
5. Follow security best practices

## 🚨 Troubleshooting

### Common Issues

1. **Service Discovery**: Ensure services can communicate
2. **Database Connections**: Check connection strings
3. **Authentication**: Verify JWT token configuration
4. **CORS Issues**: Configure proper CORS settings

### Health Checks

Each service exposes health check endpoints:

```bash
curl http://localhost:3001/health
curl http://localhost:3003/health
```

### Logs and Debugging

```bash
# View service logs
docker-compose logs -f member-service

# Debug specific issues
kubectl describe pod <pod-name> -n chirp-club
```

## 📞 Support

For technical support or questions about the microservices architecture:

- Create an issue in the repository
- Contact the development team
- Refer to the API documentation

This microservices architecture provides a scalable, maintainable, and robust foundation for the Chirp Club platform.
