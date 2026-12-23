# VexOrg — intention, fulfillment and sustaining processes

[VXG RealForever]

**Entry F, 2026-12-22 (Pacific).** User-led refinement of the [parallel process walk](PARALLEL-PROCESS-WALK.md) and [origin and growth](ORIGIN-AND-GROWTH.md) hypotheses. Formation inquiry, not a generic API or a fixed organization schema. This entry uses VexLife's continuity purpose and a synthetic meal context as comparative examples; it does not certify an actual user's state, satisfaction, real budget, or release. Entry G [reciprocal support and continuity](RECIPROCAL-SUPPORT-AND-CONTINUITY.md) extends the same hypothesis to contributors as recipients, product stewardship and community connections.

## 1. Abstract the reason for movement, not the implementations

Victor brings the question below the process: what is the recipient's "hunger" (need, desired experience or condition)? The same intentional relationship could be realized by a cook addressing hunger through a meal or a developer/AI building VexLife capabilities toward continuity, being remembered or understood. The desired state may concern listening, seeing, tasting, remembering, comfort, usability, safety or other lived purposes. "Hunger" is a working analogy for an expressed or legitimately established need, not a clinical/psychological classification or an inferred profile of the human. People must retain the ability to describe/contest what they want; some organizational purposes are obligations or collective needs, not an individual's expressed appetite.

Distinguish a current condition, the need/gap, its possible cause(s), the intended condition, the offered value/product/service and the actual realized outcome. A need is not necessarily its root cause. An artifact (software/product/dish) is a vehicle for delivering potential value, not itself proof of realized fulfillment. Avoid requiring a user to name the technical solution; a recipient may supply the desired outcome and constraints because they lack skill, time, tools, or want to delegate. A capable person can also choose a provider. Builders/domain stewards translate intent into an agreed requirement/acceptance question with recipients and recognize independent constraints (authority, standards, safety, resources, feasibility) at rightful boundaries. A preference is not a universal obligation and desire alone cannot authorize an action. A customer/payer, recipient, supplier and authorizer may differ.

```text
recipient's current condition / expressed need
  -> intended difference (the condition that would address the need)
  -> agreed requirements + actual constraints / acceptance conditions
  -> candidate value realization (product/service as means)
  -> needed transformations under governing procedures
  -> output / handoff / use
  -> observation of actual recipient/outcome, unresolved difference and feedback
```

An input can carry a need, request or constraint; the things being transformed may be other inputs (ingredients, source, data, artifact). A recipient's hoped-for experience belongs to the intended output/outcome question, not as an already produced artifact. Separate intention, requirements, realization, output and observation; permit the need to be confirmed, revised, unmet or withdrawn. Verification of requirements is distinct from actual recipient fulfillment. Do not turn "satisfaction" into a score inferred from activity; an observed technical predicate, a declared human experience and an unobserved human condition are different kinds of evidence.

Examples (not empirical claims):

| Relationship | VexLife continuity | Meal |
|---|---|---|
| Recipient current pressure/intention | Someone wants to continue a previous conversation or work trajectory without retelling it; previous truth may require recovery | Someone wants to address hunger / experience a requested dish |
| Intended condition | Authorized relevant continuity is available when needed, and recipient can continue | Recipient receives and can enjoy the requested suitable dish |
| Requirements / constraints | Recover correct current context, preserve provenance and applicable boundaries, avoid fabricated or stale state; actual acceptance belongs to person/owner | Ordered dish, agreed preferences/constraints and applicable preparation/quality conditions |
| Transformation inputs | Durable source/history, current accepted state, available capabilities/runtime; exact software behavior/delivery requirements | Order, recipe version, available ingredients, equipment/capabilities |
| Output / delivery | Working capability and actual recovered context becomes available | Prepared dish handed to recipient |
| Observed outcome | Actual context restored as required; recipient confirms/contests usefulness; evidence may remain incomplete | Receipt and expressed experience where observed; correct preparation does not establish personal satisfaction |

For software, distinguish the product-creation/delivery process from the product's runtime process (recovering context for a specific user). Both serve the higher intent through different relationships; a released capability does not establish a particular recovered conversation. [VexLife A5 release evidence](../projects/vexlife-prod-end-to-end-tests/A5-RELEASE-EVIDENCE.md) is a historical pinned example of a selected continuity evidence boundary, not proof of all human experiences. For cooking, distinguish developing a recipe, preparing a particular ordered dish, serving it and recipient experience. The common relationship law must hold across both.

## 2. Fractal SIPOC: a process fills the gap and serves the next process

Start with a meaningful boundary and ask what output/condition the recipient or consuming process needs, what inputs are available, who or what supplies them, which transformations are needed, and what result is received. This is the user's idea of nested SIPOC (Supplier, Input, Process, Output, Customer/recipient), with intention and evidence retained at each meaningful boundary.

```text
Top-level need -> intended value relationship
                         |
      S -> I -> [P: realize the product/service] -> O -> C
                         |
              expand unresolved/earned interior
                  S -> I -> P1 -> O -> C
                             | accepted/compatible handoff
                       S -> I -> P2 -> O -> C
                               | ...
```

A consuming process creates a **local need** for the output of a supplying process. For instance software verification needs an exact candidate revision; dish assembly needs compatible prepared components. That local intended outcome traces back to the outer need without claiming the same human experience at every inner step. It may also serve several distinct parent/recipient scopes. Avoid treating the parent as an owner of every interior truth or assuming every child output automatically fulfills its parent's outcome. Compatibility, availability, join, version, acceptance, optionality, loop/retry and failure matter. Any relationship may remain unbound, unknown or held. Input/Output relationships can be material (ingredients/dish), semantic (requirements/decision), artifact (code/build), evidence (test observation), capacity (allocated resources), or custody; no one untyped "arrow" implies all. Tools/procedures constrain or enable movement and may not be consumed inputs. Multiplicity and partial/empty input cases require domain-specific law.

