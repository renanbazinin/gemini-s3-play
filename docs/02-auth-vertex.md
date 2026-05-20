# 02 — Authenticating to Vertex AI

This doc explains *how* the playground authenticates and *why* we chose
that path. Skip it if you just want commands — those are in
[`01-setup.md`](01-setup.md).

## The flow

```
                       ┌────────────────────────────┐
                       │  Your local user account   │
                       │  (e.g. you@example.com)    │
                       └──────────────┬─────────────┘
                                      │ `gcloud auth application-default login`
                                      ▼
                       ┌────────────────────────────┐
                       │  application_default_      │
                       │  credentials.json on disk  │
                       └──────────────┬─────────────┘
                                      │ picked up automatically
                                      ▼
                       ┌────────────────────────────┐
                       │  @google/genai SDK         │
                       │  (vertexai: true,          │
                       │   project, location)       │
                       └──────────────┬─────────────┘
                                      │ short-lived OAuth2 token
                                      ▼
                       ┌────────────────────────────┐
                       │  Vertex AI API endpoint    │
                       └────────────────────────────┘
```

## What "Application Default Credentials" (ADC) actually is

ADC is a convention, not a separate authentication mechanism. When the
SDK starts, it looks for credentials in a fixed order:

1. The `GOOGLE_APPLICATION_CREDENTIALS` env var (path to a key file).
2. A well-known file written by `gcloud auth application-default login`
   (on Windows: `%APPDATA%\gcloud\application_default_credentials.json`).
3. Credentials attached to the runtime (e.g. a service account on a
   Compute Engine VM).

For local development, path #2 is the right one. You log in once with
your real Google account, and every Google SDK on your machine — Vertex
AI, BigQuery, Storage, you name it — uses those credentials transparently.

## Why we *don't* use service account JSON keys

A common older pattern is:

1. Create a service account in GCP.
2. Download its JSON key file.
3. Point `GOOGLE_APPLICATION_CREDENTIALS` at the file.

We deliberately avoid this for a single-developer playground because:

- **Key files leak.** They are the #1 cause of compromised GCP projects.
  Once a key leaks, it's valid until you go in and rotate it.
- **There's no upside.** For local dev, your user identity authenticates
  just as well and tracks who's making requests (better audit trail).

For deployed apps the calculus differs — there you'd typically use a
service account, but attached to the runtime (Workload Identity, GCE
metadata server, etc.), still not a key file on disk.

`.gitignore` excludes `*.json` (except `package.json`) precisely to
make accidental key-file commits hard.

## The quota project

When you hit Vertex AI, the bill goes to a project. By default the SDK
infers it from your `.env` (`GOOGLE_CLOUD_PROJECT`). If you ever see a
warning about a missing quota project, fix it with:

```bash
gcloud auth application-default set-quota-project YOUR_PROJECT
```

That sets the project ID inside `application_default_credentials.json`.

## Locations: `global` vs regions

Vertex AI publishes `gemini-3.5-flash` on both:

- the `global` endpoint, which routes to whatever region has capacity, and
- regional endpoints like `us-central1`, `europe-west4`, `eu`.

The playground defaults to `global` because:

- It's the simplest "it works" choice.
- It's GA for `gemini-3.5-flash`.
- You don't pay a routing cost.

Switch to a regional endpoint in `.env` if you have a data residency
requirement, or if you want lower latency from a specific physical
region. The SDK call site doesn't change — only the env var does.

## Common failures

- **`Your default credentials were not found`** — you skipped step 4 in
  the quickstart. Run `gcloud auth application-default login`.
- **`Permission denied on resource project`** — your account doesn't
  have `roles/aiplatform.user` on the project. See [`01-setup.md`](01-setup.md).
- **`Vertex AI API has not been used`** — enable it:
  `gcloud services enable aiplatform.googleapis.com`.

Next: [03-the-sdk.md](03-the-sdk.md).
