# DevFlow

**Developer Infrastructure Platform**

DevFlow is a developer infrastructure platform designed to simplify local application exposure, API testing, HTTP traffic inspection, and API monitoring through a unified workspace.

The platform combines secure reverse tunneling, API client capabilities, real-time traffic inspection, and monitoring tools in one environment.

---

## Overview

Developers often use multiple tools to expose local applications, test APIs, inspect HTTP requests, and monitor application behavior.

DevFlow aims to bring these workflows together into a single platform.

With DevFlow, developers can:

- Expose locally running applications to the internet through secure HTTPS tunnels.
- Send and manage HTTP requests.
- Inspect incoming and outgoing HTTP traffic in real time.
- Monitor tunnel activity and request metrics.
- Organize API collections and environments.
- Collaborate with other developers through shared workspaces.

## Core Features

### 1. Secure Reverse Tunneling

Expose local development servers through publicly accessible HTTPS URLs.

- Secure tunnel connections.
- Custom tunnel configuration.
- Multiple concurrent tunnels.
- HTTP request forwarding.
- WebSocket support.
- Connection status monitoring.

### 2. API Client

A built-in API testing environment.

- HTTP methods: GET, POST, PUT, PATCH, DELETE.
- Custom headers and query parameters.
- Request body editor.
- Environment variables.
- Request collections.
- Response inspection.
- Request history.

### 3. Real-Time Traffic Inspector

Inspect HTTP traffic passing through active tunnels.

- Live request and response events.
- Headers and body inspection.
- Status codes and response times.
- Request filtering and searching.
- Traffic history.
- Payload size information.

### 4. API Monitoring

Monitor tunnel and API activity.

- Request volume.
- Response time metrics.
- HTTP status code distribution.
- Error rate tracking.
- Time-series charts.
- Tunnel availability and connection status.

### 5. Workspace & Collaboration

Organize development resources for individuals and teams.

- Personal and team workspaces.
- Workspace members.
- Role-based access control.
- Shared API collections.
- Shared environments.

### 6. Local Persistence

Keep essential development data available locally.

- API collections.
- Environment configurations.
- Request history.
- User preferences.
- Cached workspace data.

The initial offline scope focuses on local persistence and cache hydration, not full offline synchronization.

---

## Architecture

DevFlow follows a modular architecture with separate Control Plane and Data Plane responsibilities.

```text
                   ┌──────────────────────┐
                   │     React Web App    │
                   │                      │
                   │ Dashboard            │
                   │ API Client           │
                   │ Traffic Inspector    │
                   │ Monitoring           │
                   └──────────┬───────────┘
                              │
                    REST API / WebSocket
                              │
                   ┌──────────▼───────────┐
                   │     Control Plane    │
                   │                      │
                   │ Authentication       │
                   │ Workspaces           │
                   │ Tunnel Management    │
                   │ Collections          │
                   │ Permissions          │
                   └──────────┬───────────┘
                              │
                         Redis / DB
                              │
                   ┌──────────▼───────────┐
                   │    Tunnel Gateway    │
                   │                      │
                   │ HTTP Proxy           │
                   │ Request Routing      │
                   │ WebSocket Transport  │
                   │ Traffic Events       │
                   └──────────┬───────────┘
                              │
                       Reverse Tunnel
                              │
                   ┌──────────▼───────────┐
                   │      CLI Agent       │
                   │                      │
                   │ Local Connection     │
                   │ Tunnel Connection    │
                   │ HTTP Forwarding      │
                   └──────────┬───────────┘
                              │
                   ┌──────────▼───────────┐
                   │   Local Application  │
                   │   localhost:3000     │
                   └──────────────────────┘
```

### Control Plane

Responsible for managing the platform:

- Authentication and authorization.
- Workspaces and members.
- Tunnel lifecycle management.
- API collections and environments.
- User and workspace settings.

### Data Plane

Responsible for processing actual tunnel traffic:

- Incoming HTTP requests.
- Request routing.
- Persistent tunnel connections.
- Request and response forwarding.
- Traffic event generation.

The Data Plane is separated from the Control Plane to avoid routing high-volume proxy traffic through the normal REST API service.

---

## Technology Stack

### Frontend

| Technology            | Purpose                       |
| --------------------- | ----------------------------- |
| React                 | UI development                |
| TypeScript            | Type safety                   |
| Vite                  | Development and build tooling |
| TanStack Query        | Server state management       |
| Zustand               | Client/UI state               |
| React Hook Form       | Form management               |
| Zod                   | Schema validation             |
| TanStack Table        | Data tables                   |
| TanStack Virtual      | List virtualization           |
| Apache ECharts        | Metrics visualization         |
| Dexie                 | IndexedDB persistence         |
| Monaco Editor         | Request and response editor   |
| Vitest                | Unit testing                  |
| React Testing Library | Component testing             |
| Playwright            | E2E testing                   |
| Tailwind              | Style                         |

### Backend

| Technology | Purpose                    |
| ---------- | -------------------------- |
| Go         | Backend services           |
| PostgreSQL | Primary database           |
| Redis      | Cache and connection state |
| WebSocket  | Real-time communication    |
| HTTP       | REST API                   |
| Docker     | Local infrastructure       |

### Architecture & Tooling

- Feature-Sliced Design (FSD)
- Monorepo
- pnpm
- Turborepo
- GitHub Actions
- Docker Compose

