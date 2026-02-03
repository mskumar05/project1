# NestJS Waitlist Module with Apollo GraphQL

A production-ready NestJS module implementing a waitlist feature with Apollo GraphQL, complete with email validation, error handling, and proper architectural patterns.

## Features

- GraphQL API with Apollo Server
- Email validation using class-validator
- In-memory storage (no database required)
- Proper NestJS architecture (Modules, Resolvers, Services, DTOs)
- Comprehensive error handling
- Clean GraphQL schema with auto-generation

## Project Structure

```
src/
├── waitlist/
│   ├── dto/
│   │   ├── add-to-waitlist.input.ts      # Input DTO with email validation
│   │   └── get-waitlist-status.input.ts  # Status query input DTO
│   ├── entities/
│   │   ├── waitlist-entry.entity.ts      # GraphQL object type for entries
│   │   └── waitlist-status.entity.ts     # GraphQL object type for status
│   ├── waitlist.service.ts               # Business logic with in-memory storage
│   ├── waitlist.resolver.ts              # GraphQL resolver (queries/mutations)
│   └── waitlist.module.ts                # NestJS module configuration
├── app.module.ts                          # Root module with GraphQL config
└── main.ts                                # Application bootstrap
```

## Installation

Install dependencies:

```bash
npm install
```

## Running the Application

Development mode:

```bash
npm run start:dev
```

The GraphQL Playground will be available at: `http://localhost:3000/graphql`

## GraphQL API

### Mutations

#### addToWaitlist

Add an email to the waitlist.

```graphql
mutation {
  addToWaitlist(input: { email: "user@example.com" }) {
    id
    email
    registeredAt
  }
}
```

**Validation:**
- Email format validation using regex
- Checks for duplicate emails
- Returns `ConflictException` if email already exists

**Error Response Example:**
```json
{
  "errors": [
    {
      "message": "Email 'user@example.com' is already registered in the waitlist",
      "code": "CONFLICT"
    }
  ]
}
```

### Queries

#### getWaitlistStatus

Check if an email is registered and get their position.

```graphql
query {
  getWaitlistStatus(input: { email: "user@example.com" }) {
    email
    isRegistered
    registeredAt
    position
  }
}
```

**Response when registered:**
```json
{
  "data": {
    "getWaitlistStatus": {
      "email": "user@example.com",
      "isRegistered": true,
      "registeredAt": "2024-01-15T10:30:00.000Z",
      "position": 1
    }
  }
}
```

**Response when not registered:**
```json
{
  "data": {
    "getWaitlistStatus": {
      "email": "user@example.com",
      "isRegistered": false,
      "registeredAt": null,
      "position": null
    }
  }
}
```

#### getAllWaitlistEntries (Bonus)

Get all waitlist entries sorted by registration time.

```graphql
query {
  getAllWaitlistEntries {
    id
    email
    registeredAt
  }
}
```

#### getWaitlistCount (Bonus)

Get the total number of waitlist entries.

```graphql
query {
  getWaitlistCount
}
```

## Architecture Highlights

### Validation Layer

Email validation is handled at the DTO level using `class-validator`:

- `@IsEmail()`: Validates email format
- `@IsNotEmpty()`: Ensures the field is not empty
- Automatic validation via `ValidationPipe` in main.ts

### Service Layer

[waitlist.service.ts](src/waitlist/waitlist.service.ts) implements:

- In-memory storage using `Map<string, WaitlistEntry>`
- Email normalization (lowercase, trimmed)
- Duplicate detection
- Position calculation based on registration order
- Proper exception throwing for error cases

### Resolver Layer

[waitlist.resolver.ts](src/waitlist/waitlist.resolver.ts) handles:

- GraphQL mutation and query definitions
- Input validation via DTOs
- Delegation to service layer
- Clean separation of concerns

### Error Handling

Custom GraphQL error formatting in [app.module.ts](src/app.module.ts#L15-L21):

- `ConflictException` for duplicate emails
- Validation errors for invalid email formats
- Structured error responses with codes and paths

## Key Implementation Details

1. **Email Normalization**: All emails are converted to lowercase and trimmed to prevent duplicates with different casing

2. **Position Tracking**: Position is calculated dynamically based on registration timestamp, ensuring accurate ordering

3. **Type Safety**: Full TypeScript support with GraphQL code-first approach

4. **Auto-generated Schema**: GraphQL schema is automatically generated at `src/schema.gql`

5. **Validation**: Input validation happens before reaching the resolver using NestJS pipes

## Testing the API

Example workflow using GraphQL Playground:

1. Add first user:
```graphql
mutation {
  addToWaitlist(input: { email: "alice@example.com" }) {
    id
    email
    registeredAt
  }
}
```

2. Try adding duplicate (should fail):
```graphql
mutation {
  addToWaitlist(input: { email: "alice@example.com" }) {
    id
  }
}
```

3. Check status:
```graphql
query {
  getWaitlistStatus(input: { email: "alice@example.com" }) {
    email
    isRegistered
    position
  }
}
```

4. Try invalid email (should fail):
```graphql
mutation {
  addToWaitlist(input: { email: "not-an-email" }) {
    id
  }
}
```

## Requirements Met

- GraphQL mutation `addToWaitlist(email: String!)`
- GraphQL query `getWaitlistStatus(email: String!)`
- Email validation using class-validator with regex
- Service checks for duplicate emails
- In-memory storage (Map data structure)
- Proper GraphQL error handling
- Clean NestJS architecture with separation of concerns
- DTOs for input validation
- Entity types for GraphQL schema
- Module-based organization

## Future Enhancements

If extending beyond the scope:

- Add database persistence (TypeORM, Prisma)
- Add pagination for getAllWaitlistEntries
- Add email notification service
- Add admin mutations (remove from waitlist)
- Add rate limiting
- Add authentication/authorization
- Add comprehensive unit and e2e tests
