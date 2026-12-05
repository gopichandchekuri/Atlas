# ATLAS

Atlas is an enterprise-style B2C commerce and order-fulfillment platform built with a microservices-oriented architecture, using Spring Boot services, an Angular frontend, event-driven communication and cloud-native deployment on AWS.

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Backend | Java 21, Spring Boot, Spring Data JPA / Hibernate, Maven |
| Frontend | Angular 21, TypeScript, HTML, CSS |
| Database | PostgreSQL, Flyway (schema migrations) |
| Messaging / Caching | Kafka (events), Redis (caching) |
| DevOps | Docker, GitHub Actions (CI/CD) |
| Cloud / IaC | AWS, Terraform |
| API testing | Postman |

## Architecture

Microservices-oriented design: independent business modules exposed through REST APIs, communicating through events, and consumed by an Angular single-page app.

```
Angular 21 (frontend/)
        |  REST /api/v1/...
        v
Spring Boot services (backend/)  ->  PostgreSQL (Flyway migrations)
        |
        v
Kafka events  ->  Notification, Audit, Shipment services
```

### Repository layout

```
atlas/
├── backend/          # Spring Boot services
├── frontend/         # Angular application
├── infrastructure/   # Docker, Terraform, AWS
└── docs/             # Documentation
```

### Backend layers (`com.atlas.backend`)

| Package | Responsibility |
|---------|----------------|
| `controller` | Thin REST controllers |
| `service` / `service.impl` | Business logic |
| `repository` | Spring Data JPA repositories |
| `entity` | JPA entities |
| `dto` | Request / response objects |
| `security` | Authentication and authorization |
| `config` | App configuration (e.g., CORS) |
| `exception` | Global error handling |

### API and roles

- All endpoints live under `/api/v1/...` (for example `/api/v1/categories`).
- Roles: `CUSTOMER`, `ADMIN`, `WAREHOUSE_MANAGER`, `SUPPORT_AGENT`.

## Services

| Service | Status |
|---------|--------|
| Category | Done |
| Product | Done |
| Warehouse | Done |
| Inventory | Done |
| User, Auth, RBAC | Planned |
| Cart, Order | Planned |
| Payment, Shipment | Planned |
| Notification, Audit | Planned |

## Roadmap

1. Core services: Category, Product, Warehouse, Inventory
2. User, Auth and role-based access control
3. Cart, Order, Payment and Shipment
4. Dockerize services and set up CI/CD with GitHub Actions
5. Deploy to AWS with Terraform
6. Event-driven flows with Kafka, caching with Redis

## Getting Started

Prerequisites: Java 21, Maven, Node.js, PostgreSQL.

```bash
# Backend
cd backend
mvn spring-boot:run

# Frontend
cd frontend
npm install
ng serve
```

Create a PostgreSQL database named `atlas` and update the datasource settings in `backend/src/main/resources/application.properties`. Flyway applies the migrations automatically on startup.

## Author

Gopichand Chekuri