A candidate outer software "build" scope can open onto interpreting requirements, selecting or creating the source behavior, implementation, build/compose, verification/test, integration and deployment; exact ordering and whether all are children of build depends on the boundary. Test produces evidence, verification considers compatibility with conditions, confirmation may denote acceptance at its rightful boundary, and deployment is an actual environmental handoff. They can be different responsibilities; not every domain uses the same labels or order. The cooking analogue may expand into prep, transform, combine, check, serve. Both are proposed expansions, not mandatory node templates. Material parallel joins (component assembly) and semantic joins (compatible contributions) need explicit conditions; not everything is sequential. A reusable process definition can have independently scoped occurrences and versions, with source-owned protocols/constraints.

The candidate common generic is **an intentional transformation relationship**: what condition needs to change, under which requirements, by what governed transformation/available inputs, to produce which consumable output, for whom, and how we know the expected condition occurred. The actual data types, checks, roles, movement rules and acceptance criteria belong to the particular domain/process. The generic holds preserved correspondence and validates valid relationships at defined boundaries, not the meaning of hunger or every process recipe. A contained inner SIPOC is a new scope only when its meaningful boundary is needed (see [parallel walk granularity](PARALLEL-PROCESS-WALK.md)). This refines rather than replaces the existing [MetaWalk process candidate](../docs/process/VEX-PROCESS-FAMILY-METAWALK.md), which describes scoped/predicate-evidence process traversal, not the full SIPOC contract.

## 3. Supporting the value process is a different, connected system

The first map is the intention-to-output value path. Realizing its processes often depends on capabilities, people/assignment coverage, infrastructure/tools, inputs, time, authority, evidence and resources. Those supporting relationships have their own intentions, suppliers, processes and products/outputs. They are not automatically inner steps of every consumer.

```text
                        [Outer intent / recipient]
                                   ^
                 [Output -> recipient experience]
                                   ^
                        [Value realization process]
                      /         |           \
            material/input   capability    evidence
                 ^            availability      ^
         [supply process]     ^            [verification process]
                        [sustain capability]
                        /          |         \
              [people/role]   [tools/services] [resource capacity]
                      ^                          ^
          [staff/support processes]      [allocation/accounting]
```

Edges here mean different scoped relationships; the drawing is not a command flow, reporting tree or universal topology. Example: the kitchen needs available potatoes and a functioning station; a purchasing/stock-management and equipment-maintenance process outputs that the resources are available. The development process needs permitted compute, source and build capabilities; separate steward/hosting/tooling processes may provide these. The verification process needs its own capable participant/tools and inputs; its evidence is used by the consumer/acceptance process. Workgraph can track changes to these capabilities/relationships but does not own their material truth. One shared supporting process can serve several value scopes; its outputs must be mapped by distinct consumer/occurrence/capacity constraints, not duplicated at every appearance.

A role is a way of entrusting one or several responsibilities for moving or sustaining processes. The role itself, an assignment, capable participant (human or authorized machine/workforce), authority and actual coverage are distinct. A human is not a role or a consumable resource. Their own needs, consent, workload, availability, compensation, learning, support and well-being matter independently of the process they carry. An organization can create people-supporting processes whose true recipients are the people, not merely a production metric. Automation changes who/what carries an operation and the capability/support requirements; it does not necessarily change the intentional transformation. The parent process should recognize a missing capability without inventing an empty human role or forcing all support to be structurally inside it.

Finance: a responsibility needs sufficiently sustainable capabilities; allocations may enable time/compensation, facilities, supplies and tools. Budget request/authorized allocation, actual availability/spend, compensation obligations, capacity/coverage and realized value are different conditions authored by their rightful sources. A budget isn't automatically available, and an allocation isn't evidence that the process can be fulfilled. Budgeting/finance may receive resource requests/obligations and authorized allocations, and supply availability/commitment/reconciliation evidence. Procurement, staffing and paying obligations are themselves intention-driven processes with input/output/recipient, not a spreadsheet attached to a department. Shared resource capacity/multiple consumers and constraints must be modeled without double-counting. No real pay, finances, person scoring, sensitive telemetry or investment planning in the POC.

## 4. What to earn next in parallel

The abstract candidate has become sharper: root expressed/established need, intended condition, scoped transformation, actual output/recipient and observe/feedback; role and supporting processes connect to (rather than define) the transformation. This is not established yet as a universal schema, a fixed progression for all organizations, or an approved implementation. Keep the source and product semantic ownership relationships from earlier entries.

For the first addressable pair, choose an actual small continuity-related VexLife passage from pinned source (e.g. scoped authorized recovery or its build/verification/delivery; make the selected boundary explicit), and a fictional one-meal fulfillment passage. Map the recipient need/outcome and one nested SIPOC where the output becomes another process's required input. Add one enabling process supplying availability (e.g. required authorized context/resource vs ingredient), one declared carrier change while preserving the process, and one unfulfilled acceptance/unknown evidence case. Demonstrate output != fulfillment and supporting capacity != performance. Then add one cross-scope shared resource/support constraint. Compare what has a rightful existing process-family/routing/graph source with what is missing. The evidence should demonstrate exact typed compatibility and growth/addressability without reimplementing existing Vex infrastructure, not simply draw matching diagrams. Scope/definition/occurrence/perspective, authorization and role ownership remain distinct and may earn more precise representation after this test.

Next edge in VexOrg remains formation/architecture inquiry. No adoption of generic syntax, real-data ingestion, product work, simulation engine or new Work item. Preserve the initial intention/need, earlier process movement and later role/support relations in a coherent source path; no new mandatory taxonomy.
