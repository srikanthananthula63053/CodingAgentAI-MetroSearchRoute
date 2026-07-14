# API Documentation Plan

## Swagger / OpenAPI Strategy
Swagger will be enabled in NestJS using the Swagger module. The API documentation will be served from a dedicated docs endpoint.

## Planned Documentation Goals
- Document all controllers and endpoints
- Explain request and response payloads
- Describe query parameters such as origin, destination, and route mode
- Keep examples aligned with the actual implementation

## Proposed Endpoints
### Stations
- GET /api/v1/metro/stations
- GET /api/v1/metro/stations/:id

### Lines
- GET /api/v1/metro/lines

### Routes
- GET /api/v1/metro/routes/search
- GET /api/v1/metro/routes/:id

## DTO and Validation Plan
- Use class-validator for request validation
- Use class-transformer for payload transformation
- Return consistent error responses for invalid input

## Documentation Workflow
- Add Swagger decorators to each controller and DTO
- Update docs whenever endpoints change
- Validate the generated OpenAPI spec regularly during development
