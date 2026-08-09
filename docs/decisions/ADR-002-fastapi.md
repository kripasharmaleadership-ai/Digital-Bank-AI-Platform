# ADR-002: FastAPI for the Backend API

## Status
Accepted

## Context
The platform needs typed request validation, automatic OpenAPI generation, and a simple path to layered service design.

## Decision
Use FastAPI with Pydantic for the backend HTTP API.

## Consequences
The API surface stays approachable for readers, and the route layer can remain thin while business logic moves into services.
