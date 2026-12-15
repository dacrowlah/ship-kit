install:
	pip install -e ".[dev]"

lint:
	ruff check .

test:
	pytest -q

typecheck:
	mypy .

check: lint test

.PHONY: install lint test typecheck check
