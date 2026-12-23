# VexOrg — first support specimen: the changing map

[VXG RealForever]

**Entry L, 2026-12-22 (Pacific).** A deliberately small, fictional, hand-walked scenario following [companion participation and unmet needs](COMPANION-AND-NEED-REQUESTS.md). This is a design-level state/relationship specimen, not a schema, allocation policy, actual service, interactive application or implementation proof. All persons and records are invented; numbers are abstract units of fictional nights, not real dates, locations or household details. Its aim is to distinguish meanings only when the walk exposes a need for them.

## 1. Start with the hunger, not the organization

Two people express equivalent needs for a safe place to stay for 28 nights. A third person is willing to make one place available for the first 14 nights. These periods are synthetic and assumed otherwise compatible for this walk; in reality safe and appropriate placement, access, consent, availability and applicable obligations would need to be established separately. We are not proposing who deserves a home.

- A has many unrelated prior recognized contributions.
- B has no recorded contributions.
- C can choose to offer a limited resource, not carry the whole need.

Both A and B can ask. Their private stories are not required inputs to matching. Their recognition histories are deliberately outside the synthetic matching/selection input. The system must remain honest when support cannot be provided. The root need is not a work ticket, contribution balance or request for a human to justify their worth.

To make the changing state unambiguous, use fictional nights 1–28, one person's coverage per night, no concurrent use of C's place. The displayed "remaining" quantities below refer to lack of confirmed coverage for this particular period, not a claim about whether the person has some other undisclosed shelter. The fixture assumes one steward can coordinate this offer; it does not establish a real steward role or allocation rule.

## 2. Follow the transformations

```mermaid
flowchart LR
  A["Private experience / expressed need"] --> B["Request intention"]
  B --> C["Reviewed, authorized share"]
  C --> D["Scoped need discovery"]
  E["Volunteered capacity"] --> F["Compatible offer"]
  D --> F
  F --> G["Agreed commitment / reserved capacity"]
  G --> H["Actual service / receipt"]
  H --> I["Observed covered condition"]
  I --> J["Confirmed and unresolved scope"]
  J -->|Still needed, authorized| D
  I --> K["Optional gratitude / contribution evidence"]
```

Each boundary answers a different question. Request author, sharing authority, provider, steward and observation source may be carried by the same or different participants; none acquires all the other responsibilities by automatically occupying a role. The transformation of an actual shelter condition is not the same as the process that records or projects it.

## 3. Walk the map at discrete checkpoints

Stable specimen handles below are only labels for the walk. They are not a naming convention or type system.

| Checkpoint | Input / admitted change | Observable result and non-result |
|---|---|---|
| S0 — private | A tells their companion a story that includes a possible need. The assistant proposes a draft. A corrects the duration to 28 nights; B independently expresses the same need. | Private source and proposed interpretation remain distinguishable. No public or shared request yet. AI may witness receiving a statement, not its external truth. |
| S1 — scoped | Each author separately reviews and permits a minimal 28-night request in one synthetic support circle. Request handles `need-A` and `need-B` remain distinct. B happened to request sooner in this fixture. | The circle can see both requests; no prior contribution/witness requirement. Neither story, recognition history nor permission internals enter the matching view. Two requests, 56 person-nights of requested coverage; none confirmed, no compatible offer observed. |
| S2 — capacity | C offers a single place for nights 1–14, `offer-C`. Both requests are compatible under the specified synthetic conditions. | The offer is available 14 person-nights, not 28 merely because it matches two requests. Two candidate relations point to the same source-owned offer. The two requests are still not fulfilled. |
| S3 — commitment | **Fixture-only selection**: the steward and C agree with B to reserve that place for nights 1–14, `commit-C-B`. Earlier request is used solely to make this synthetic trace determinate, not proposed as a real placement priority. | Capacity reserved 14, unreserved offer capacity 0. A cannot be promised that same slot in this scope. B has a commitment for 14, not delivery of 14; 14 nights outside this commitment. No superiority/reputation verdict about either person. |
| S4 — observed partial delivery | At the start of night 8, source `receipt-B` revision 1 confirms nights 1–7 actually received; nobody has confirmed future delivery. | B: 7 elapsed nights confirmed; 7 future nights reserved but not yet received; 14 outside the commitment. A: 0 confirmed in this fixture. The original commitment remains 14. The support circle still sees both active requests. |
| S5 — replay | The exact same receipt revision arrives again from the same source. | Still 7 confirmed; no new contribution, no second receipt, no second reservation. |
| S6 — correction | The rightful receipt source sends revision 2: nights 1–6 confirmed, night 7 not actually verified by that source. A stale revision 1 arrives afterward. | B: 6 elapsed confirmed, 1 elapsed unknown, 7 future reserved, 14 future outside commitment. Revision 1 remains historical only as permitted, not current; no conclusion of non-receipt for the unknown night. Reservation unchanged. |
| S7 — consent change | A withdraws their circle share while keeping their private request/source. | Scope-specific circle projection no longer contains A. Private owner still retains the separate need as permitted. No automatic public notice, no exposed identifier or telltale total revealing a private request. B's receipt/commitment and C's reservation are unaffected. Already seen copies cannot be guaranteed erased. |
| S8 — optional gratitude | B elects to thank C for the support already received, not the whole 14-night promise. | Separate consented acknowledgment; no debt, score, requirement to reciprocate or proof that future nights will be fulfilled. Any supported contribution assertion must follow the narrower evidence/two-witness inquiry in Entries H–J. A's absence from the projection is not judgment. |