---

## Repository Structure

The repository will evolve into the following structure:

```text
devflow/
├── apps/
│   ├── web/                 # React frontend
│   └── cli/                 # Go CLI agent
│
├── packages/
│   ├── api-client/
│   ├── contracts/
│   ├── domain-types/
│   ├── validation/
│   ├── request-engine/
│   ├── event-engine/
│   ├── storage-engine/
│   ├── connection-manager/
│   ├── ui/
│   └── config/
│
├── services/
│   ├── control-plane/
│   ├── tunnel-gateway/
│   └── worker/
│
├── infrastructure/
│   ├── docker/
│   ├── migrations/
│   └── scripts/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── decisions/
│   └── development/
│
├── docker-compose.yml
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

Frontend and Go modules will be managed independently where appropriate. Turborepo and pnpm will orchestrate JavaScript/TypeScript workspace tasks.

---

## Development Roadmap

Development is divided into incremental milestones, implemented in order.

| EPIC | Name                         | Scope                                           | Status      |
| ---- | ---------------------------- | ----------------------------------------------- | ----------- |
| 0    | Project Foundation           | Git, Vite, React, TypeScript, tooling           | In progress |
| 1    | Frontend Architecture        | FSD, routing, layouts, shared UI                | Planned     |
| 2    | API Workspace                | Request builder, collections, environments      | Planned     |
| 3    | Tunnel Dashboard             | Tunnel management UI                            | Planned     |
| 4    | Traffic Inspector            | Real-time traffic UI, filtering, virtualization | Planned     |
| 5    | Monitoring Dashboard         | Metrics, charts, analytics UI                   | Planned     |
| 6    | Local Persistence            | IndexedDB, Dexie, local data                    | Planned     |
| 7    | Backend Foundation           | Go, PostgreSQL, Redis, REST API                 | Planned     |
| 8    | Tunnel Engine                | Go CLI, gateway, reverse tunneling              | Planned     |
| 9    | Frontend–Backend Integration | API, WebSocket, authentication, synchronization | Planned     |
| 10   | Team Collaboration           | Members, roles, shared resources                | Planned     |
| 11   | Production Readiness         | Testing, security, profiling, deployment        | Planned     |

### Development Strategy

**Stage 1 — Frontend (current)**
React + TypeScript + Vite. UI, architecture, state management, and the API client, traffic inspector, and monitoring interfaces. _(EPIC 0–6)_

**Stage 2 — Backend**
Go + PostgreSQL + Redis. REST API, authentication, workspaces, tunnel gateway, and CLI agent. _(EPIC 7–8)_

**Stage 3 — Integration**
Connecting frontend and backend: WebSocket, real-time events, testing, and optimization. _(EPIC 9–11)_

### Initial Development Priority

The first priority is to establish a strong frontend foundation.

1. Initialize the repository and frontend project.
2. Configure TypeScript, ESLint, and Prettier.
3. Establish the Feature-Sliced Design architecture.
4. Build the application shell and navigation.
5. Implement dashboard UI.
6. Implement API client interfaces.
7. Implement traffic inspector interfaces.
8. Integrate backend services incrementally.

---

## Engineering Principles

DevFlow is being developed with the following principles:

- **Modularity:** Keep business domains and infrastructure responsibilities separated.
- **Type Safety:** Prefer explicit types and validated contracts.
- **Scalability:** Design for concurrent connections and growing traffic volumes.
- **Performance:** Optimize rendering, data processing, and network communication.
- **Security:** Protect tunnel connections, credentials, and workspace data.
- **Testability:** Keep core logic independently testable.
- **Maintainability:** Prefer clear abstractions over unnecessary complexity.

## Commit Conventions

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```text
type(scope): subject
```

| Type       | Use for                                                  |
| ---------- | -------------------------------------------------------- |
| `feat`     | New functionality                                        |
| `fix`      | Bug fix                                                  |
| `refactor` | Code change that keeps behavior the same                 |
| `perf`     | Performance improvement                                  |
| `test`     | Adding or changing tests only                            |
| `docs`     | Documentation only                                       |
| `style`    | Formatting only, no change in code meaning               |
| `build`    | Build system, package manager, or dependencies           |
| `ci`       | CI/CD pipelines                                          |
| `chore`    | Repository maintenance that fits none of the types above |

**Scope** is the app or package the change belongs to, such as `web`. Omit it for repository-wide changes.

**Subject** is written in the imperative mood ("add", not "added"), starts with a lowercase letter, and has no trailing period. Keep the whole first line within 72 characters.

Each commit contains one logical change. If the reason is not obvious from the diff, explain it in the commit body.

```text
feat(web): add application shell
test(web): set up vitest and testing library
build: switch to pnpm workspaces
```

## Development Philosophy

DevFlow is also a practical engineering project.

The frontend will be implemented hands-on, with an emphasis on writing code manually, understanding architectural decisions, and strengthening practical React and TypeScript skills.

The backend will be developed later using Go, learning the language through real implementation rather than isolated exercises.

The goal is not only to build a working product, but also to understand the engineering decisions behind it.

See [docs/development/plan.md](docs/development/plan.md) for the full development and learning plan.

---

## Project Status

Early development — Project Foundation

The architecture and initial technology stack have been selected. Frontend development is the first implementation priority.

---

**DevFlow — One workspace. Better developer workflows.**
