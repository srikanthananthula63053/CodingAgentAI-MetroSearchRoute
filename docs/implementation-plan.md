# Implementation Plan

## 1. Overall Architecture
The application will follow a three-tier structure:
- Frontend: React + Vite + TypeScript for the user interface
- Backend: NestJS + TypeScript for route logic and API layer
- Database: PostgreSQL for metro network data

Communication will occur through a REST API with JSON payloads. Swagger will expose the API contract for developers and testers.

## 2. Feature Scope
Planned features:
- Search for a route between two stations
- Display route steps, line changes, and transfer count
- Show estimated travel time and summary information
- Provide actionable error states for invalid or unreachable searches
- Present station and line data clearly in the UI

## 3. Folder Structure
- frontend/ for the Vite app
- backend/ for the NestJS app
- docs/ for project documentation
- docker-compose.yml and environment files for local infrastructure

## 4. Database Design Approach
The database will contain entities for:
- Line
- Station
- Connection
- Route
- RouteStop

These entities will be linked so route calculations can be executed from persisted network data.

## 5. API Design
Base path:
- /api/v1

Planned endpoints:
- GET /api/v1/metro/stations
- GET /api/v1/metro/stations/:id
- GET /api/v1/metro/lines
- GET /api/v1/metro/routes/search
- GET /api/v1/metro/routes/:id

## 6. Development Phases
### Phase 1: Project Setup
- Create workspace structure
- Initialize frontend and backend projects
- Add documentation files
- Configure TypeScript and tooling

### Phase 2: Backend Foundation
- Configure NestJS modules and environment variables
- Add validation, Swagger, and exception handling
- Set up PostgreSQL connection and database schema
- Implement route search logic

### Phase 3: Frontend Foundation
- Create search form and route result display
- Connect frontend to backend endpoints
- Add loading, empty, and error states

### Phase 4: Containerization
- Add Dockerfiles for frontend and backend
- Add Docker Compose for PostgreSQL and app services
- Create environment templates

### Phase 5: Testing and Hardening
- Add backend and frontend tests
- Verify route edge cases and error handling
- Improve UI responsiveness and API reliability

### Phase 6: Documentation and Release Prep
- Finalize Swagger docs, setup guide, and deployment notes
- Prepare production-ready configuration and deployment checklist

## 7. Docker and Compose Plan
Planned services:
- postgres
- backend
- frontend

## 8. Testing Strategy
- Backend: Jest and Supertest
- Frontend: Vitest and React Testing Library

## 9. Deployment Strategy
Start with Docker Compose for local development. Production deployment can later move to a container platform with a managed PostgreSQL service.

## 10. Standards and Best Practices
- Keep modules small and domain-focused
- Use strict TypeScript and shared DTOs where appropriate
- Maintain consistent naming and formatting
- Keep documentation current with implementation changes
- Avoid authentication features unless explicitly requested later

## Approval Checkpoint
This plan is proposed for review. No application code will be written until it is approved.
