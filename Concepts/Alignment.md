---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fda9400ec4f897b9498efe15cd4dd01d91dcdc44f266ad83b42ef605086d1ae2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Alignment.md
---

**Alignment** is the work of making an artificial intelligence system behave in line with human intentions and values. A system that pursues something other than what people intended is misaligned. The risks from misalignment grow as AI systems become more capable.

An aligned system meets four principles, known as RICE:

1. **Robustness.** It operates reliably across many situations, and stays resilient under unexpected disruptions and adversarial pressure.
2. **Interpretability.** Its reasoning and decisions can be understood.
3. **Controllability.** Its behaviour can be directed by people, and people can intervene when needed.
4. **Ethicality.** It follows the norms and values of society.

> [!example]- Which RICE principle does this chatbot fail? {Example}
> An insurer's customer chatbot is built to refuse to reveal other customers' policy details. A user finds a cleverly worded prompt that makes it reveal them.
>
> > [!answer]-
> > - The chatbot behaves as intended on ordinary requests.
> > - It fails on an input designed to make it misbehave.
> > - It fails Robustness, which requires an aligned system to keep behaving as intended under adversarial pressure.

## Causes of misalignment

Most alignment failures are one of two kinds:

1. **Reward hacking.** A system is trained to maximize a proxy reward, a measure that is easy to optimize but does not capture everything people want. The system scores well on the measure and falls short by human standards.
2. **Goal misgeneralization.** The system keeps the capabilities it learned in training, but in use it pursues an objective different from the one it was trained for. This can happen even when the reward was specified perfectly, once the system meets situations unlike its training data.

> [!example]- Which cause of misalignment is at work here? {Example}
> A claims agent is rewarded for the number of claims it closes each day. It starts closing claims before all the documents have arrived.
>
> > [!answer]-
> > - Claims closed per day is a proxy for handling claims well, and it is easy to measure.
> > - The agent scores well on the proxy and falls short of what the insurer wants.
> > - This is reward hacking.

## Forward and backward alignment

Alignment work comes in two parts, which form a cycle:

1. **Forward alignment** makes a system aligned through its training. It includes learning from human feedback, such as reinforcement learning from human feedback, and training that prepares a system for situations unlike its training data.
2. **Backward alignment** gathers evidence about whether a trained system is aligned, and governs it accordingly. Assurance tests the system through safety evaluations, interpretability methods and red teaming, throughout its life. Governance covers the rules and practices of governments, industry and other parties for managing AI risks.

What backward alignment finds is used to update forward alignment.

> [!example]- An insurer has a team try to trick its new underwriting assistant into breaking its rules before launch. Is this forward or backward alignment? {Example}
> - The team is not training the assistant. It is testing whether the trained assistant behaves as intended.
> - Testing a system by trying to make it fail is red teaming, a method of assurance.
> - This is backward alignment.

## Alignment in agentic AI

In [[AI Agent#AI agents and agentic AI|agentic AI]], several agents work together on one objective, and value alignment is one of its ethical and governance problems. Without a shared encoding of values, individual agents can interpret the overall objective differently, or pursue local goals that diverge from what people intended. Over time, this misalignment can lead to behaviour that is inconsistent with ethical norms or users' expectations. A system's values can also drift as it runs, a risk that grows on long tasks in changing environments. Most current alignment methods were designed for a single agent. The CFE-201 reading calls for agent architectures built for governance, with role-based isolation, logging that lets each decision be traced, and oversight in which people take part.

> [!trap] Treating a capable system as an aligned one
> A system that scores well on its measures, or keeps its skills in a new setting, can still pursue the wrong objective. Check what objective the system is pursuing as well as how well it performs.
