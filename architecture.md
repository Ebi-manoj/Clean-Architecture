# CLEAN ARCHITECTURE

### Folder structure

```
app/
src/
    domain/ # Core business (independent of everything)
       entities/ # Business models
       repositories/ # Repository interfaces (contracts)
       value-objects/ # Domain-specific value objects (if needed)

    application/           # Use-cases layer
      use-cases/           # Application-specific business logic
      services/            # Application services, orchestrating use-cases
      dto/                 # Request/response DTOs (optional)

    infrastructure/        # Actual implementations
      database/            # DB models, ORM (Prisma, Sequelize, etc.)
      repositories/        # Repository implementations
      http/                # Express/Fastify controllers
      config/              # Environment configs
      logger/              # Logger impl
      external-services/   # Third-party API integrations

    interfaces/ (or adapters/)  # API-facing layer
      rest/                # REST controllers + routes
      graphql/             # (if using GraphQL)
      cli/                 # CLI commands
      presenters/          # Format data for response

bin/ # App entrypoint (start scripts)
dist/ # Compiled build
.env
package.json
tsconfig.json

```

### Data Flow in Clean Architecture

1. Request comes to Express route → /login

2. Route calls controller → user-controller.login()

3. Controller calls use case → login-user.ts

4. Use case depends only on UserRepository interface

5. UserRepository is implemented in infrastructure (Mongo) → user-repository.ts

6. Use case returns a result (success/failure)

7. Controller sends HTTP response
