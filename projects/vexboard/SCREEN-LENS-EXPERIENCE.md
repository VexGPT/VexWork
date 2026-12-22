# Screen Lens — preserved experience and witness routes

[VXG RealForever]

This is the **expected experience** graph of two settled Screen Lens relationships, not a
new Product behavior graph or a second localization catalog. The Lens projects Product
truth; selection, graph camera, and localization preview are VexBoard's read-only inspection
state. Product source, the Lens catalog, and the adapter registry retain their ownership.
The edge refs are stable questions, not stable implementation locations.

## Expected nodes and edges

| Settled node (human / Vex perception) | Cause → next node (edge ref) | What must remain true |
| --- | --- | --- |
| **C0** Screen, expression and projected relationship are chosen; Behavior and Depth have independent cameras. | Pan/zoom → **C1** inspected coordinate (screen-lens.camera.inspect). | Camera describes that graph, not the Product or its DOM instance. |
| **C1** Human is looking deep in the graph; Vex sees the exact face and transform. | Click a node in this same relationship → **C2** selected node and updated inspector (same edge). | Pan, zoom, other face camera and stacked outer scroll survive re-render. Clicking a node is not a request to reset the view. |
| **C2** Selection and viewport remain legible. | Click another node → **C2**; Fit → **C0** (same edge). | Fit is explicit, not an incidental effect of rebuilding HTML. |
| **C1/C2** | Actual split ↔ stacked change → **C0** (screen-lens.camera.layout-change). | Layout is observed from the pair, not guessed from a Product name or DOM identity. Real layout change may refit. Stacked ordinary vertical wheel belongs to outer flow. |
| **C1/C2** | Choose another relationship/expression/screen/build → **C0** in that scope (screen-lens.camera.relationship-change). | Do not leak pan into an unrelated graph. Aggregate descent and explicit port reveal retain their navigation meaning. |
| **L0** Human chooses catalog subject + standing build. | Resolve exact Lens and localization sidecar → **L1** current preview or **L2** honestly unavailable (screen-lens.localization.bind). | For every subject admitted by the producer registry, every catalogued standing build has an inventory and CSVs at that exact repository/subject/build/commit. An absent or mismatched admitted inventory is a failed witness, not successful degradation. |
| **L1** Human can inspect strings, locales and locations; Vex can name their source identity. | Switch project/build → **L0** → **L1/L2**; select string and locale → **L3** exact observed variant + location (screen-lens.localization.switch). | No source mutation, synthetic translations or cross-build binding. Missing locales and unmapped strings remain truthful. |
| **L2** No admitted adapter, or explicitly detached/unindexed request. | Select an admitted standing build → **L0**. | Never substitute another build's inventory or imply Product language support. |
| **L3** Exact source-string identity, locale and element location inspectable. | Select another string/locale or return to selected build → **L1/L3** (same switch edge). | Product owns source and variants; Change Sets remain requests, not Product effects. |

Why: a human inspecting a deep relationship should retain their place while changing their
question; a reviewer inspecting localization should know whether the artifact belongs to the
same revision as the displayed Product. A fresh AI must distinguish a UI lifecycle transition
from a Product source/currentness transition.

## Source / proof traversal

The stable edge refs above name the executed browser witness
[scripts/prove-screen-lens-experience.mjs](../../scripts/prove-screen-lens-experience.mjs).
The catalog and producer registry supply the subjects/builds for localization routes.
No historical Product SHA is the expectation itself; see [PROJECTS-AND-BUILDS.md](PROJECTS-AND-BUILDS.md).

| Command | What it witnesses | What it does not witness |
| --- | --- | --- |
| npm run review | Existing full deterministic review and coverage floors, catalog/Lens provenance, all admitted localization build identities and deterministic CSVs, current component inventory. | Lived camera state or remote Product extraction completeness. |
| npm run localization:check | Fetch exact catalog commits and regenerate **all standing builds for every supported localization adapter**, checking JSON + both CSVs. Reads committed git objects, not mutable worktrees. | Product runtime locale behavior or translation quality. |
| npm run lens:experience | Real local Chromium, pointer pan/zoom/node selection, independent face and layout scope, direct opening and project/build switching, observed locale and location, intentional unindexed subject. | All Product actions, historical commits, other browsers/devices, formal QA or merge authority. |

Local browser setup: npm ci, then npx playwright install chromium (or set
CHROMIUM_EXECUTABLE to an installed Chromium executable). The test serves only the candidate's
static tree on loopback. Nonlocal resources such as fonts are blocked so external availability
cannot determine the result. No Product runtime effects are executed.

### Dynamic source movement

1. Use the existing Lens generator to move Main, or promotion with acceptance evidence.
2. Run npm run localization:build and npm run components:build. Commit the coherent
   catalog/Lens/sidecar/derived component set, not just a pointer. The generator supports
   explicit --subject and --build; the normal command covers all admitted standing builds.
3. Run all three witness commands above. Stale/missing sidecars, mismatched pins and stale
   derived projections fail proof. Do not hand-edit generated files or re-pin Product to
   make a check pass.
4. A newly admitted adapter inherits standing builds from the catalog. If Product changes a
   source format, change that producer and its adapter tests. If shared inspection lifetime
   changes, change the frame and its browser witness.

The GitHub workflow **VexBoard Screen Lens Integrity** runs these routes for PR exact head,
accepted main push, and manual dispatch. It deliberately has no path filter: the graph crosses
renderer, catalog, adapters, Product pins, generated inventories and downstream projections.
The same commands are first-class host commands; CI is an execution surface, not a new
authority. The manual detached Android Lens workflow remains separate.

## Vex Relay continuation / integrity witness

Use the existing [quality review](../../docs/process/QUALITY-REVIEW.md),
[operating profiles](../../docs/foundation/OPERATING-PROFILES.md), and
[integration process](../../docs/foundation/REPOSITORY-INTEGRATION.md).
Do not invent another Relay envelope or completion vocabulary.

- Bind repo.vexwork, base/head/tree, affected graph edge refs, Product catalog
  commits/blob identities, and exact proof commands before execution.
- Map npm run review to SOURCE_OWNER_REPOSITORY, npm run localization:check to
  SOURCE_OWNER_BEHAVIOR (exact extraction/currentness), and npm run lens:experience to
  SOURCE_OWNER_BROWSER. Use the relevant edge refs as predicate refs; retain command exit
  codes, tool versions, logs and observed outcomes, not just a green workflow.
- A GitHub run/artifact or a host return through the existing VexRelay
  ExactHeadSourceOwnerProof recipe is evidence for that exact candidate. Failed,
  skipped, missing or stale evidence is not a pass. If host execution is needed use the
  existing assisted-host workflow and canonical recipe/RETURN consumer. Do not claim
  TERMINAL_LOCAL_RETURN without validated terminal carriage.
- Exact SourceOwner evidence is not IndependentAssurance, formal approval, or
  CurrentMainCompositionProof. Preserve reusable exact evidence; the Integration Steward
  proves composition against then-current main, services the queue, merges only with
  authority, and checks accepted-main post-merge evidence.

Completion for this slice: both original scenarios fail on the prior implementation and pass
on the exact candidate, counterpart routes remain true, the three commands have current
retained evidence, and the existing lifecycle decides whether to accept the candidate.
Pending or failed proof must remain visible as such. Required-check/branch protection policy
is a separate owner decision; a checked-in workflow alone cannot prevent a privileged merge.

<!-- [VXG RealForever][VEXWORK][VEXBOARD][EXPERIENCE] -->
