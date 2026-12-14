---
title: "Welcome: Autonomous Operations"
date: 2026-12-14
excerpt: "Autonomous Operations helps data center operators eliminate manual toil. Known incidents get resolved by pre-approved automation, and every manual fix becomes new automation. The project just published its initial codebase. This blog is where we share progress, updates, and news as the work moves forward."
authors:
  - name: Felix Wolff
    login: flxw
tags:
  - announcement
layout: doc
---

# Welcome: Autonomous Operations

Welcome to the Autonomous Operations (AO) blog. The project just published its initial codebase, and we are glad you found us. This is where we share updates, news, and progress as the work moves forward.

<!-- more -->

Operating a data center takes continuous human attention. Teams handle maintenance, capacity, configuration changes, monitoring, compliance, and incidents. Demand for skilled operators grows faster than the supply. Small teams struggle to keep up, and operations depend on who is on shift.

Automation exists, but it usually covers one domain at a time. Scripts for compute, network, storage, and power cannot coordinate with each other. They fall short on the hardest problem: an incident whose root cause spans several systems.

## Our approach

AO targets heterogeneous, multi-vendor data centers. It captures expert knowledge and applies it consistently across sites. The goal is a data center that runs with as few people as possible, in routine operations and during outages.

AI has a clear role in AO: it generates automation, and it never executes it. AI models are non-deterministic and hard to audit. They do not belong on the critical path of a system that may hold root credentials. So AI learns from operational history and proposes automation. Humans review and approve it. Only the approved, deterministic result runs in production.

AO follows three design ideas:

- **Extend, never modify.** You add automation and policies through extension points. The core stays unchanged.
- **Automate by default.** Routine tasks and known incidents run without human intervention.
- **Operators solve once.** When an operator fixes a new incident by hand, AO captures the solution as reusable automation.

## React, Record, Reason

AO has three components. Each one has a single role.

- The **Autonomous Operations Satellite (AOS)** reacts. It runs on bare metal and resolves known issues with deterministic rules. It keeps working when the rest of the system is degraded.
- The **Operational Context Graph (OCG)** records. It is the single source of truth for inventory, telemetry, and executed actions. The OCG is available as an [independent open-source project](https://operational-context-graph.dev).
- The **Insight and Automation Platform (IAP)** reasons. It analyzes the recorded data, finds root causes, and proposes new automation for human approval.

Together they form a feedback loop. Every resolved incident makes the next one easier to handle. Read more in the [architecture overview](/docs/introduction/architecture).

## Where we are

The initial codebase contains the [Autonomous Operations Satellite framework](https://github.com/autonomous-operations-platform/autonomous-operations-satellite). You use it to build satellites from collectors, observers, and operators. A [hello-world satellite](https://github.com/autonomous-operations-platform/hello-world-satellite) shows a minimal working example.

AO is developed by SAP as part of the [IPCEI-CIS](https://ipcei-cis.eu) initiative. It contributes to European digital sovereignty within the [Apeiro Reference Architecture](https://apeirora.eu/).

## Get started

The documentation is live on this site. To understand the concepts, start with the [introduction](/docs/introduction/). To write code, follow the guide to [build your own satellite](/docs/adoption/build-your-own-satellite). Then [deploy it](/docs/adoption/how-to-deploy).

Contribution guides are in progress. If you want to follow the work or get involved, [jump into the repo overview here](https://github.com/autonomous-operations-platform/).
