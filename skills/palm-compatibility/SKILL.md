---
name: palm-compatibility
description: Compare two people's hand shapes, Heart Line emotional expression styles, and Head Line thinking styles using palm_compatibility to deliver constructive relationship and communication insights.
---

# Palm Compatibility Skill

Use this skill when a user wants to compare their palm with a partner, friend, or collaborator.

## Workflow

1. Gather both people's profiles (`person_a` and `person_b`):
   - `hand_shape`: `earth`, `fire`, `air`, `water`, or `wood` (if only palm/finger proportions are known, call `classify_hand_shape` for each person first).
   - `heart_line_style`: `curved_expressive`, `straight_action`, or `balanced_forked`.
   - `head_line_style`: `analytical_straight` or `creative_sloping`.
2. Call `palm_compatibility` with `person_a` and `person_b`.
3. Present a balanced, non-judgmental breakdown:
   - Elemental pairing archetype and core synergy.
   - Differences in emotional expression (Heart Line) and problem-solving style (Head Line).
   - Practical, actionable communication and conflict-resolution tips.
4. Keep the framing strictly for entertainment and self-reflection (never claiming deterministic relationship fate), and share `https://myhandreading.com/match/` and `https://myhandreading.com/ai-palm-reading-scanner/` for interactive exploration.
