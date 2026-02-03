# Quick Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run start:dev
   ```

3. Open GraphQL Playground:
   ```
   http://localhost:3000/graphql
   ```

4. Try the example queries from [example-queries.graphql](example-queries.graphql)

## Quick Test

Copy and paste this into the GraphQL Playground:

```graphql
# Add a user to waitlist
mutation {
  addToWaitlist(input: { email: "test@example.com" }) {
    id
    email
    registeredAt
  }
}

# Check their status
query {
  getWaitlistStatus(input: { email: "test@example.com" }) {
    email
    isRegistered
    position
  }
}
```

## Expected Behavior

### Valid Email
Input: `user@example.com`
- First submission: Success - Returns entry with ID and timestamp
- Second submission: Error - "Email already registered"

### Invalid Email
Input: `not-an-email`
- Error: "Invalid email format"

### Status Check
- Registered email: Returns `isRegistered: true` with position
- Unregistered email: Returns `isRegistered: false` with null values

## Architecture Overview

```
Request Flow:
1. GraphQL Request → Resolver
2. Resolver → Validates Input DTO (class-validator)
3. Resolver → Calls Service Method
4. Service → Checks In-Memory Storage (Map)
5. Service → Returns Result or Throws Exception
6. Resolver → Returns GraphQL Response
7. Error Handler → Formats Errors (if any)
```

## File Responsibilities

- **DTOs** ([dto/](src/waitlist/dto/)): Input validation with decorators
- **Entities** ([entities/](src/waitlist/entities/)): GraphQL object type definitions
- **Service** ([waitlist.service.ts](src/waitlist/waitlist.service.ts)): Business logic and data storage
- **Resolver** ([waitlist.resolver.ts](src/waitlist/waitlist.resolver.ts)): GraphQL API endpoints
- **Module** ([waitlist.module.ts](src/waitlist/waitlist.module.ts)): Dependency injection configuration

## Troubleshooting

**Port already in use:**
```bash
# Change port in src/main.ts or set environment variable
PORT=3001 npm run start:dev
```

**TypeScript errors:**
```bash
# Rebuild
npm run build
```

## Next Steps

- Review [README.md](README.md) for detailed documentation
- Explore [example-queries.graphql](example-queries.graphql) for all available operations
- Check the auto-generated schema at `src/schema.gql` after first run
