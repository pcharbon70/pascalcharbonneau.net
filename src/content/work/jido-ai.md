---
title: "Jido.AI: an AI agent runtime for Elixir, downloaded 194,000 times"
summary: "The AI layer of the Jido agent framework: tool-using agents defined as Elixir modules, with reasoning strategies, model routing, retries and observability built in."
kind: open-source
role: "[Confirm wording: Original author and core Jido team member]"
period: "[Confirm: year you started] to present"
stack: ["Elixir", "OTP", "LLMs"]
featured: true
order: 1
proof:
  - label: "Source on GitHub"
    url: "https://github.com/agentjido/jido_ai"
  - label: "Package on Hex"
    url: "https://hex.pm/packages/jido_ai"
  - label: "Documentation"
    url: "https://hexdocs.pm/jido_ai"
---

## Result

Jido.AI is the AI runtime layer of [Jido](https://github.com/agentjido/jido), an agent framework for Elixir. As of December 2026 the package has been downloaded 194,000 times from Hex, 120,000 of them in the last 90 days, and the repository has 211 stars. In Jido 3 its capabilities are part of the core `jido` package.

[Confirm these figures are the ones you want shown, and add any adoption you know of: companies or projects using it.]

## Problem

[What was missing in the Elixir ecosystem when you started? What did people have to do by hand to run a tool-calling LLM loop on the BEAM, and why was that a poor fit for OTP?]

## My role

[How did your work become Jido.AI? The repository's earliest commits, from December 2024, are under another maintainer's name, and yours appear from late 2025. A reader who checks will see that, so say plainly what you wrote and when: for example, whether you wrote the version 2 runtime, or brought in work started elsewhere.]

[Who else works on it, and how is the work divided between you?]

## What it does

Developers define tools and agents as Elixir modules. An agent runs as a long-lived OTP process and answers requests synchronously or asynchronously. The runtime handles:

- **Reasoning strategies:** a tool-calling ReAct loop by default, with other strategies available as separate agent types.
- **Model routing:** agents name a model by alias, such as `:fast`, and configuration maps the alias to a provider and model.
- **Retries and observability:** request tracking, retry of failed calls, and structured results that separate the final answer from tool outputs.
- **Per-request control:** a single request can narrow or replace the tools the agent may use.

## Constraints

[Which constraints shaped the design? Candidates: fitting the existing Jido agent and action contracts, keeping provider differences behind one interface, API stability for people already depending on it.]

## Options I rejected

[Name two or three real design decisions and what you turned down. Candidates from the documentation: why tool actions are allowed to have side effects while strategy decisions stay pure; why reasoning strategies are separate agent types; why requests are tracked with explicit handles.]

## What I would do differently

[What would you change now? The move of this functionality into core Jido for version 3 suggests something was learned about where the boundary between the packages belonged.]
