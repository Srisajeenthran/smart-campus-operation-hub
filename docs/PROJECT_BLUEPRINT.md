# NEXUS PROTOCOL — Project Blueprint
*(Formerly Smart Campus Operations Hub)*

## A. High-Level Operations Summary
**Nexus Protocol** is a next-generation centralized university operations platform designed to orchestrate complex campus logistics within a spatial, highly immersive digital environment. It seamlessly manages:
- **Facilities & Assets Matrix**: Searchable, status-aware catalogue for lecture halls, laboratories, server rooms, and technical equipment.
- **Booking Governance**: Precision booking engine featuring timeline conflict prevention and strict hierarchical approval workflows.
- **Incident Intelligence**: High-priority ticketing pipelines enforcing safe multi-attachment uploads (≤3 images), real-time technician delegation, and cross-team commentary constraints.
- **Signal Streams**: An event-driven notifications subsystem delivering critical operations updates to individual users.
- **Zero-Trust Identity Architecture**: Integrated Google OAuth2 acting alongside strict Role-Based Access Control (RBAC) categorizing actors into `USER`, `ADMIN`, and `TECHNICIAN`.

Beneath the visionary UI, the system leverages a professional layered architecture utilizing precise Data Transfer Objects (DTOs), Jakarta Validation, global exception interceptors, structured API normalization, and environment-based staging.

---

## B. Core Functional Modules
- **Module A – Resource Governance**
  - CRUD operations strictly gatekept by `ADMIN` roles. Complex specification-based scaling/filtering allows `USER` roles to query active infrastructure instantaneously.
- **Module B – Synchronization Engine (Bookings)**
  - State transitions (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`) evaluated by algorithms preventing chronological and capacity conflicts during the reservation phase.
- **Module C – Technical Execution (Tickets)**
  - Incident lifecycles (`OPEN` → `IN_PROGRESS` → `RESOLVED` → `CLOSED`/`REJECTED`) allowing `ADMIN` oversight and localized `TECHNICIAN` progression.
- **Module D – Telemetry (Notifications)**
  - Dedicated inbox tracking operational milestones with real-time "ping" metrics and acknowledgment capabilities.
- **Module E – Security & Gateway**
  - Persistent user states, OAuth2 interception, synchronized stateless session mapping, and frontend architectural route guards.

---

## C. The Execution Layer (Backend Architecture)
### Architectural Philosophy
- **Spring Boot 3.4 REST API** strictly adhering to the **Layered DTO Pattern**.
- **Controllers**: Stripped of logic, acting purely as REST gateways.
- **Services**: Heavy execution contexts handling collision checks, state machine transitions, and permission validations.
- **Repositories**: JPA bindings and dynamic JPA Specifications routing directly to the MongoDB collections.
- **Mapping Fabric**: MapStruct automatically handles high-speed mapping between internal Entities and external DTOs.
- **Interceptors**: `@ControllerAdvice` guarantees that every error—from bad validation to concurrent modifications—yields a mathematically identical, predictable JSON Error signature.

### Package Mapping
`com.smartcampus`
- `config` / `controller` / `dto` / `entity` / `enums` / `exception`
- `mapper` / `repository` / `security` / `service` / `specification` / `util`

---

## D. The Interface Layer (React Spatial Frontend)
### Design Aesthetics & Technology
- **React 18 + Vite** orchestrating high-fidelity virtual DOM updates.
- **Aurora Theme Engine**: Employs raw CSS variable manipulation to bridge a unified `app.css` stylesheet, offering the **Light Aurora** (airy frosted glass) and **Dark Aurora** (deep space neon) experiences natively.
- **Edge-to-Edge Navigation**: Overhauled from a legacy static sidebar to a macOS-inspired floating command header and dynamic bottom navigational dock. Components automatically scale depending on viewport (handling anything from ultra-wide down to 320px).
- **Glassmorphism**: Tailwind utility classes injected with `backdrop-blur-[40px]` ensure every surface behaves as contextual frosted glass, hovering above moving CSS background gradients.
- **State Telemetry**: Axios interceptors communicate globally with Redux Toolkits to ensure auth tokens remain valid without breaking the user experience.

---

## E. Persistence Matrix
### Core Database Properties
- **MongoDB Atlas** utilized for flexible document clustering.
- State properties enforced via hardened Strings mapped internally to Application Enums to guarantee referential stability.

### Strategic Indices for Performance
- **Resource Matrix**: `(type, status, capacity, building)`
- **Chronological Sync**: `(resource_id, booking_date, start_time, end_time)` + `status`
- **Execution Pipeline**: `(status, priority, created_at)` + `assigned technician`

---

## F. Security Subsystem
### Zero-Trust OAuth Pipeline
- The client initiates an OAuth handshake. The Spring Boot backend securely intercepts the provider callback, extracting highly verified identity signatures (`email`, `avatar_url`, `subject`).
- The user is evaluated against internal identity tables. If unknown, they are persisted and locked into the default `USER` role.
- Security configurations strictly mandate endpoint protection paths (e.g., `/api/v1/admin/**`), terminating unauthorized requests at the filter chain before touching the servlet.

### The Role Hierarchy
- **USER:** View global catalogue, initialize infrastructure requests, create technical tickets.
- **ADMIN:** Total governance over resource creation, workflow approvals/rejections, and assignment of tickets to operational teams.
- **TECHNICIAN:** View assigned localized tasks, update ticket statuses sequentially, and write structural resolution logs.

---

## G. Team Deployment Strategies
The orchestration of Nexus Protocol was split into 4 core specialties:
- **Sector 1**: Resource entity modeling and spec-based controllers.
- **Sector 2**: Complex conflict algorithms for Booking overlaps.
- **Sector 3**: IO file management, multipart handlers, and Ticket lifecycles.
- **Sector 4**: Core security architectures, OAuth logic, UI shell configurations, and RBAC matrix.
