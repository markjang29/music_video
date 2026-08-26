#!/usr/bin/env bash
set -euo pipefail
node --test tests/daily-core.test.js
node --check daily-core.js
node --check daily-seeds.js
node --check daily.js
node --check app.js
python3 -m py_compile server.py
git diff --check