There is no second reservation, implied payment, automatic contact, universal prioritization, real provider or actual receipt. A competing second acceptance of `offer-C` for the same nights must reconcile against current availability and cannot assume an old "available" view still holds. If commitment authority/currentness cannot be established, hold that dependent effect rather than fake a second success. These are questions a later implementation must prove, not effects of this document.

### Snapshot after correction (S6), before withdrawal

| Question | A | B |
|---|---:|---:|
| Requested period (person-nights) | 28 | 28 |
| Elapsed confirmed coverage from fixture sources | 0 | 6 |
| Elapsed unconfirmed by fixture sources | 7 | 1 |
| Future reserved, not yet received | 0 | 7 |
| Future outside this commitment | 21 | 14 |
| Not confirmed as received | 28 | 22 |

Each requested period partitions into four disjoint evidence/commitment categories in this fixture; the last row is a derived subtotal, not an additional category. Before the period begins there are no elapsed nights. At S6, the two requests total 56 requested person-nights, 6 confirmed, 8 elapsed unconfirmed, 7 future reserved and 35 future outside this commitment. The single offer was for 14; 0 of those nights are unreserved within its original scope. A later provider could address uncovered future nights, but none is observed in this fixture. Do not equate unconfirmed with known deprivation. Do not sum distinct people as though they are one resource or overlapping receipt periods as though both were additional delivery.

After S7, a newly built circle view from authorized facts has only B's 28-night request and 6 confirmed; an observer without A's authorization must not see A's row, private retained record, original 56 total, or revision metadata that leaks A's circumstances. Past authorized viewers may remember earlier totals; withholding a row is not retroactive erasure. If even B's receipt quantities are not authorized for the circle, that derived detail is withheld too; S6/S7 authorized summary quantities are explicit assumptions for this fixture alone. A separate allowed owner could maintain their own authorized view. There is no universal full snapshot delivered to every AI.

## 4. What survives when processes are expanded or collapsed?

Outer process: **address expressed shelter need**. External boundaries: consented request, compatible supply, actual received coverage, remaining condition and relevant authority/currentness. Expand into review/share, discovery, offer/reservation, delivery, observation and optional gratitude only because this trace shows independent state changes at each boundary. Collapse to the outer result without losing the meaning of 6 confirmed, 1 elapsed unknown, 7 future reserved, and 14 future outside commitment for B.

The following coordinates earn consideration because aliasing them would break a concrete checkpoint:

| Needed distinction | Why separate? | Source/ownership question, rather than a new record class by default |
|---|---|---|
| Private account / need / share authorization | S0 vs S1 vs S7; a private account does not authorize a request projection, and a withdrawn share does not erase a need. | VexLife private source and explicit sharing authority, not duplicate conversation in Org. |
| Request identity and intended coverage | S1, S6; equal words/period do not make A and B one occurrence. A correction to a retained request may preserve identity if meaning survives. | Request author; changes in period/need may require renewal/replacement and compatibility review. |
| Offer/resource identity and reservation | S2 vs S3; two matches must not duplicate capacity. | Provider and responsible commitment authority. Match is a relationship/proposal; not another independent resource. |
| Commitment vs receipt and observed fulfillment | S3 vs S4; agreed future help is not lived effect. | Separately attributable provider/recipient observations and accepted commitment source. |
| Observation identity, version, affected scope | S5 vs S6; repeated event must not add 7, corrected fact must not roll back to stale version. | Exact observation owner, revision precedence and provenance; don't impose one global clock or state enum. |
| Audience-specific projection | S7; visibility changes independently of semantic need and actual support. | Projection derived only from authorized facts, with currentness, not a second mutable truth. |
| Gratitude vs witnessed effect | S8; personal expression does not create a verified receipt or obligation. | Author's own expression and separately evidenced claim, if any. |

A need "node" should not encode its person's recognition, private story, available capacity, and full history in one mutable field. A row might be a reference to an existing source; a derived matching edge need not become persistent storage. We have not selected fields, graph database, Kotlin type hierarchy or universal event schema. First ask what would be lost if we remove the distinction. No need to name a separate role/department for every step.

## 5. Compare with the existing architecture, don't copy it

- [Process Family](../src/shared/vex-process-family.mjs) normalizes a narrow `nodeRef`/label node and validates unique nodes and relationship endpoints. A recurring process route may be reusable; **a source-owned receipt or privacy grant is not a new field on every process node**. Resolve actual process occurrences/observations separately before proposing a new Family variant.
- [Screen Lens identity](../src/shared/vexboard-screen-lens-identity.mjs) explicitly separates source-owned stable refs, presentation containment, derived children and runtime instances. The walk requires occurrence identity independent of display and identity/versions of facts, not the exact UI element path algorithm. Two people with identical request text must not be merged; changes to display position/audience cannot replace source identity.
- The VexCompoundRelay and EventsConvergenceRelay lineage in [growable foundations](README.md) suggests preserving independent inputs and recomputing dependent projections with explicit unknown vs observed absence. S6 concerns a receipt source; it must not reset reservation or consent. S7 concerns A's authorization; it must invalidate any dependent view without rewriting B's outcome. Source binding and stale/replay rules still require proof and access checks; the Android relay is not assumed suitable for an organizational allocation ledger.
- [Parallel process walk](PARALLEL-PROCESS-WALK.md): a prepared dish and the request to prepare it have different identity from the kitchen procedure and ingredient/station availability. A single dish cannot satisfy two distinct orders merely because both are compatible; order acceptance != plate delivered != diner satisfaction. Similarly a software artifact/release procedure != a successful delivery to a target instance; the existence of 14 future nights is not a result. These are analogous relationship pressures, not identical quantities or laws (software artifacts may be copied; dishes and exclusive shelter slots are constrained). Reuse the distinctions where true, not shelter-specific semantics in generic code.
- Earlier [VexLife memory exploration](../projects/vexlife-memory-depth-exploration/README.md) addresses source/context retrieval, candidate meaning and acceptance. The private story does not need a new Org memory system; the actual current Product boundary must be verified before integration.

## 6. First result and next earned test

At design level, the checkpoint walk establishes a concrete reason to distinguish **need, share, capacity/offer, commitment, observed effect, and authorized projection**. They change independently, so assume no common mutable state owner without further proof. No named universal Org family is yet necessary. The exercise is hand-walked; arithmetic can be checked deterministically, but it is not a test of privacy enforcement, concurrent reservation or real state processing.

