---
title: "TripleStore: an RDF database for Elixir with SPARQL 1.1 and OWL 2 RL reasoning"
summary: "A persistent RDF store written in Elixir on RocksDB, with a cost-based query optimiser, named graphs and forward-chaining reasoning."
kind: open-source
role: "Author"
period: "2025 to present"
stack: ["Elixir", "Rust", "RocksDB", "RDF", "SPARQL", "OWL"]
featured: true
order: 2
proof:
  - label: "Source on GitHub"
    url: "https://github.com/pcharbon70/triple_store"
---

## Result

[Lead with a measured result. The repository has benchmark runners for WatDiv, gMark, Wikidata and LDBC: what did they show? For example, a dataset size loaded, a query time, or a comparison with another store.]

TripleStore is an RDF store for the Elixir ecosystem. It supports SPARQL 1.1 queries and updates, named graphs, and OWL 2 RL reasoning, and it persists data in RocksDB.

## Problem

[Why did Elixir need its own RDF store? What were you trying to build that needed one, and what was wrong with calling an existing store from Elixir?]

## My role

I designed and wrote the store. [Confirm, and say what the other contributor added.]

## What it does

- **Storage:** RocksDB with dictionary encoding. A triple schema with three indices (SPO, POS, OSP) and a quad schema with four (GSPO, GPOS, SPOG, POSG) for named graphs.
- **Queries:** SPARQL 1.1, including SELECT, CONSTRUCT, ASK, DESCRIBE, UPDATE and GRAPH clauses. The SPARQL parser is written in Rust and loaded as a native function.
- **Optimisation:** a cost-based optimiser, with Leapfrog Triejoin for complex graph patterns.
- **Reasoning:** OWL 2 RL by forward-chaining materialisation with semi-naive evaluation, scoped to a graph where needed.

## Constraints

[Which constraints mattered? Candidates: staying inside the BEAM's process and memory model, the cost of crossing into native code, keeping the store usable as a library instead of a separate server.]

## Options I rejected

[Name the real decisions. Candidates: why RocksDB and not another storage engine; why the parser is in Rust while the query engine is in Elixir; why Leapfrog Triejoin; why materialise inferences ahead of time instead of reasoning at query time.]

## What I would do differently

[What would you change now?]
