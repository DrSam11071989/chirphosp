# 🏆 Club & Hospitality Intelligence Platform

> Award-winning platform transforming member engagement and operational excellence for elite clubs worldwide

[![TypeScript](https://img.shields.io/badge/TypeScript-5.5+-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3+-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2+-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🌟 Overview

The Club & Hospitality Intelligence Platform is a comprehensive solution that leverages AI-powered insights, seamless automation, and world-class hospitality experiences to deliver measurable business results. Built with modern technologies and enterprise-grade architecture.

### ✨ Key Features

- **🤖 AI-Powered Analytics**: Real-time sentiment analysis and predictive insights
- **📊 Executive Dashboards**: Comprehensive operational intelligence and KPIs
- **👥 Member Management**: 360° member profiles with engagement tracking
- **🔗 System Integration**: Native support for Jonas, ForeTees, Power BI, Pace Setter
- **📱 Mobile-First Experience**: Progressive Web App with offline capabilities
- **🔐 Enterprise Security**: Role-based access control and data encryption
- **⚡ Real-Time Updates**: Live data synchronization across all platforms

## 🏗️ Architecture

```mermaid
graph TB
    A[Frontend - React 18 + TypeScript] --> B[API Layer - Express + Node.js]
    B --> C[Database - PostgreSQL]
    B --> D[External APIs]
    D --> E[Jonas POS]
    D --> F[ForeTees]
    D --> G[Power BI]
    D --> H[Salesforce]

    subgraph "Frontend Architecture"
        I[React Router] --> J[Shadcn/UI Components]
        J --> K[Tailwind CSS]
        K --> L[Framer Motion]
    end

    subgraph "State Management"
        M[React Query] --> N[Context API]
        N --> O[Local Storage]
    end
```

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18.0+ ([Download](https://nodejs.org/))
- **npm** 9.0+ (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **VS Code** ([Download](https://code.visualstudio.com/))

### 1. Clone the Repository

```bash
# Clone the repository
git clone <repository-url>
cd club-hospitality-platform

# Or if downloading as ZIP, extract and navigate to folder
cd club-hospitality-platform
```

### 2. Install Dependencies

```bash
# Install all dependencies
npm install

# Verify installation
npm list --depth=0
```

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit environment variables (optional for demo)
# The app works out-of-the-box with default demo data
```

### 4. Start Development Server

```bash
# Start the development server
npm run dev

# The application will be available at:
# http://localhost:5173
```

## 💻 VS Code Setup Guide

### Step 1: Open in VS Code

```bash
# Open project in VS Code
code .

# Or manually:
# 1. Open VS Code
# 2. File > Open Folder
# 3. Select the project directory
```

### Step 2: Install Recommended Extensions

When you open the project, VS Code will prompt to install recommended extensions. Click **"Install All"** or manually install:

#### Essential Extensions:

- **ES7+ React/Redux/React-Native snippets** - Syntax highlighting and snippets
- **TypeScript Importer** - Auto import management
- **Tailwind CSS IntelliSense** - CSS class autocomplete
- **Prettier - Code formatter** - Code formatting
- **ESLint** - Code linting
- **Auto Rename Tag** - HTML/JSX tag renaming
- **Bracket Pair Colorizer** - Visual bracket matching
- **GitLens** - Enhanced Git capabilities

### Step 3: Configure VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "typescript.suggest.autoImports": true,
  "typescript.updateImportsOnFileMove.enabled": "always",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.organizeImports": true,
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "tailwindCSS.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

### Step 4: Add VS Code Tasks

Create `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "dev",
      "type": "npm",
      "script": "dev",
      "group": {
        "kind": "build",
        "isDefault": true
      },
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "build",
      "type": "npm",
      "script": "build",
      "group": "build",
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "new"
      }
    },
    {
      "label": "typecheck",
      "type": "npm",
      "script": "typecheck",
      "group": "build",
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "new"
      }
    }
  ]
}
```

## 🎯 Demo Instructions

### Quick Demo Access

The platform includes three pre-configured demo personas:

#### 1. 🏢 Club Administrator (Sarah Martinez)

- **Access**: Full operational dashboard
- **Features**: Analytics, member management, revenue reporting
- **Login**: Instant login from landing page or use `sarah.martinez@riverside.club` / `demo123`

#### 2. 👤 Club Member (Alexander Pemberton III)

- **Access**: Personalized member portal
- **Features**: Event RSVPs, dining reservations, feedback submission
- **Login**: Instant login from landing page or use `alexander@pemberton.estate` / `demo123`

#### 3. ⚙️ Platform Administrator (Tech Administrator)

- **Access**: Multi-club management portal
- **Features**: System monitoring, integration management, user administration
- **Login**: Instant login from landing page or use `admin@chirp.com` / `admin123`

### Demo Flow

1. **Landing Page**: Start at `http://localhost:5173`
2. **Select Persona**: Click on any demo persona card
3. **Instant Login**: Use "INSTANT LOGIN" for immediate access
4. **Explore Features**: Navigate through role-specific dashboards
5. **Switch Roles**: Logout and try different personas

## 📂 Project Structure

```
club-hospitality-platform/
├── 📁 client/                 # Frontend React application
│   ├── 📁 components/         # Reusable UI components
│   │   ├── 📁 ui/            # Base UI components (shadcn/ui)
│   │   ├── Layout.tsx        # Main layout component
│   │   └── ProtectedRoute.tsx # Route protection
│   ├── 📁 contexts/          # React contexts
│   ├── 📁 data/              # Mock data and constants
│   ├── 📁 hooks/             # Custom React hooks
│   ├── 📁 lib/               # Utility functions
│   ├── 📁 pages/             # Page components
│   ├── 📁 services/          # API service functions
│   ├── 📁 types/             # TypeScript type definitions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # App entry point
│   └── global.css            # Global styles
├── 📁 server/                # Backend Express server
├── 📁 shared/                # Shared types and utilities
├── 📁 public/                # Static assets
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # This file
```

## 🛠️ Development Commands

```bash
# Development server
npm run dev                   # Start dev server at http://localhost:5173

# Building
npm run build                 # Build for production
npm run build:client          # Build client only
npm run build:server          # Build server only

# Code Quality
npm run typecheck             # Type checking
npm run format.fix            # Format code with Prettier
npm test                      # Run tests

# Production
npm start                     # Start production server
```

## 🔧 Technology Stack

### Frontend

- **React 18.3** - Component framework with latest features
- **TypeScript 5.5** - Type-safe JavaScript
- **Vite 6.2** - Fast build tool and dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Shadcn/UI** - High-quality component library
- **Framer Motion 12.6** - Animation library
- **React Router 6.26** - Client-side routing
- **React Query 5.56** - Data fetching and caching
- **Lucide React** - Beautiful icon library

### Backend

- **Node.js 18+** - JavaScript runtime
- **Express 4.18** - Web framework
- **TypeScript** - Type-safe server code
- **Zod 3.23** - Schema validation
- **CORS** - Cross-origin resource sharing

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Vitest** - Testing framework
- **SWC** - Fast TypeScript/JavaScript compiler

## 🎨 Code Standards

### TypeScript Best Practices

- ✅ Strict mode enabled with comprehensive type checking
- ✅ Readonly interfaces for immutable data structures
- ✅ Union types for controlled string literals
- ✅ Generic types for reusable components
- ✅ Proper error handling with typed exceptions

### React Best Practices

- ✅ Functional components with hooks
- ✅ Custom hooks for logic reuse
- ✅ Proper component composition
- ✅ Memoization for performance optimization
- ✅ Accessibility (a11y) compliance

### CSS/Styling Best Practices

- ✅ Tailwind utility classes for consistent design
- ✅ CSS custom properties for theming
- ✅ Responsive design with mobile-first approach
- ✅ Semantic HTML structure
- ✅ Performance-optimized animations

## 🚀 Deployment

### Build for Production

```bash
# Create production build
npm run build

# The build outputs to:
# - client: dist/spa/
# - server: dist/server/
```

### Deployment Options

#### Netlify (Recommended)

```bash
# Build command: npm run build
# Publish directory: dist/spa
# Functions directory: netlify/functions
```

#### Vercel

```bash
# Framework: Vite
# Build command: npm run build:client
# Output directory: dist/spa
```

#### Docker

```bash
# Build Docker image
docker build -t club-platform .

# Run container
docker run -p 3000:3000 club-platform
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🔒 Security Features

- **🛡️ Type Safety**: Complete TypeScript coverage prevents runtime errors
- **🔐 Input Validation**: Zod schemas for all data validation
- **🚪 Route Protection**: Role-based access control
- **🏷️ XSS Prevention**: Sanitized inputs and outputs
- **🔒 CORS Configuration**: Secure cross-origin requests
- **📝 Audit Logging**: Comprehensive activity tracking

## 📈 Performance Optimizations

- **⚡ Code Splitting**: Lazy loading for optimal bundle sizes
- **🗂️ Asset Optimization**: Optimized images and fonts
- **💾 Caching**: React Query for intelligent data caching
- **🔄 Virtualization**: Large list rendering optimization
- **📱 PWA Ready**: Progressive Web App capabilities
- **🎯 Tree Shaking**: Dead code elimination

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Code Quality Guidelines

- Follow TypeScript strict mode
- Write comprehensive tests
- Use semantic commit messages
- Update documentation for new features
- Ensure accessibility compliance

## 📞 Support

- **📧 Email**: support@chirp-platform.com
- **📚 Documentation**: [Platform Docs](https://docs.chirp-platform.com)
- **🐛 Issues**: [GitHub Issues](https://github.com/your-org/club-platform/issues)
- **💬 Community**: [Discord Server](https://discord.gg/chirp-platform)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ by the Chirp Team**

[Website](https://chirp-platform.com) • [Documentation](https://docs.chirp-platform.com) • [Community](https://discord.gg/chirp-platform)

</div>
