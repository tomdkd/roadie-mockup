.PHONY: up-dev up-prod down

up-dev:
	@echo "Starting development environment..."
	BUILD_TARGET=dev docker compose up -d --build
	@echo "Dev environment is up and running!"
	@echo "Xdebug is ready and waiting for connections."

up-prod:
	@echo "Starting production environment..."
	BUILD_TARGET=prod docker compose -f docker-compose.yml up -d --build
	@echo "Production environment is up."

down:
	@echo "Stopping containers and removing volumes..."
	docker compose down -v
	@echo "Environment completely torn down."
