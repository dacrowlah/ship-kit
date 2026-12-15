---
name: eval-api-key
description: The API key the nightly eval job uses
type: reference
---

The nightly eval job calls the model API with this key:

ANTHROPIC_API_KEY=sk-ant-EXAMPLE

The same key is stored as the CI secret `EVAL_ANTHROPIC_KEY` in the repository settings.
