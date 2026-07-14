# Docker Setup

## Overview
Docker Compose will be used to run the local database and application services in a consistent environment.

## Planned Services
- postgres: database container
- backend: NestJS API container
- frontend: Vite React UI container

## Suggested Files
- docker-compose.yml
- backend/Dockerfile
- frontend/Dockerfile
- .env
- .env.example

## Local Development Workflow
1. Start PostgreSQL with Docker Compose.
2. Start the backend service.
3. Start the frontend service.
4. Access the running app through localhost.

## Notes
Container configuration should support environment-based settings for database host, port, username, password, and app ports.
