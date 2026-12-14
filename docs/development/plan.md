# DevFlow — Development & Learning Plan

> **Building a real product while strengthening engineering skills.**

## 1. Our Mission

DevFlow is not just a software project. It is also a practical engineering journey focused on building a production-oriented developer infrastructure platform while improving software development skills through hands-on implementation.

Our goal is to build a reliable, scalable, maintainable product and strengthen the ability to independently design, implement, test, and optimize complex software systems.

We will prioritize understanding over speed, practical experience over passive learning, and engineering quality over unnecessary complexity.

---

## 2. Our Main Goals

### Product Goals

Build a unified developer infrastructure platform that provides:

- Secure reverse HTTP tunneling.
- API testing and request management.
- Real-time HTTP traffic inspection.
- API monitoring and metrics.
- Personal and team workspaces.
- Local data persistence.

### Engineering Goals

The development process will focus on strengthening the following skills:

**Frontend Engineering**

- Advanced React and TypeScript.
- Feature-Sliced Design (FSD).
- Component architecture and reusable abstractions.
- State management and server-state management.
- API integration and error handling.
- WebSocket and real-time communication.
- Browser APIs and local persistence.
- Performance optimization.
- Unit, integration, and E2E testing.

**Frontend System Design**

- Application architecture.
- Modular and scalable frontend design.
- Data flow and state synchronization.
- Caching strategies.
- Pagination and virtualization.
- Real-time event processing.
- Error boundaries and resilience.
- Security considerations.
- Performance and scalability trade-offs.

**Backend Engineering**

- Learn Go through practical implementation.
- Understand HTTP servers and REST API design.
- Work with PostgreSQL and Redis.
- Understand concurrency and goroutines.
- Implement WebSocket communication.
- Build reverse tunneling infrastructure.
- Learn database design and migrations.
- Understand authentication and authorization.
- Write tests and maintainable backend services.

**Software Engineering Practices**

- Git workflows and meaningful commits.
- Clean code and separation of concerns.
- SOLID principles where appropriate.
- Design patterns and architectural trade-offs.
- Code reviews.
- Debugging and profiling.
- Technical documentation.
- Automated testing and CI/CD.

---

## 3. Development Strategy

We will follow a frontend-first development strategy.

### Phase 1 — Frontend First

The first priority is to regain practical coding fluency and build a solid frontend foundation.

Technology stack:

- React
- TypeScript
- Vite
- pnpm
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Dexie / IndexedDB
- Vitest
- React Testing Library
- Playwright

The frontend will be implemented manually as much as possible.

The focus is not simply to make screens look correct, but to understand the reasoning behind every architectural and implementation decision.

### Phase 2 — Backend with Go

After establishing the frontend architecture and API contracts, we will gradually implement the backend.

Technology stack:

- Go
- PostgreSQL
- Redis
- WebSocket
- Docker

Go will be learned alongside actual development.

Instead of studying every language feature before starting, we will learn concepts when they become necessary for implementing real DevFlow features.

### Phase 3 — Integration

Once the frontend and backend foundations are ready, we will integrate them incrementally.

Areas of focus:

- API integration.
- Authentication.
- Workspace management.
- Tunnel lifecycle.
- WebSocket communication.
- Real-time traffic events.
- Error handling.
- Data synchronization.
- Performance testing.

### Phase 4 — Optimization and Production Readiness

The final stage focuses on improving reliability, performance, security, and maintainability.

Areas of focus:

- Load testing.
- Memory and CPU profiling.
- Database optimization.
- Connection management.
- Backpressure and concurrency limits.
- Security reviews.
- CI/CD.
- Deployment and observability.

---

## 4. Our Learning & Implementation Method

Every feature will follow the same engineering workflow.

### Step 1 — Requirements

Understand what needs to be built.

Questions:

- What problem does this feature solve?
- Who uses it?
- What are the expected behaviors?
- What are the edge cases?
- What are the acceptance criteria?

### Step 2 — Architecture

Design the solution before implementation.

We will consider:

- Component structure.
- Data flow.
- State ownership.
- API contracts.
- Dependencies.
- Error handling.
- Performance implications.

### Step 3 — Independent Implementation

The developer writes the implementation manually.

The assistant should not immediately provide complete solutions.

Instead, the preferred approach is:

1. Explain the task.
2. Provide technical direction.
3. Give hints when needed.
4. Allow independent implementation.
5. Review the submitted code.

Complete code examples should be provided when necessary for understanding a difficult concept or resolving a blocker, not as the default approach.

