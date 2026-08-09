# System Overview

```mermaid
flowchart LR
  UI[Frontend React Dashboard] --> API[FastAPI Backend]
  API --> DOMAIN[Domain Services]
  DOMAIN --> ML[ML Service Boundaries]
  ML --> MODELS[Placeholder and Future Models]
```

```mermaid
flowchart LR
  DATA[Production Data] --> FEATURES[Feature Pipeline]
  FEATURES --> TRAIN[Training]
  TRAIN --> REGISTRY[Model Registry]
  REGISTRY --> SERVE[Serving]
  SERVE --> MON[Monitoring]
  MON --> RETRAIN[Retraining]
```

The scaffold keeps the application monolithic at the platform layer while separating API, service, repository, and ML concerns so later chapters can extend the system without forcing a rewrite.
