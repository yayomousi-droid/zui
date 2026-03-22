# Digital University Platform

A modern, scalable web application stack for digital university services serving students, teachers, and administration.

## 🏗️ Architecture

This is a **monorepo** built with modern best practices:

- **Package Manager**: npm workspaces
- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + custom components
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Validation**: Zod
- **Testing**: Vitest

## 📁 Project Structure

```
digital-university-platform/
├── apps/
│   ├── student-portal/     # Student-facing application
│   ├── teacher-portal/     # Teacher-facing application
│   └── admin-portal/       # Administration/direction platform
├── packages/
│   ├── ui-components/      # Shared UI component library
│   └── shared-utils/       # Shared utilities and types
├── infrastructure/
│   ├── docker/             # Docker configurations
│   ├── kubernetes/         # K8s deployment manifests
│   └── monitoring/         # Observability setup
└── docs/                   # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0
- Docker & Docker Compose (for local development with services)

### Installation

```bash
# Install all dependencies
npm install

# Start all portals in development mode
npm run dev

# Or start individual portals
npm run dev:student
npm run dev:teacher
npm run dev:admin
```

### Development Commands

```bash
# Run all development servers
npm run dev

# Build all applications
npm run build

# Run linter
npm run lint

# Run tests
npm run test

# Start infrastructure services (PostgreSQL, Redis, etc.)
npm run docker:up

# Stop infrastructure services
npm run docker:down
```

## 🎯 Portals

### Student Portal (`apps/student-portal`)
- Course enrollment
- Grade viewing
- Assignment submission
- Schedule management
- Communication with teachers

### Teacher Portal (`apps/teacher-portal`)
- Course management
- Grade entry
- Assignment creation and review
- Student progress tracking
- Attendance management

### Admin Portal (`apps/admin-portal`)
- User management (students, teachers)
- Course catalog management
- Academic calendar
- Reporting and analytics
- System configuration

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library with concurrent features
- **TypeScript** - Type safety across the codebase
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible, unstyled components
- **Lucide React** - Beautiful icons
- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management
- **React Router v6** - Client-side routing
- **Axios** - HTTP client

### Shared Packages
- **@dup/ui-components** - Reusable UI components
- **@dup/shared-utils** - Utilities, types, and validation schemas

### Infrastructure
- **Docker** - Containerization
- **Kubernetes** - Orchestration (production)
- **PostgreSQL** - Primary database
- **Redis** - Caching and sessions
- **Prometheus + Grafana** - Monitoring and observability

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Input validation with Zod
- CORS protection
- HTTPS enforcement
- Security headers

## 📊 API Integration

The platform is designed to work with a backend API. Configure the API endpoint:

```bash
# In each app's .env file
VITE_API_URL=http://localhost:3000/api
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch
```

## 📦 Deployment

### Development
```bash
npm run docker:up  # Start local services
npm run dev        # Start dev servers
```

### Production
```bash
npm run build      # Build all applications
# Deploy to Kubernetes cluster
kubectl apply -f infrastructure/kubernetes/
```

## 📝 License

MIT

## 👥 Contributing

See our contributing guidelines in `docs/CONTRIBUTING.md`.
