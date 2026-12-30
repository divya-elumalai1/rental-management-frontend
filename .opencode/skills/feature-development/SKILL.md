---
name: Feature Development Workflow
description: Manage a feature from Jira ticket creation through implementation, verification, GitHub pull request, merge, and Jira completion
---

# Feature Development Workflow

Use this workflow when the user asks to build a new feature and track it through
Jira and GitHub.

## Required workflow

### 1. Gather the feature definition

Before creating work:

- Confirm the feature goal and acceptance criteria.
- Identify the Jira project key.
- Identify the Jira issue type, normally `Task` or `Story`.
- Confirm the target repository and base branch.
- Check the current Git status and preserve unrelated user changes.

If Jira or GitHub access is unavailable, stop and tell the user what access is
needed. Never invent a Jira issue key, pull request URL, or merge result.

### 2. Create the Jira ticket

Create one Jira ticket for the feature.

- Use a concise, searchable summary.
- Put the complete feature description and acceptance criteria in the issue.
- Include technical notes, API dependencies, test expectations, and known
  limitations.
- Record the returned issue key, such as `RENT-123`.

The issue key is the source of truth for the branch and pull request.

### 3. Create the feature branch

Start from the requested base branch and make sure it is up to date before
branching.

Use this branch format:

```text
feature/<JIRA-KEY>-<short-kebab-case-name>
```

Example:

```text
feature/RENT-123-house-dashboard
```

Do not use a branch name that omits the Jira issue key.

### 4. Implement the feature

- Read the relevant project instructions before editing.
- Follow the existing project structure and coding style.
- Modify only the requested scope.
- Do not change backend code when the request is frontend-only.
- Do not create fake production data or bypass validation.
- Keep the Jira acceptance criteria visible while implementing.

### 5. Test and verify

Run the project's relevant checks, such as:

```bash
npm run lint
npm run build
```

Also run available unit, integration, or end-to-end tests. Verify the feature
manually when a UI or API flow is involved.

Before committing:

- Confirm all acceptance criteria are met.
- Review the complete diff.
- Run `git diff --check`.
- Confirm no secrets, generated files, or unrelated changes are included.

If a test fails, fix the failure or report it clearly. Do not claim success
when verification was not performed.

### 6. Commit and push

Use a commit message that includes the Jira key:

```text
feat(<JIRA-KEY>): <short feature description>
```

Example:

```text
feat(RENT-123): add house dashboard
```

Push the branch and set its upstream:

```bash
git push -u origin feature/<JIRA-KEY>-<short-kebab-case-name>
```

### 7. Open the GitHub pull request

Create a pull request from the feature branch into the agreed base branch.

The pull request must:

- Include the Jira key in the title.
- Link the Jira ticket in the description.
- Summarize the implementation.
- List tests and verification results.
- Note known limitations or follow-up work.
- Include screenshots for UI changes when useful.

Do not merge the pull request unless the user explicitly requests merging or
the repository workflow explicitly authorizes it.

### 8. Complete the Jira ticket after merge

Only after the pull request is merged:

- Confirm the merge commit or merged PR state.
- Add the PR link and verification results to the Jira ticket.
- Transition the Jira ticket to `Done`.

Never move the Jira ticket to `Done` while the pull request is still open,
closed without merging, or unverified.

## Final report

Report:

- Jira issue key and URL.
- Feature branch name.
- Commit hash and message.
- Test and verification results.
- Pull request URL and current status.
- Jira status after the pull request is merged.
- Any remaining limitations.
