# Student worksheet

## Mission

Repair a failing Node.js CI pipeline with GitHub Agentic Workflows. The agent must propose a code fix, run tests, and open a draft PR. You must review its work.

## Steps

1. Confirm the baseline CI passes.
2. Introduce the controlled bug in `src/calculator.js` by changing `+` to `-`.
3. Push the change to `main`.
4. Record the failing CI run URL and first relevant error.
5. Observe the `self-heal` workflow.
6. Inspect the proposed PR and compare its diff with the root cause.
7. Run `npm test` locally against the proposed fix if needed.
8. Confirm no workflow, dependency manifest, or test was weakened.

## Submit

- CI run URL.
- Agent workflow run URL.
- Root cause in one or two sentences.
- Files changed by the agent.
- Test command and observed result.
- One reason a human review is still necessary.
