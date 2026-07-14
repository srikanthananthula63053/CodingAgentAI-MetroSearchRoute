# Project Overview

## Purpose
This project will deliver a full-stack Metro Route Search Application focused exclusively on route search functionality. The app will allow users to search metro routes between stations, view route details, and understand transfer requirements without authentication features.

## Goals
- Build a modular React + Vite frontend for interactive route search.
- Build a NestJS backend that exposes clean REST APIs.
- Store metro network data in PostgreSQL.
- Document APIs with Swagger.
- Run the stack locally with Docker Compose.

## Scope
Included:
- Station and line browsing
- Route search between two stations
- Route summary with transfer count and estimated travel time
- Validation and friendly error handling
- Dockerized local development environment

Excluded:
- Sign-in or sign-up
- User profiles or saved searches
- Payment or booking flows

## Architecture Summary
- Frontend: React, Vite, TypeScript
- Backend: NestJS, TypeScript
- Database: PostgreSQL
- API Docs: Swagger / OpenAPI
- Containerization: Docker Compose

## Success Criteria
- The app can search routes reliably across a seeded metro network.
- The API is documented and testable through Swagger.
- The project can be started from a single Docker Compose workflow.
- Documentation remains current as the app evolves.
