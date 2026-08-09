# Contributing

This repository is structured as an educational monorepo for the Digital Bank AI Platform.

## Working rules
- Keep changes small and chapter-friendly.
- Prefer clarity over abstraction.
- Keep placeholder behavior clearly labeled until a chapter implements the real model.
- Do not commit secrets or environment files.

## Developer flow
- Run `make test` before opening a pull request.
- Run `make lint` after changing backend or frontend code.
- Use `make docker-build` before updating deployment manifests.

## Branching
- Use short-lived feature branches.
- Keep chapter-specific work isolated where practical.
