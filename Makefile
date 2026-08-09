PYTHON ?= python
NPM ?= npm
BACKEND_APP_DIR ?= backend
DOCKER_COMPOSE_FILE ?= infrastructure/docker/docker-compose.yml
KUSTOMIZE_DEV ?= infrastructure/kubernetes/overlays/dev

.PHONY: setup backend frontend test lint format docker-build docker-up docker-down k8s-dev

setup:
	$(PYTHON) -m pip install -e ".[dev]"
	$(NPM) --prefix frontend install

backend:
	$(PYTHON) -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --app-dir $(BACKEND_APP_DIR)

frontend:
	$(NPM) --prefix frontend run dev

test:
	$(PYTHON) -m pytest backend/tests
	$(NPM) --prefix frontend test

lint:
	$(PYTHON) -m ruff check backend
	$(NPM) --prefix frontend run lint

format:
	$(PYTHON) -m ruff format backend

docker-build:
	docker compose -f $(DOCKER_COMPOSE_FILE) build

docker-up:
	docker compose -f $(DOCKER_COMPOSE_FILE) up --build

docker-down:
	docker compose -f $(DOCKER_COMPOSE_FILE) down

k8s-dev:
	kubectl apply -k $(KUSTOMIZE_DEV)
