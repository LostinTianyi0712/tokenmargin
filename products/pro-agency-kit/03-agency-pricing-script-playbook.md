# AI Agency Pricing & Margin Protection Playbook

Use these tested framing scripts and contract clauses alongside your **TokenMargin White-Label PDF Proposal** so clients understand LLM economics upfront—and your studio never absorbs runaway token bills.

---

## 1. Explaining Why "Unlimited AI" Kills SaaS Margins

> *"Most AI prototypes look cheap in single-turn demos because nobody models multi-turn agent loops or top-5% power users. In production, a single 8-turn agent workflow re-sends context 8 times. Without prompt caching and a 5x power-user cap, your heaviest 5% of customers can wipe out 40% of gross profit."*

## 2. Pitching the 80/20 Hybrid Model Cascade

> *"Instead of running every classification, JSON extraction, and tool-validation step on a frontier reasoning model, we implement a two-tier cascade: 80% of deterministic turns route to a fast, low-cost model, while the hardest 20% escalate to the flagship model. You keep flagship accuracy while cutting monthly API spend by 55%–75%."*

## 3. Copy-Paste SOW / Retainer Clause (API Pass-Through & Fair-Use Guard)

> **Section X — Third-Party Model Inference & Usage Thresholds**
> 1. **Direct API Pass-Through**: Production LLM API fees (OpenAI, Anthropic, Google, OpenRouter, or self-hosted GPU compute) are billed directly to Client's provider accounts unless explicitly bundled in a prepaid credit tier.
> 2. **Fair-Use & Rate Guardrails**: System architecture includes prompt-cache optimization, max-turn loop caps (default: 12 turns/task), and per-user monthly soft/hard credit limits to prevent anomalous power-user or loop-induced cost overruns.
> 3. **Long-Context Compaction**: Conversation history exceeding provider long-context pricing cliffs (e.g. >128K–200K tokens) will be automatically summarized to avoid 2x tiered token surcharges.

## 4. Pre-Delivery Margin Audit Checklist

- [ ] Verify gross margin stays **>= 70%** on 1x average usage after deducting both LLM API spend and MoR/payment fees (Creem / Paddle / Stripe).
- [ ] Verify **5x power-user net profit remains positive** (if negative, introduce credit caps, seat tiers, or 80/20 model routing before launch).
- [ ] Confirm prompt caching prefix stability (static system instructions + tool schemas placed *before* dynamic user inputs).
- [ ] Attach the TokenMargin White-Label A4 PDF to the final proposal email.
