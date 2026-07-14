# Setup Guide

## Prerequisites
Install the following tools in VS Code:
- Node.js 20+
- npm
- Docker Desktop
- Git

## 1. Create the Workspace Structure
Open the project folder in VS Code and create the base folders:

```powershell
mkdir frontend backend docs
```

## 2. Initialize the Frontend
```powershell
cd frontend
npm create vite@latest . -- --template react-ts
npm install
npm install axios react-router-dom
```

## 3. Initialize the Backend
```powershell
cd ../backend
npm i -g @nestjs/cli
nest new . --package-manager npm
npm install @nestjs/swagger class-validator class-transformer @nestjs/config typeorm pg
```

## 4. Configure PostgreSQL with Docker
Ensure Docker Desktop is running, then create a Compose file with a PostgreSQL service.

## 5. Install Supporting Dependencies
For local development, install:
```powershell
npm install --save-dev @types/node
```

## 6. Configure Swagger
Enable Swagger in the NestJS bootstrap file and annotate controllers and DTOs.

## 7. Run the Services
```powershell
docker compose up -d postgres
cd backend
npm run start:dev
```

In a second terminal:
```powershell
cd frontend
npm run dev
```

## 8. Access the App
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Swagger: http://localhost:3000/docs
