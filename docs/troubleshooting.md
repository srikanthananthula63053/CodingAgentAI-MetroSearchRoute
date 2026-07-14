# Troubleshooting Guide

## Common Issues
### Docker Desktop not running
Start Docker Desktop before running Compose-based services.

### Port conflicts
If ports 3000, 5173, or 5432 are already in use, update the environment configuration or stop the existing service.

### Database connection errors
Verify the PostgreSQL credentials and ensure the container is healthy before starting the backend.

### Frontend cannot reach backend
Confirm that the frontend API base URL points to the backend service URL and port.

### Swagger not loading
Confirm that the NestJS Swagger module is enabled and the app is running.

## Debugging Tips
- Review container logs with docker compose logs
- Check environment variable values
- Use the backend console output for validation errors
- Confirm that the database schema has been initialized correctly
