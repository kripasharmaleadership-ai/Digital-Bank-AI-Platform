# Digital Bank AI Platform

Digital Bank AI Platform is an enterprise-style monorepo scaffold for a technical book on machine learning engineering in banking. The repository is intentionally structured first: the focus is on clear module boundaries, predictable deployment surfaces, and room for chapter-by-chapter growth.

## What This Repository Is For

The goal is to provide a clean foundation for a platform that will eventually support customer intelligence, credit intelligence, fraud intelligence, and shared ML platform capabilities without requiring major redesigns later.

## Architecture

The current scaffold is organized around these layers:

- `frontend/` for the dashboard shell and learner-facing UI
- `backend/` for FastAPI routes, service boundaries, domain objects, and ML contracts
- `ml/` for chapter-oriented datasets, experiments, notebooks, and pipelines
- `infrastructure/` for Docker, Kubernetes, and monitoring scaffolding
- `docs/` for architecture notes and ADRs

```mermaid
flowchart LR
    UI[Frontend Dashboard] --> API[Backend API Layer]
    API --> DOMAIN[Domain and Service Boundaries]
    DOMAIN --> ML[ML Platform Contracts]
    ML --> REGISTRY[Model Registry and Serving Hooks]
```

```mermaid
flowchart LR
    DATA[Data] --> FEATURES[Feature Pipeline]
    FEATURES --> TRAIN[Training]
    TRAIN --> REGISTRY[Registry]
    REGISTRY --> SERVE[Serving]
    SERVE --> MON[Monitoring]
    MON --> RETRAIN[Retraining]
```

## Backend Module Boundaries

The backend is organized to make the major business areas explicit:

- Customer Intelligence
- Credit Intelligence
- Fraud Intelligence
- ML Platform

Each area has a clear route layer, service layer, and placeholder domain/repository structure so future chapters can swap in real behavior while preserving the public API shape.

## Repository Structure

- `backend/app/api/` versioned routes and health endpoints
- `backend/app/core/` configuration, logging, and error handling
- `backend/app/modules/` enterprise-style feature boundaries for banking domains
- `backend/app/ml/` model contracts, feature pipeline hooks, registry, and monitoring
- `backend/tests/` backend test scaffold
- `frontend/src/app/` application shell, router, and providers (including the toast provider)
- `frontend/src/components/` reusable shell, navigation, and common UI pieces, plus `charts/` (gauges, sparklines, tornado chart, confusion matrix, threshold slider) and `icons/` (inline SVG icon set)
- `frontend/src/domains/` Customer, Credit, Fraud, ML Operations, and System screens
- `frontend/src/services/api/` typed API layer with mock-backed responses
- `frontend/src/mocks/` synthetic banking data for the UI
- `ml/` notebooks, datasets, experiments, and pipeline folders
- `infrastructure/` Docker, Kubernetes, and monitoring manifests
- `docs/` architecture and ADR documentation

## Book-Friendly Principles

- Keep abstractions simple and visible
- Prefer layered modules over premature microservices
- Keep placeholder implementations clearly labeled
- Avoid hidden magic and unnecessary frameworks
- Make each chapter’s additions easy to trace in the file tree

## Frontend Layout

The unified frontend is organized as a single banking workspace with:

- a persistent app shell with an icon-based module sidebar and a top bar with working notification/profile menus
- nested navigation groups
- route-based domain pages
- a small design-token system (spacing, type, radius, shadow, motion) layered on the existing color/accent tokens
- shared interactive components: radial gauges, sparklines, a tornado chart, a confusion-matrix heatmap, an interactive threshold slider, a sortable/filterable data table, toasts, dropdowns, and a confirmation dialog
- mock-backed API services that can later point to the FastAPI backend

The frontend only covers the banking product. There are no healthcare modules in this repository.

## Future Module Areas

- Customer Intelligence: Customer 360, Churn Prediction, Customer Segmentation
- Credit Intelligence: Credit Risk Prediction, Risk Scoring, Explainability
- Fraud Intelligence: Fraud Detection, Threshold Optimization, Evaluation, Debugging
- ML Platform: Feature Pipeline, Experiment Tracking, Model Registry, Prediction API, Monitoring, Retraining, CI/CD

## Developer Commands

- `make setup`
- `make backend`
- `make frontend`
- `make test`
- `make lint`
- `make docker-build`
- `make docker-up`
- `make docker-down`
- `make k8s-dev`

## Known Limitations

- Many ML and business flows are placeholders by design
- The model registry is in-memory only
- Production identity, security, and secrets management are not included yet
- Observability is scaffolded, not fully operationalized
