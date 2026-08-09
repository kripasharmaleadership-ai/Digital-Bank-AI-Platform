# ADR-003: Kubernetes Manifests with Kustomize

## Status
Accepted

## Context
The book needs environment-specific deployment examples without introducing cloud-provider-specific resources too early.

## Decision
Use Kustomize overlays for development, staging, and production manifests.

## Consequences
Readers can see how small environment differences are layered onto a stable base without templating complexity.
