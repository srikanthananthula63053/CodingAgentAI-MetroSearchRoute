# Folder Structure

## Proposed Structure
```text
metroSearchRoute/
  docs/
    overview.md
    implementation-plan.md
    setup-guide.md
    folder-structure.md
    api-documentation.md
    database-design.md
    development-progress.md
    docker-setup.md
    deployment-guide.md
    troubleshooting.md
    future-enhancements.md

  frontend/
    public/
    src/
      app/
      components/
      pages/
      services/
      hooks/
      types/
      utils/
      styles/
      constants/
      tests/

  backend/
    src/
      main.ts
      app.module.ts
      config/
      common/
        filters/
        interceptors/
        pipes/
        dto/
      modules/
        metro/
          controllers/
          services/
          entities/
          dto/
          repositories/
          tests/
      shared/
    test/
    docs/

  docker-compose.yml
  .env
  .env.example
```

## Notes
The frontend will focus on UI components and API integration. The backend will host domain modules and route-processing logic. Documentation will stay in the docs folder to keep the implementation organized.