Next: a tiny isolated **synthetic replay/projection fixture** (no live VexLife/VexBoard integration, real records, network or support allocation). Form the minimum serialized specimen and a derived view, replay only the checkpoints that distinguish one relationship from another, then compare a fictional dish order and a bounded software delivery with the same composition question. The executable surface, actual persistence, identity/version contract, atomically authorized reservation and scope-safe aggregation still need agreement and validation before any product effect. Verify: source-qualified identity, same input/replay unchanged, corrected evidence and stale input, no overcommit, unknown vs observed absence, permission change isolates output, scope collapse preserves boundary, no contribution-based priority. If a proposed generic is unnecessary for these tests, omit it. Keep the current human-facing design and VexWork lifecycle untouched.

## 7. Pre-build orientation — what would falsify the approach?

The first executable proof should earn a shared relationship law before a polished lens. Prefer a small deterministic source fixture, its replay/validation and a derived view over a hand-authored interactive graph. A diagram that happens to have the correct connections is not proof that its connections are inherited, current, or recomputable. The current inquiry does not authorize changing the existing runtime; the following is the proposed isolated proof direction, not a committed implementation.

| Question to settle before building | Working answer and concrete disproof pressure |
|---|---|
| What is unique to VexOrg? | Composition from an expressed need through independently owned transformations, support relationships and observed fulfillment. Reuse existing Work lifecycle, process route, memory and evidence navigation instead of creating their counterparts. If a candidate merely duplicates those answers, remove it. |
| Where does reusable meaning live? | Try a small common relationship/convergence law while keeping domain-specific compatibility, quantity, resource and acceptance predicates local. A shelter slot and dish are exclusive in the specified instances, while a software artifact may serve several targets; repeated deployment/acceptance must still be distinct. Reject an abstraction that requires artificial equivalence or subtype exceptions for every specimen. |
| What should be built first? | The smallest local executable trace sufficient for S0–S8, with fixture sources, deterministic observation/relationship checks and projections; then a thin view consuming the result. The repo already uses ES modules and Node's built-in test runner. These make a low-dependency local specimen plausible, without altering existing runtime. Exact implementation placement and admission remain a subsequent decision. |
| What should be declarative rather than rediscovered? | Define stable source/occurrence identities, explicitly expected interfaces/typed relationships where warranted, versions and authorized observation bindings. Derive forward/reverse usage and projection from the declarations. Remove a required relationship or change a producer contract and identify the exact dependent question; a rename should not alter semantic identity, and unaffected relations must retain their valid evidence. Do not treat every graph neighbor as blocked. |
| Does the role own the person or the process? | Neither. An accountable responsibility or execution capability is bound to the transformation in a particular scope; its assignment and actual carrier can change while process definition and acceptance remain distinct. Compare a sole builder/cook with delegated preparation/verification; actor substitution should not erase the event or change the output identity. |
| How does a fresh AI inherit the terrain? | An input snapshot must identify the query/view scope, currentness and authorized source references, and render the exact derived answer/reason or unresolved boundary. Check deterministic answers first (remaining need, committed vs received, affected relation, missing evidence, where to descend). A language model may navigate and explain, not invent connections or produce the semantic source truth. |
| What counts as a privacy proof? | A fake restricted snapshot can test projection and aggregation noninterference, not deployed access control. The entire fictional static fixture may be inspectable in a demo. A real private source must remain at its rightful authorization boundary; hiding data with a UI filter is not security. Do not collect or load actual private data or advertise product-ready privacy from a synthetic check. |
| When is this enough to scale? | Replay same source facts, out-of-order updates, conflicting same-version facts (explicit conflict/authority resolution, not arrival-order truth), correction, an incompatible second reservation, unknown/partial delivery, grant withdrawal, missing/changed relation and actor substitution. Derive a collapsed and expanded view from the same facts without losing outer contracts. Translate the same minimal relationship question into dish and software specimens without forcing shared domain predicates. If these require bespoke map wiring or a second evaluator, reconsider the generic before extending. |

A real implementation would have to earn authentic authorization, concurrency, persistence/recovery, source adapters, privacy and safety guarantees separately. For the first isolated fixture, no accounts, server, production integration, database choice, actual allocations, ranking, or automatic sharing. No new universal Family, workflow engine, ledger or role taxonomy before the contrast earns it. This is a bounded next-proof proposal, not a platform roadmap or a new gate on the existing organization.