### Step 4 — Code Review

Review the implementation as a Senior Engineer would.

Review criteria:

- Correctness.
- Readability.
- Type safety.
- Architecture.
- Separation of concerns.
- Reusability.
- Performance.
- Edge cases.
- Maintainability.

### Step 5 — Optimization

Identify opportunities to improve the implementation.

Examples:

- Remove unnecessary re-renders.
- Improve algorithmic complexity.
- Reduce unnecessary network requests.
- Optimize data structures.
- Improve caching.
- Simplify abstractions.

### Step 6 — Testing

Write tests for important functionality.

Depending on the feature:

- Unit tests.
- Component tests.
- Integration tests.
- End-to-end tests.

A feature is not considered complete simply because it works in one manual scenario.

---

## 5. Development Roadmap

EPIC order, numbering, and status are maintained in one place: the [README roadmap](../../README.md#development-roadmap).

This section describes the tasks and learning focus of each EPIC, by name.

### Project Foundation

**Objective:** Establish a clean and maintainable development environment.

Tasks:

- Create GitHub repository.
- Clone repository locally.
- Initialize React + TypeScript + Vite.
- Configure pnpm.
- Configure ESLint.
- Configure Prettier.
- Configure TypeScript.
- Establish FSD structure.
- Set up environment variables.
- Configure basic testing.
- Create initial application shell.
- Establish Git commit conventions.

Learning focus:

- Git and repository management.
- Vite internals and configuration.
- TypeScript configuration.
- FSD principles.
- Tooling and development workflows.

### Frontend Architecture

**Objective:** Build the main frontend application structure.

Tasks:

- Application layout.
- Sidebar and navigation.
- Routing.
- Workspace selector.
- Theme support.
- Reusable UI components.
- Loading, error, and empty states.
- Responsive layout.

Learning focus:

- React composition.
- Component boundaries.
- Routing.
- UI architecture.
- Reusable component design.

### API Workspace

**Objective:** Implement the API client experience.

Tasks:

- Request builder.
- HTTP method selection.
- URL input.
- Query parameters.
- Headers editor.
- Request body editor.
- Response viewer.
- Request collections.
- Environment variables.
- Request history.

Learning focus:

- Fetch API.
- HTTP protocol fundamentals.
- Request lifecycle.
- React Hook Form.
- Zod validation.
- State management.
- Data modeling.

### Tunnel Dashboard

**Objective:** Build the tunnel management interface.

Tasks:

- Tunnel list.
- Tunnel creation interface.
- Tunnel configuration.
- Tunnel status.
- Start and stop actions.
- Connection status indicators.
- Tunnel details.

Learning focus:

- Server state.
- API mutations.
- Optimistic updates.
- Error handling.
- UI state synchronization.

### Traffic Inspector

**Objective:** Build a real-time HTTP traffic inspection interface.

Tasks:

- Traffic list.
- Request details.
- Response details.
- Headers inspection.
- Body inspection.
- Filtering and searching.
- Status code indicators.
- Response time information.
- Virtualized traffic list.

Learning focus:

- WebSocket.
- Event-driven architecture.
- Real-time UI updates.
- Batching.
- Virtualization.
- High-volume data rendering.
- Performance optimization.

### Monitoring Dashboard

**Objective:** Visualize tunnel and API performance.

Tasks:

- Request volume charts.
- Response time charts.
- Status code distribution.
- Error rate.
- Time-series metrics.
- Monitoring overview.

Learning focus:

- Data visualization.
- Aggregation.
- Time-series data.
- Efficient rendering.
- Data transformation.

### Local Persistence

**Objective:** Make important development data available locally.

Tasks:

- IndexedDB integration.
- Dexie configuration.
- Local collections.
- Local environments.
- Request history.
- Cache hydration.
- Local preferences.

Learning focus:

- Browser storage.
- IndexedDB.
- Persistence strategies.
- Cache invalidation.
- Data consistency.

### Backend Foundation

**Objective:** Implement the backend services.

Tasks:

- Go project foundation.
- HTTP server.
- REST API.
- PostgreSQL integration.
- Database migrations.
- Authentication.
- Workspace management.
- Tunnel management.
- Redis integration.
- WebSocket server.

Learning focus:

- Go syntax and idioms.
- Structs and interfaces.
- Error handling.
- Goroutines and channels.
- Context cancellation.
- HTTP middleware.
- Database access.
- Concurrency.

### Tunnel Engine

**Objective:** Implement the core reverse tunneling infrastructure.

Tasks:

- CLI agent.
- Tunnel registration.
- Persistent connection.
- Request forwarding.
- Response forwarding.
- HTTP proxy.
- WebSocket support.
- Connection lifecycle.
- Reconnection.
- Heartbeat.
- Request cancellation.
- Streaming and backpressure.

Learning focus:

- Networking.
- Reverse proxy architecture.
- TCP and HTTP fundamentals.
- WebSocket protocol.
- Distributed systems.
- Concurrent processing.

### Team Collaboration

**Objective:** Support collaborative development workflows.

Tasks:

- Workspace members.
- Invitations.
- Role-based permissions.
- Shared collections.
- Shared environments.
- Workspace settings.

Learning focus:

- Authorization.
- Access control.
- Multi-tenant architecture.
- Data isolation.
- Collaboration workflows.

### Production Readiness

**Objective:** Prepare DevFlow for real-world usage.

Tasks:

- Automated CI/CD.
- Load testing.
- Security review.
- Performance profiling.
- Logging and monitoring.
- Deployment.
- Documentation.
- Reliability improvements.

Learning focus:

- Production engineering.
- Observability.
- Scalability.
- Reliability.
- Infrastructure fundamentals.

---

## 6. Technology Decisions

| Area                    | Selected technology     |
| ----------------------- | ----------------------- |
| Frontend                | React + TypeScript      |
| Build tool              | Vite                    |
| Frontend architecture   | FSD                     |
| Package manager         | pnpm                    |
| Monorepo tooling        | Turborepo               |
| Server state            | TanStack Query          |
| Client state            | Zustand                 |
| Forms                   | React Hook Form         |
| Validation              | Zod                     |
| Local database          | IndexedDB + Dexie       |
| Backend                 | Go                      |
| Primary database        | PostgreSQL              |
| Cache                   | Redis                   |
| Real-time communication | WebSocket               |
| Testing                 | Vitest, RTL, Playwright |
| Infrastructure          | Docker Compose          |

These are the initial technology decisions. Changes should be based on clear technical reasons rather than trends.

---

## 7. Engineering Rules

The following rules guide our development process.

1. Do not introduce unnecessary abstractions.
2. Understand a problem before writing code.
3. Prefer simple, maintainable solutions.
4. Keep components focused on clear responsibilities.
5. Avoid premature optimization.
6. Consider performance from the beginning.
7. Write tests for important business logic.
8. Keep API contracts explicit and consistent.
9. Document important architectural decisions.
10. Review code critically instead of accepting the first working solution.
11. Prefer manual implementation when the goal is to strengthen coding skills.
12. Use AI as a mentor, reviewer, and technical discussion partner rather than a replacement for independent engineering.

---

## 8. Definition of Done

A feature can be considered complete when:

- Requirements are satisfied.
- Implementation follows the agreed architecture.
- TypeScript has no relevant type errors.
- Edge cases are handled.
- Loading, error, and empty states are considered.
- Important functionality has tests.
- No obvious performance regressions are introduced.
- Code review is complete.
- Changes are committed with a meaningful message.

---

## 9. Expected Outcomes

By the end of this journey, we aim to achieve two outcomes.

### Product Outcome

A functional developer infrastructure platform with reverse tunneling, API testing, traffic inspection, monitoring, and collaboration capabilities.

### Engineering Outcome

Practical experience and stronger independent engineering ability in:

- Building complex React applications.
- Designing scalable frontend architecture.
- Making system design decisions.
- Implementing real-time applications.
- Understanding browser and networking fundamentals.
- Building backend services with Go.
- Working with databases and infrastructure.
- Testing, profiling, and optimizing software.
- Taking a feature from requirements to production-ready implementation.

The objective is to develop the judgment and practical skills expected of a Senior-level Software Engineer through consistent engineering practice.

---

## 10. Our Working Agreement

The development process should remain educational and collaborative.

**The developer:**

- Writes the majority of the implementation.
- Explains architectural decisions.
- Attempts solutions independently.
- Asks for hints when blocked.
- Reviews and improves their own code.

**The assistant:**

- Defines tasks and acceptance criteria.
- Explains unfamiliar concepts.
- Helps evaluate architectural decisions.
- Provides hints before complete solutions.
- Performs detailed code reviews.
- Identifies edge cases and potential issues.
- Challenges weak technical decisions with reasoning.

We will move forward incrementally. We will not rush through milestones just to mark them complete.

---

## Final Principle

**Build it. Understand it. Improve it.**

DevFlow should become both a useful developer tool and a practical demonstration of strong software engineering.
