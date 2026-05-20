# 01 — Setup

This page covers the one-time work to get your environment ready. If you
already use Vertex AI on this machine, skip to [`02-auth-vertex.md`](02-auth-vertex.md).

## 1. Install Node.js 20 or newer

The playground uses ESM, top-level `await`, and native `fetch`. Node 20+
is required.

```bash
node --version   # should print v20.x or newer
```

If not: install from [nodejs.org](https://nodejs.org/) or use `nvm`/`fnm`.

## 2. Install the `gcloud` CLI

You'll use it once to authenticate. Install from
[cloud.google.com/sdk](https://cloud.google.com/sdk/docs/install).

Verify:

```bash
gcloud --version
```

## 3. Pick (or create) a Google Cloud project

You need a GCP project with billing enabled. Vertex AI calls are billed
per token; there is no free tier on Vertex (unlike the Gemini Developer
API). See [`12-pricing-and-limits.md`](12-pricing-and-limits.md) for what
the examples will actually cost (spoiler: pennies).

If creating a new project:

```bash
gcloud projects create my-gemini-playground --name="Gemini Playground"
gcloud config set project my-gemini-playground
```

Then link a billing account in the [GCP console](https://console.cloud.google.com/billing).

## 4. Enable the Vertex AI API

Either from the console (Vertex AI → Enable) or from the CLI:

```bash
gcloud services enable aiplatform.googleapis.com
```

## 5. Grant yourself the right IAM role

You need at least `roles/aiplatform.user` on the project. If it's your
own project and you're the owner, you already have this. If not:

```bash
gcloud projects add-iam-policy-binding YOUR_PROJECT \
  --member="user:you@example.com" \
  --role="roles/aiplatform.user"
```

## 6. Configure the playground

From the repo root:

```bash
cp .env.example .env
```

Edit `.env`. The only thing you must set is `GOOGLE_CLOUD_PROJECT`. The
location defaults to `global`, which is the safest pick for
`gemini-3.5-flash` (it's GA on the global endpoint).

## 7. Install dependencies

```bash
npm install
```

That pulls in `@google/genai` and `dotenv`. Nothing else.

## You're ready

Next: [02-auth-vertex.md](02-auth-vertex.md) covers the actual
authentication step.
