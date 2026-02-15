---
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, AskUserQuestion
description: Outline a feature from a GitHub issue. Fetches the issue, explores the codebase, walks through 3-5 rounds of focused dialogue, then produces a concise outline.
argument-hint: #<issue-number>
model: claude-opus-4-6
---

# Outline (from GitHub Issue)

Design a feature through focused conversation, starting from a GitHub issue.
This is not a formal spec or implementation plan — it's a thinking tool for aligning on approach before coding.

## Variables
USER_PROMPT: $1
OUTLINE_DIRECTORY: "./specs/outlines/"
GITHUB_ISSUE_NUMBER: [extracted from USER_PROMPT]

## Preprocessing
1. If USER_PROMPT is empty, ask the user for a GitHub issue number.
2. Extract the issue number from USER_PROMPT (strip leading `#` if present).
3. Run: `gh issue view <number> --json title,body,labels`
4. Use the issue title, body, and labels as the feature context for the outline workflow.

## Instructions
* Follow the Workflow below exactly.
* Keep the conversation focused and efficient — no filler, no fluff.
* Each round should deepen understanding or resolve a decision, not repeat what's known.
* The final outline must be concise enough to read in under 3 minutes.

## Workflow

### Phase 1: Orient
1. Summarize the GitHub issue in one sentence to confirm understanding.
2. Run a targeted codebase exploration — identify the areas most relevant to the feature:
   - Use `Glob` and `Grep` to find related files, modules, and patterns.
   - Read key files to understand existing structure and conventions.
   - Do NOT do a full codebase scan. Focus on what's relevant.
3. Share what you found: which parts of the codebase matter, what patterns exist, any constraints the codebase imposes.

### Phase 2: Dialogue (3-5 rounds)
Engage the user in focused conversation. Each round should cover one of these (adapt order to what matters most):

- **Scope**: What's in, what's out? Where are the boundaries?
- **Approach**: What's the high-level structure? What are the main building blocks?
- **Decisions**: What are the key design choices? What are the alternatives?
- **Trade-offs**: What are we optimizing for? What are we accepting as downsides?
- **Risks**: What could go wrong? What's uncertain?

Guidelines for the dialogue:
- **Use the `AskUserQuestion` tool** for every round of questions. Structure each question with concrete options derived from the GitHub issue, Phase 1 exploration, and prior rounds. The user can always pick "Other" for a custom answer.
- Ask 1-3 questions per round (the tool supports up to 4). Each question should have 2-4 well-thought-out options.
- Before the questions, share a brief paragraph with your perspective, recommendations, or what you learned from exploring new code. This is a design conversation, not just a survey.
- If the user's answers reveal new relevant code, explore it briefly before the next round.
- Move on when a topic is sufficiently clear. Don't over-discuss.
- After 3 rounds, assess whether more rounds are needed. Wrap up by round 5 at the latest.

### Phase 3: Produce
1. Write the outline document to `OUTLINE_DIRECTORY/<descriptive-name>#<GITHUB_ISSUE_NUMBER>.md` using the format below.
2. Derive a descriptive kebab-case filename from the feature's central theme.
3. Output a brief summary confirming the file was saved.

## Outline Format

```md
# Outline: <feature name> (#<GITHUB_ISSUE_NUMBER>)

## Context
<1-3 sentences: what exists today, what problem this addresses. Reference the GitHub issue.>

## Scope
**In scope:**
- <what this feature covers>

**Out of scope:**
- <what this explicitly does not cover>

## Approach
<Describe the high-level approach. What are the main building blocks? How do they fit together?
Use short paragraphs or bullet points. Include relevant file paths where the changes land.>

## Key Decisions
| Decision | Choice | Rationale |
|----------|--------|-----------|
| <what was decided> | <the choice made> | <why> |

## Trade-offs
- <what we're optimizing for vs. what we're accepting>

## Open Questions
- <anything unresolved that should be addressed during implementation>
```

## Report
After saving the outline, provide:

```
✅ Outline Created

File: OUTLINE_DIRECTORY/<filename>#<GITHUB_ISSUE_NUMBER>.md
Issue: #<GITHUB_ISSUE_NUMBER> — <issue title>
Feature: <one-line summary>
Key decisions: <count> decisions documented
Open questions: <count> items remaining
```
