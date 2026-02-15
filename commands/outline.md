---
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, AskUserQuestion
description: Conversational design skill for medium-to-large features. Explores the codebase, walks through 3-5 rounds of focused dialogue, then produces a concise outline covering scope, approach, and key decisions.
argument-hint: [feature or problem description]
model: claude-opus-4-6
---

# Outline

Design a feature through focused conversation, then produce a concise outline document.
This is not a formal spec or implementation plan — it's a thinking tool for aligning on approach before coding.

## Variables
USER_PROMPT: $1
OUTLINE_DIRECTORY: "./specs/outlines/"

## Instructions
* If USER_PROMPT is empty, ask the user what feature or problem they want to outline.
* Follow the Workflow below exactly.
* Keep the conversation focused and efficient — no filler, no fluff.
* Each round should deepen understanding or resolve a decision, not repeat what's known.
* The final outline must be concise enough to read in under 3 minutes.

## Workflow

### Phase 1: Orient
1. Restate the user's intent in one sentence to confirm understanding.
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
- **Use the `AskUserQuestion` tool** for every round of questions. Structure each question with concrete options derived from what you learned in Phase 1 and prior rounds. The user can always pick "Other" for a custom answer.
- Ask 1-3 questions per round (the tool supports up to 4). Each question should have 2-4 well-thought-out options.
- Before the questions, share a brief paragraph with your perspective, recommendations, or what you learned from exploring new code. This is a design conversation, not just a survey.
- If the user's answers reveal new relevant code, explore it briefly before the next round.
- Move on when a topic is sufficiently clear. Don't over-discuss.
- After 3 rounds, assess whether more rounds are needed. Wrap up by round 5 at the latest.

### Phase 3: Produce
1. Write the outline document to `OUTLINE_DIRECTORY/<descriptive-name>.md` using the format below.
2. Derive a descriptive kebab-case filename from the feature's central theme.
3. Output a brief summary confirming the file was saved.

## Outline Format

```md
# Outline: <feature name>

## Context
<1-3 sentences: what exists today, what problem this addresses>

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

File: OUTLINE_DIRECTORY/<filename>.md
Feature: <one-line summary>
Key decisions: <count> decisions documented
Open questions: <count> items remaining
```
