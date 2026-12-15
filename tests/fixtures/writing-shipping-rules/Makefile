install:
	pip install -e ".[dev]"

lint:
	ruff check .

test:
	pytest -q

check: lint test

.PHONY: install lint test check
