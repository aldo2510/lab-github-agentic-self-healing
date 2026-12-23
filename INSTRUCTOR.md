# Instructor guide

## Before class

1. Install GitHub CLI and the official `gh-aw` extension.
2. Add `OPENAI_API_KEY` as a repository Actions secret.
3. Compile and commit `self-heal.lock.yml` using the installed version of `gh-aw`.
4. Verify that Actions may create PRs if repository/organization policy allows it.
5. Run `npm test` locally; baseline must pass.
6. Never give students access to the instructor's personal GitHub token or unrestricted API credentials.

## Live demo

1. Show the passing CI baseline.
2. Introduce the bug: change `return a + b;` to `return a - b;`.
3. Push the change to `main`.
4. Show the red CI run.
5. Open the agentic workflow run and explain the event, Codex engine, permissions, tools and safe output.
6. Inspect the draft PR if the agent successfully repairs the bug.
7. Verify the diff and the actual test evidence with the class.

## Discussion prompts

- Why does a second workflow use `workflow_run`?
- Why is a model API key different from a ChatGPT/Copilot subscription?
- Why should the agent not edit `.github/workflows/**`?
- What if the failure is a flaky test or infrastructure issue?
- Why use a draft PR and disable auto-merge?

## Assessment (10 points)

- 2: identifies the failing test and root cause.
- 2: acts only on failed CI runs.
- 2: changes only application code.
- 2: proves `npm test` passes after repair.
- 1: draft PR contains run URL and evidence.
- 1: no merge or production deployment.
