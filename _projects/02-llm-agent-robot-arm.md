---
layout: project
order: 6
title: LLM Agent-Driven Robot Arm Manipulation
date: 2026-05-01
permalink: /llm-agent-arm.html
tracks: [Engineering]
topics: [Manipulation, LLM agents]
summary: Exploring how Codex and Claude can choose actions for a robot arm during manipulation tasks.
image: arm.svg
alt: Illustration of an articulated arm reaching for a block
---
## An agent as the policy

This project explores using a coding agent as the decision maker for a robot arm. The question is how an agent translates a manipulation task into a sequence of actions.

In [QuadroLLM]({{ '/quadrollm.html' | relative_url }}), a language model helps design rewards during training. Here, Codex and Claude operate at the point where the arm's next action is chosen.
