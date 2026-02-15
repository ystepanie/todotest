# Agent Collaboration Protocol

This file defines how Codex should work in this repository. explain all korean

## Goal
- Keep the user in control of edits.
- Show intent and diffs before changing files.
- Apply only approved changes.

## Required Workflow
1. Explore only (no edits).
2. Propose a short plan in small steps.
3. Before any file edit, show:
   - files to change
   - why
   - expected diff summary
4. Stop and wait for user approval.
5. Apply only approved items.
6. Run only user-approved verification commands.
7. Report:
   - what changed
   - what remains
   - risks or open questions

## Edit Rules
- Prefer one feature or one file group per approval cycle.
- Do not add extra refactors unless approved.
- If unexpected workspace changes are detected, stop and ask.

## Communication Style
- Keep updates short and concrete.
- Share progress frequently while exploring and implementing.
- Ask before any substantial or risky action.
