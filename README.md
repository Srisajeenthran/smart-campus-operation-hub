<div align="center">
  <img src="frontend/src/assets/CampusOpslogo.svg" alt="Nexus Protocol Logo" width="120" />
  <h1>Nexus Protocol: Smart Campus Operations OS</h1>
  <p><em>A visionary, spatial-computing inspired operations platform for managing enterprise campus facilities, bridging robust IoT-ready backend architecture with extreme glassmorphism aesthetics.</em></p>

  **[⭐ View the Smart Campus Operations Hub Source Code on GitHub](https://github.com/Srisajeenthran/smart-campus-operation-hub)**
  <br/><br/>
  
  [![Spring Boot](https://img.shields.badge/Spring%20Boot-3.4-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)
  [![React](https://img.shields.badge/React-18-blue?logo=react)](https://react.dev)
  [![Tailwind](https://img.shields.badge/Tailwind-CSS-38B2AC?logo=tailwindcss)](https://tailwindcss.com)
  [![Vite](https://img.shields.badge/Vite-Ready-646CFF?logo=vite)](https://vitejs.dev/)
</div>

---

## 🌌 The Visionary Interface
Nexus Protocol abandons traditional static dashboards in favor of a dynamic, spatial environment:
- **Aurora Theme Engine:** Toggles seamlessly between **Dark Aurora** (deep space canvases with neon fuchsia/cyan glowing orbs) and **Light Aurora** (airy, frosted glass panels with electric blue accents) via a premium physics-based sliding switch.
- **Edge-to-Edge Canvas:** We removed confining sidebars, allowing complex data grids and analytics to stretch across the viewport unhindered.
- **Floating Command Architecture:** Global actions are centralized in a hovering top glass panel, while navigation is handled by a responsive, macOS-style bottom dock that scales fluidly on mobile devices down to 320px.
- **Extreme Glassmorphism:** Every surface dynamically blurs the ambient background, bringing unprecedented depth to enterprise operations.

## 🚀 Core Operational Capabilities
- **Strategic Resource Catalogue**: Real-time searchable database of campus halls, technical labs, and IoT equipment.
- **Synchronized Booking Engine**: An automated request-approval pipeline with instantaneous conflict prevention matrixes.
- **Incident Intelligence**: Multi-attachment maintenance reporting equipped with role-based technician assignment and dynamic tracking.
- **Role Orchestration**: Granular, strict separation of duties across **Users**, **Admins**, and **Technicians**.
- **Event-Driven Signal Stream**: Real-time alert notifications mapping updates across the entire ecosystem directly to the user's floating command center.

## 🏗️ High-Performance Architecture
Behind the stunning interface lies a highly resilient, enterprise-grade architecture.

```mermaid
graph TD
    User((Operator))
    subgraph "Frontend Layer (React 18 + Vite)"
        UI[Spatial Glass UI]
        State[Redux State Matrix]
        API_Call[Axios Gateways]
    end
    subgraph "Execution Layer (Java 21 + Spring Boot 3.x)"
        Security[Spring Security + JWT/OAuth2]
        Controller[REST Controllers]
        Service[Business Service Orchestrators]
        Repo[MongoDB Repositories]
    end
    DB[(MongoDB Atlas cluster)]
    GoogleAuth[Google OAuth2 Provider]

    User <--> UI
    UI <--> State
    State <--> API_Call
    API_Call <--> Security
    Security <--> Controller
    Controller <--> Service
    Service <--> Repo
    Repo <--> DB
    Security <--> GoogleAuth
```

## 🛠️ The Technical Stack
- **Execution Environment**: Java 21 + Spring Boot 3.4
- **Persistence Matrix**: MongoDB (Atlas/Local)
- **Interface Layer**: React 18, Vite, Tailwind CSS (Custom Contextual Variables)
- **Security Fabric**: JWT, Spring Security 6, Google OAuth 2.0
- **Validation & QA**: JUnit 5, Mockito, MockMvc
- **API Documentation**: Swagger / OpenAPI 3.0 Integration

## 🏁 Initialization Protocol

### 1️⃣ Launch the Execution Layer (Backend)
1. Configure `.env` using `backend/.env.example` as a blueprint.
2. Initialize the Spring Boot gateway:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

### 2️⃣ Launch the Interface Layer (Frontend)
1. Configure `.env` from `frontend/.env.example`.
2. Compile and mount the React application:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 📜 Official Documentation
- **Technical Blueprint**: [PROJECT_BLUEPRINT.md](docs/PROJECT_BLUEPRINT.md) - Deep dive into database schemas, DTO layers, and API endpoint contracts.
- **Architecture Notes**: [ARCHITECTURE_REPORT.txt](docs/ARCHITECTURE_REPORT.txt) - Analysis of transition states, ticket lifecycles, and role-based access paradigms.
- **Postman Collection**: [ smart_campus_api.postman_collection.json](docs/smart_campus_api.postman_collection.json) - Contains over 40+ structured endpoints for direct API testing.
