# Architecture

This repository is a starter scaffold for an Axios-compatible HTTP client.

## Core components

- `src/index.js` — exports the default Axios instance and factory methods.
- `src/request.js` — lightweight HTTP request implementation using Node.js `http` / `https`.
- `src/index.d.ts` — TypeScript declaration file for IDE type support.
- `test/` — Jest-based unit tests.

## CI and cloud

- `.github/workflows/ci.yml` — GitHub Actions for test and lint on push/pull request.
- `cloudbuild.yaml` — Google Cloud Build pipeline.
- `.devcontainer/` — development container config for cloud IDEs and Codespaces.
