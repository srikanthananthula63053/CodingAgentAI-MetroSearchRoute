# Deployment Guide

## Local Deployment
Use Docker Compose for local development. This provides a repeatable environment for the frontend, backend, and PostgreSQL database.

## Production Deployment Considerations
A production deployment should use:
- A managed PostgreSQL service
- Container hosting for frontend and backend
- Environment-specific configuration files
- Logging and health monitoring

## Suggested Targets
- Azure App Service
- AWS ECS
- DigitalOcean App Platform

## Checklist
- Configure production environment variables
- Set secure database credentials
- Enable health checks
- Use production build commands for frontend and backend
- Review Swagger exposure in production
