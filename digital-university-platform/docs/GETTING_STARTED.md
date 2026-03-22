# Digital University Platform - Getting Started Guide

## Quick Start

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js** >= 20.0.0
- **npm** >= 10.0.0
- **Docker** & **Docker Compose** (optional, for local services)

### 2. Installation

```bash
# Navigate to project root
cd digital-university-platform

# Install all dependencies
npm install
```

### 3. Start Development

```bash
# Option A: Start all three portals simultaneously
npm run dev

# Option B: Start individual portals
npm run dev:student    # Student Portal (http://localhost:3001)
npm run dev:teacher    # Teacher Portal (http://localhost:3002)
npm run dev:admin      # Admin Portal (http://localhost:3003)
```

### 4. Start Infrastructure Services (Optional)

```bash
# Start PostgreSQL, Redis, and monitoring tools
npm run docker:up

# Access services:
# - PostgreSQL: localhost:5432
# - Redis: localhost:6379
# - Prometheus: http://localhost:9090
# - Grafana: http://localhost:3001 (admin/admin)
```

## Project Structure

```
digital-university-platform/
├── apps/
│   ├── student-portal/     # React app for students
│   ├── teacher-portal/     # React app for teachers
│   └── admin-portal/       # React app for administration
├── packages/
│   ├── ui-components/      # Shared UI component library
│   └── shared-utils/       # Shared utilities and types
├── infrastructure/
│   ├── docker/             # Docker configurations
│   ├── kubernetes/         # K8s deployment files
│   └── monitoring/         # Prometheus & Grafana configs
└── docs/                   # Documentation
```

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **React Router v6** - Routing
- **TanStack Query** - Data fetching
- **Zustand** - State management

### Infrastructure
- **PostgreSQL** - Database
- **Redis** - Caching
- **Prometheus + Grafana** - Monitoring

## Available Scripts

```bash
# Development
npm run dev              # Start all portals
npm run dev:student      # Student portal only
npm run dev:teacher      # Teacher portal only
npm run dev:admin        # Admin portal only

# Build
npm run build            # Build all applications

# Quality
npm run lint             # Run ESLint
npm run test             # Run tests

# Infrastructure
npm run docker:up        # Start Docker services
npm run docker:down      # Stop Docker services
```

## Next Steps

1. **Set up backend API**: Create or connect your backend service
2. **Configure environment variables**: Add `.env` files to each app
3. **Customize UI**: Modify components in `packages/ui-components`
4. **Add features**: Implement specific university requirements

## Documentation

- [Architecture Overview](./ARCHITECTURE.md)
- [API Integration Guide](./docs/api-integration.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing Guidelines](./docs/CONTRIBUTING.md)

## Support

For questions or issues, please refer to the documentation or contact the development team.
