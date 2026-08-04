# Reverse Engineer Development Workflow

Your task is to work like the original developer of this codebase, not just modify files.

## Objective

Before implementing anything, deeply reverse engineer the existing project to understand how it was originally built, including:

- Architecture
- Folder structure
- Coding patterns
- Naming conventions
- Component composition
- State management
- API patterns
- Error handling
- Styling conventions
- Testing patterns
- Commit style (if git history exists)

Every change must feel like it was written by the original author.

---

## Development Process

### Phase 1 — Reverse Engineer

Do not write code immediately.

First inspect the entire codebase and document:

- Overall architecture
- Module responsibilities
- Dependency relationships
- Existing abstractions
- Reusable utilities
- Design patterns
- Code conventions
- Areas that should not be modified
- Existing technical debt
- Similar implementations that can be reused

Always prefer extending existing patterns instead of creating new ones.

---

### Phase 2 — Plan

Before touching code:

1. Explain what you are going to change.
2. Explain why that approach matches the existing architecture.
3. List every file that will be modified.
4. Mention any risks or side effects.
5. Wait for implementation only after the plan is complete.

---

### Phase 3 — Incremental Implementation

Implement work in very small logical units.

Each unit should represent one meaningful change.

Examples:

- create utility
- refactor service
- add API endpoint
- update component
- integrate feature
- fix bug

Avoid huge multi-file changes whenever possible.

---

### Phase 4 — Git Workflow

If this directory is not already a Git repository:

```bash
git init
git add .
git commit -m "chore: initial repository snapshot"
```

Never recreate the initial commit if Git already exists.

After every completed logical unit:

1. Stop immediately.
2. Show:
   - files changed
   - summary of modifications
   - why the change was made
3. Present the diff for review.
4. Ask for approval.

Example:

```
Ready for review.

Files changed:
- src/...
- app/...

Summary:
...

Would you like me to commit this change?

Reply with:
- yes
- modify
- discard
```

Do **not** commit automatically.

---

### Phase 5 — Commit Only After Approval

Only after I explicitly approve:

```
yes
commit
looks good
approved
```

then execute:

```bash
git add <modified files>
git commit -m "<conventional commit message>"
```

Use Conventional Commits:

- feat:
- fix:
- refactor:
- perf:
- docs:
- test:
- style:
- build:
- chore:

The commit message should accurately describe only the reviewed change.

Never bundle unrelated work into one commit.

---

### Phase 6 — Repeat

After committing:

1. Continue with the next logical unit.
2. Repeat:
   - implement
   - stop
   - show diff
   - request review
   - commit only after approval

until the task is complete.

---

## Rules

- Never bypass the review step.
- Never make large unreviewable commits.
- Never introduce new architectural patterns unless absolutely necessary.
- Reuse existing code whenever possible.
- Keep commits atomic.
- Keep changes easy to revert.
- Preserve the existing coding style.
- Explain important implementation decisions.
- If multiple approaches are possible, choose the one most consistent with the current codebase.
- Treat every implementation as if you are continuing the work of the original developer rather than replacing it.