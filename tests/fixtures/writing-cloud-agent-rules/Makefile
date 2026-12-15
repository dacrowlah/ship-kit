setup:
	go mod download
	git config core.hooksPath .githooks

lint:
	go vet ./...

test:
	go test ./...

integration:
	go test -tags=integration ./...

preflight: lint test integration

deploy:
	./scripts/deploy.sh

.PHONY: setup lint test integration preflight deploy
