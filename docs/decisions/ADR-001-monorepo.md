# ADR-001: Monorepo Structure

## Status
Accepted

## Context
The book introduces new capabilities progressively. A monorepo keeps the frontend, backend, ML scaffolding, and infrastructure aligned while chapters add features.

## Decision
Use a single monorepo with clear folder boundaries for `frontend`, `backend`, `ml`, `infrastructure`, and `docs`.

## Consequences
Shared contracts stay visible, local development stays simple, and later chapters can evolve one boundary at a time.
