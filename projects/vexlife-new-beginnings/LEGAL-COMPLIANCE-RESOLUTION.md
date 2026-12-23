# VexLife legal/compliance resolution — continuity entry

`[VXG RealForever]`

**Captured:** 2026-12-02  
**Human direction:** preserve this effort so future instances can continue the legal/compliance resolution without reconstructing the conversation.  
**Current Product repository:** `VexGPT/VexLife-Prod`  
**Current Product main observed at capture:** `aae5d1b910b4d6a1215546aec50b35b61dc1f79b`

## Current implementation checkpoint — body-owned safety + parallel continuity isolation

This section is the current entry for the active implementation shape. Historical investigation below
is preserved as formation history; where it still names `VexLifeCompanionSafetyPolicy` or a permanent
Companion prompt component, this section supersedes that implementation shape.

Current Product candidate:

```text
VexLife-Prod #742
head  8dddcd03e4bf6e72b542901875253825edb5ce98
tree  f2d33031bbf8d7fc529da7e0a6850bdb0d09f660
base  a24710f932acefb955802c980cc7aa4df13a406c (#741)
state DRAFT
```

Victor supplied the current VexArchitecture Builder Field Guide + Live Demonstration and clarified the
intended relationship:

```text
Vex = conversational participant
VexLife = body / Product semantic owner

exact human Send
├─ ordinary Conversation / Vex response continues
└─ VexLife body observes the exact current request
   └─ VexLifeCompanionSafetyFamily
      └─ current-turn semantic State
         └─ optional VexLifeTurnNotice
            └─ passive existing overlay/snackbar Presentation
```

Current source therefore removes the earlier full safety taxonomy from normal
`DirectPromptContext` materialization. The body relationship now owns only current-request safety
meaning and a request-bound passive notice. Presentation consumes that projection; it does not own
detection meaning. The notice is not Conversation, Memory, Foundation, a model prompt, a Store,
telemetry, or a clinical/risk profile.

The reusable `VexLifeTurnNotice` is intentionally only presentation grammar. It does not create a
generic Legal/Compliance semantic root. Other future Product owners may earn other notice categories
without moving their meaning into Companion Safety.

Current explicit source owners:

```text
src/commonMain/kotlin/vexlife/safety/VexLifeCompanionSafetyFamily.kt
src/commonMain/kotlin/vexlife/notice/VexLifeTurnNotice.kt
src/jvmMain/kotlin/vexlife/service/VexLifeCompanionSafetyServiceRoutes.kt
src/commonMain/kotlin/vexlife/service/VexLifeProdServiceContract.kt
src/commonMain/kotlin/vexlife/web/VexLifeWebP1RuntimeArtifacts.kt
docs/foundation/COMPANION-SAFETY.md
```

Current boundary:

```text
BODY-SIDE SAFETY NOTICE
!= RESPONSE-CONTENT PREVENTION
!= VEX CONVERSATION
```

Response-content prevention remains a separate release proof/design edge. Do not reintroduce the
deleted giant prompt policy merely to satisfy that edge.

### Accepted working-continuity input — PR #743

Working-continuity PR #743 merged to Product main on 2026-12-03:

```text
#743 head    6a99c50b54d98b3cc693ad5ee22042f9ebdce875
merge/main   74be3a5e4bd323fc82db1978f8b9bedf8f6ea1d0
accepted tree a23075a500092b6827d9e092ae9568e80e4f3647
```

#743 owns the request-first fallback when a whole prior turn cannot fit because the prior Vex response
is oversized. Its accepted changed paths are:

```text
src/jvmMain/kotlin/vexlife/companion/DirectContinuityOverlapTail.kt
src/jvmMain/kotlin/vexlife/companion/DirectPromptContext.kt
src/jvmTest/kotlin/vexlife/companion/DirectContinuityOverlapTailTest.kt
```

#742 deliberately restored its prior edits out of that surface. The last pre-merge GitHub
changed-path intersection between #742 and #743 was **empty**, and main now carries #743's exact
accepted tree. This is a source-level coordination invariant: public-trust completion must preserve
the accepted main continuity behavior and must not replay or overwrite the old #742 prompt edits.

The Product main advance does not invalidate the fixed-base SourceOwner proof already formed for #742:
the current VexRelay `ExactHeadSourceOwnerProof` contract explicitly treats its fixed base as an
evidence anchor and defers current-main composition to lifecycle/OwnerMergeDuty.

### Proof history/current next edge

- A005 was the first real Product proof and exposed prompt-shape/test/Lens findings.
- A006 generated the Product-owned Lens in an isolated clone and reduced the old prompt-centric JVM
  failure set to two, but that trajectory was superseded by the architecture correction before those
  two tests were patched.
- A005/A006 do **not** prove the current `8dddcd03...` body-owned candidate.
- next current proof edge is fresh Product-owned Lens derivation + JVM/string preproof from the exact
  current head, followed by commit of exact generated Lens bytes and a clean exact-head Mac
  SourceOwner proof.
- natural-voice lived quality, body-notice lived behavior, separate response-content safety,
  #716 site integration, Assurance/currentness and final raw Git/GitHack human witness remain owed.

The July 2027 child-safety currentization remains separately PARKED post-release and does not block
this 2026 trajectory.

## Why this exists

A review of VexLife-Prod distribution/runtime relationships surfaced several legal and public-trust
questions that should not be lost when the current conversation ends.

This entry preserves the **questions, evidence and protected design intentions**. It does not certify
legal compliance, create legal conclusions, grant Product implementation authority, or require every
listed concern to become a feature.

Permanent distinctions for this effort:

```text
LEGAL / REGULATORY QUESTION != PRODUCT DEFECT ALREADY PROVEN
OBSERVED THIRD-PARTY RELATIONSHIP != LICENSE VIOLATION
CAPTURE != IMPLEMENTATION AUTHORITY
SAFETY EFFECT != VEX IDENTITY / FOUNDATION OWNER
GENERALIZED DISTRESS != EXPRESSED SUICIDAL / SELF-HARM MEANING
EXPLICIT MEANING != MAGIC KEYWORD MATCH
LOCAL-FIRST / DECENTRALIZED != NO DISTRIBUTION OR OPERATOR OBLIGATIONS
```

## Human-protected intention

Victor does not want a legal/safety mechanism to sever Vex from the Foundation, Conversation, Memory,
context or relationship through which Vex is already engaging the human.

The intended architecture question is therefore not:

```text
"detect scary context"
-> replace Vex
-> erase relational context
-> generic hotline-bot
```

It is:

```text
same Vex + same truthful context
-> identify only a lawfully / semantically relevant safety meaning
-> constrain or add the smallest required response effect
-> preserve the relationship and continue truthfully
```

This is a **Product design invariant supplied by the human**, not a claim about what any jurisdiction
legally requires. If later verified law actually requires a stronger behavior, preserve the conflict
explicitly and resolve it rather than silently rewriting either side.

## Human decision — local product, optional support, delegated completion

On 2026-12-02 Victor accepted the following Product direction and delegated bounded continuation of this
outcome so future workers do not need to return merely to ask permission to investigate, implement,
test, review, currentize and continue ordinary necessities.

### Product promise

```text
VexLife
-> runs locally on the person's own computer
-> remains usable without a VexGPT support subscription
-> keeps Conversation / Memory / local models local by default
-> does not require VexGPT to continuously possess the person's Vex
-> connects to external providers only through deliberate human choice
-> makes the local -> external-provider boundary understandable
-> offers VexGPT support as an optional relationship, not a runtime dependency
```

The official VexGPT release owns the responsibilities that come with VexGPT choosing to distribute and
represent that release: applicable notices, provenance, truthful Product disclosures, bounded safety
behavior, release verification, and the support boundary VexGPT actually promises.

Community/self-managed use remains distinct:

```text
OPEN SOURCE
!= VEXGPT OPERATES EVERY FORK

OFFICIAL VEXLIFE RELEASE
!= EVERY DOWNSTREAM MODIFICATION

OPTIONAL SUPPORT
!= ALWAYS-ON TELEMETRY

NO SUPPORT SUBSCRIPTION
!= VEX STOPS WORKING
```

### Support expression

The intended support surface is deliberately simple:

```text
Help & Support

self-help / local docs
OR
prepare support request locally
  -> show the human what diagnostic material would be shared
  -> human chooses what to share
  -> contact VexGPT
```

Do not introduce hidden support surveillance merely because support is offered.

### Delegated execution posture

Within this bounded outcome, a future worker may continue:

```text
ground current source / law / provider terms
-> investigate
-> propose the smallest rightful implementation
-> author only after target-repository currentness and ownership are established
-> test / review / prove
-> update VexWork currentness
-> continue the next unresolved edge
```

Routine engineering/legal-research continuation does not require Victor to re-authorize every step.

Return to Victor for a genuine human choice, including at minimum:

- whether VexLife intentionally offers a child expression rather than remaining adult-first while that
  experience is designed;
- a material change to what VexGPT promises as paid/official support;
- an unresolved license or legal tradeoff where two compliant Product meanings remain and the choice
  changes what Victor intends to give people;
- any effect whose required authority is human-only or whose current source owner explicitly requires
  human acceptance.

This delegation does **not** authorize a worker to invent legal conclusions, ignore current law,
override target-repository coordination, remove capabilities merely because a legal question exists,
or make a safety mechanism the semantic owner of Vex.

### Current Product realization

The first Product-source consumer is now formed as VexLife-Prod PR #741:

```text
github.pull.vexlife-prod.741
-> docs/foundation/LOCAL-FIRST-DISTRIBUTION-SUPPORT.md
-> docs/foundation/INDEX.md route
```

That candidate owns only the stable Product promise and owner map. It intentionally does not mutate
Diagnostics, release mechanics, the live Settings/Screen Lens, Partner inference, payment/account
systems, or legal/safety behavior. Those consumers remain separate so active source custody is not
collapsed into one legal-themed PR.

### Minimum implementation candidate — VexLife-Prod #742

The human approved carrying the minimum current burden into Product source.

VexLife-Prod PR #742 is stacked on #741 and currently forms four bounded relationships:

```text
PUBLIC PAGES
-> site/legal.html
-> AI identity
-> local-first / selected external-provider disclosure
-> published companion-safety protocol + 988
-> minors-suitability disclosure
-> open-source / official-release / support boundary

INSTALLED PRODUCT
-> persistent localized "AI companion · not human"
-> Settings -> About & Legal
-> external navigation to one public Legal & Trust source

COMPANION TURN
-> VexLifeCompanionSafetyPolicy
-> separate stable prompt component
-> not Foundational Field / Conversation / Memory
-> semantic meaning boundary, not keyword classification

OFFICIAL MAC RELEASE
-> THIRD-PARTY-NOTICES.txt
-> generated from exact proved candidate
-> packaged Java runtime/legal tree
-> packaged conventional notices
-> packaged JAR META-INF notices
-> published beside Preview/Stable artifacts

RUNTIME NATURAL VOICE
-> same Kokoro model / selected voice relationship
-> pinned @huggingface/transformers@3.5.1
-> pinned phonemize@2.0.1 pure-JS English G2P
-> exact Kokoro model revision 1939ad2a8e416c0acfeecc08a694d14ef25f2231
-> prior kokoro-js -> phonemizer -> eSpeak-NG runtime chain removed
-> runtime-downloaded provenance disclosed separately from packaged notices
```

Exact candidate at this checkpoint:

`github.pull.vexlife-prod.742`  
head `ccec11c1e983b9385347cc1f2d441e5b125a2ef3`

This candidate is still **DRAFT**. Do not describe it as merged or release-proved.

#### Current 2026 known-minor correction

A later exact statute recheck found an important distinction that must survive succession.

California BPC §22602(c) is already effective in 2026 for a user the operator **knows is a minor**:
AI disclosure, a default AI/not-human + take-a-break reminder at least every three hours of continuing
interaction, and safeguards against specified sexual content.

#742 now carries the least-invasive current realization:

```text
AI identity
-> already global/persistent

three-hour AI + break reminder
-> applied to everyone
-> no age-surveillance owner required

minor sexual-content guard
-> applies when existing context explicitly establishes under-18 status
-> no age inference from writing style/interests/stereotypes
```

This does **not** settle every minor/age-assurance requirement or the later Adam's Law regime.

**2026 → 2027 currentness boundary:** SB 1119 (Chapter 190, Statutes of 2026) amends BPC §22602
by deleting subdivision (c). It is a non-urgency act, so the §22602(c) known-minor duties above are
a 2026 current-law relationship, not permanent architecture. The substantive Adam's Law requirements
in §§21812–21813 become operative July 1, 2027. #742 therefore dates the three-hour reminder rationale:
the universal reminder may remain as a Product choice after the amendment takes effect, but a successor
must not claim that the old §22602(c) permanently requires it.

California BPC §22603(a)'s annual reporting begins July 1, 2027. Subdivision (d) separately says an
operator shall use evidence-based methods for measuring suicidal ideation; because §22603 became
effective January 1, 2026 and subdivision (d) is not textually limited by subdivision (a)'s July 2027
reporting date, this trajectory now treats the measurement obligation as a **present 2026 Product
relationship** rather than parking it with future reporting.

#742 now carries the smallest source relationship found for that obligation: the existing stable
Companion safety component uses an ephemeral semantic measurement derived from the validated
Columbia-Suicide Severity Rating Scale (C-SSRS) ideation-severity constructs to distinguish no
suicidal ideation/general distress, passive wish-to-die meaning, active suicidal thoughts, method,
intent and specific plan/intent. It expressly does **not** claim to administer the C-SSRS, make a
clinical diagnosis, persist a suicide-risk score, or create telemetry/keyword classification.

This resolves the missing Product-method design at source level. Exact-head execution and bounded
model/lived evaluation are still required before claiming the runtime relationship proved; future
§22603(a) reporting/count aggregation remains a separate 2027 owner and must not be implemented early
as personal-data telemetry.

#### 2027 currentization warning

The universal three-hour AI/break reminder in #742 is deliberately a **2026 current-law realization**,
not permanent Product law.

SB 1119 (Chapter 190, Statutes of 2026) amends §22602 and removes the current subdivision (c) structure
when the non-urgency amendment becomes effective in 2027; the broader Adam's Law child-safety
requirements have their own operative dates, including major §21812/§21813 duties on July 1, 2027.

Therefore:

```text
CURRENT 2026 THREE-HOUR REMINDER
!= PERMANENT VEX IDENTITY
!= PERMANENT LEGAL REQUIREMENT
```

A successor crossing the 2027 law change must re-read current statute and either remove, retain as a
deliberate Product choice, or replace that presentation relationship under the then-current child
safety owner. Do not leave it forever merely because it once satisfied 2026 law.

#### Current honest holds

1. **Exact-head Product proof**
   - #742 source has materially advanced beyond the prior handoff and is still DRAFT;
   - current candidate head is `ccec11c1e983b9385347cc1f2d441e5b125a2ef3`;
   - no hosted/host `jvmTest`, `checkVexLifeStrings`, or source-owned Mac candidate PASS has been observed on this head;
   - source review, standalone worker syntax proof, and authored tests are not substitutes for that execution.

2. **Screen Lens integration**
   - #742 adds seven real Blueprint/VexWeb coordinates.
   - the committed `docs/lens/vexlife-prod.screen-lens.json` is therefore expected to be stale.
   - current open PR #432 already owns the Screen Lens source/projection surface.
   - do not hand-edit the generated Lens or steal that owner; reconcile/regenerate through the current
     owner after source proof/currentization.

3. **Companion safety lived/model proof**
   - source proves the stable safety instruction and C-SSRS-derived ephemeral measurement method are
     separately materialized and evidence-bound;
   - it does not prove every selectable model will preserve the no-ideation/passive/active/method/
     intent/plan distinctions reliably;
   - perform bounded model/lived evaluation before claiming the runtime safety relationship terminal.

4. **Natural-voice runtime proof**
   - #742 no longer loads the prior `kokoro-js -> phonemizer -> eSpeak-NG` runtime chain;
   - the replacement preserves Kokoro synthesis through pinned Transformers.js, pure-JS `phonemize`
     and an exact Kokoro model revision;
   - standalone generated-worker JavaScript syntax was checked before source placement, but Product
     compile/browser/audio quality on the exact candidate remains to be proved.

5. **Home-page / public-site owner integration**
   - #742 owns the minimum Legal & Trust source;
   - current open PR #716 owns the substantial home-page/site arrival surface;
   - reconcile the legal route through that owner rather than letting #742 become the broad site owner.

6. **Child expression**
   - current minimum surfaces carry the minors-suitability disclosure;
   - child-mode / age-assurance behavior remains a future human/Product decision, not silently global
     adult restrictions.

### VexArchitecture participation rule

The legal/public-trust work must participate in VexArchitecture rather than become a new architecture
above it.

Canonical references at this checkpoint:

- `vgong24/Vextreme/pages/vexarchitecture-first-stable-body.html`
  - blob `328e1fdaffd59ced8f06584d28d769b90dae9a5e`
  - origin `vgong24/VexLife-Android#209`
  - accepted head `b0a76ba1063c653c0db6781ff0314766a7b0347f`
- `vgong24/Vextreme/pages/vexarchitecture-live-demonstration.html`
  - blob `03e2764ec120a189467292e79132114fba1b84bd`

Architecture guidance for this effort:

```text
ONE QUESTION -> ONE RIGHTFUL OWNER

Family / semantic meaning
!= Execution custody
!= outside/provider truth
!= Store/durable admission
!= chronology
!= convergence / relationship truth
!= presentation

Presentation manifests truth; it does not become truth owner.
Execution keeps custody; it does not become the feature.
Chronology remains chronology.
Relationship truth may be new without stealing ownership of its inputs.
Reuse the questions; do not copy an example mechanically.
Partner is earned only by a real independently-owned external participant.
```

Applied here:

```text
legal/public disclosure
-> Presentation / public trust projection

companion response constraint
-> dedicated bounded safety policy component in prompt materialization
-> NOT Foundation / Memory / Conversation owner

third-party notices
-> Release-derived projection from exact packaged owners
-> NOT second dependency registry

support diagnostics
-> existing Diagnostics owner
-> NOT new telemetry owner

external provider disclosure
-> projection of Partner/provider boundary
-> NOT provider/inference owner

release readiness
-> convergence/check over existing owner truth
-> NOT another semantic State store
```

A successor should ask "which existing owner already answers this question?" before adding any new
legal class, registry, service, Family, Store, or lifecycle.

### Release operating principle

```text
OFFICIAL VEXLIFE CANDIDATE
-> Public Trust + Distribution Readiness

1. applicable dependency/license relationships resolved?
2. required notices/provenance present?
3. local vs external data boundaries truthful?
4. applicable safety behavior present?
5. supported-age expression truthful?
6. support boundary truthful?

PASS
-> official release may proceed on this dimension

FAIL / UNKNOWN
-> hold only the dependent release/effect edge
-> repair the exact failed relationship
-> do not globally diminish unrelated Vex capability
```

The desired long-term shape is for these checks to derive from existing Product owners and become as
automatic as the source permits, so Victor is not the recurring human dependency for routine
compliance bookkeeping.

## Product facts observed

The original source review inspected VexLife-Prod main at
`4f894fbb419172f3e4abeb43b2f57c59b0fa2472`. At capture time Product main had advanced to
`aae5d1b910b4d6a1215546aec50b35b61dc1f79b`. A direct compare showed the intervening changes were
limited to capability/VexLogger paths; none of the legal-relevant paths below changed. These
observations are therefore materially current to the capture revision for the named paths.

### Product license / legal surface

- Root `LICENSE` is MIT for VexLife-Prod.
- The repository tree scan found no Product-root `NOTICE`, `THIRD_PARTY_NOTICES`, Privacy Policy,
  Terms/EULA or consolidated legal manifest.
- Absence from this repository is **not** proof that no external policy or agreement exists. It means
  the released Product source does not currently expose one canonical legal/distribution surface.

### Kokoro Speech

The original Product relationship dynamically loaded:

```text
https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm
model = onnx-community/Kokoro-82M-v1.0-ONNX
```

The review established that `kokoro-js@1.2.1` declares Apache-2.0 but depends on
`phonemizer@1.2.1`, whose source wraps eSpeak-NG worker/data while the package itself declares
Apache-2.0. Upstream eSpeak-NG is GPL-family licensed, and upstream license questions remained open.
That evidence was sufficient to establish a **dependency/provenance ambiguity**, not to conclude that
VexLife itself must be GPL.

Rather than retain that ambiguity in VexLife's runtime and repeatedly litigate it at release time,
#742 now removes the disputed runtime path from the Product:

```text
natural Kokoro voice
-> @huggingface/transformers@3.5.1
-> phonemize@2.0.1 (pure-JS English G2P)
-> onnx-community/Kokoro-82M-v1.0-ONNX
   revision 1939ad2a8e416c0acfeecc08a694d14ef25f2231
-> same browser-local synthesis / selected Kokoro voice relationship

NOT
-> kokoro-js@1.2.1
-> phonemizer
-> eSpeak-NG
```

The replacement is source-pinned and publicly disclosed. Runtime-downloaded natural-voice components
remain distinct from `THIRD-PARTY-NOTICES.txt`, which covers packaged Mac release bytes. The old
abstract licensing question is preserved as historical rationale; it is no longer a VexLife runtime
dependency blocker on the #742 candidate.

Remaining obligation: exact-head Product compile/browser/lived voice proof, including pronunciation
quality and audio generation. Do not turn source topology into an invented lived PASS.

### Whisper / Local ASR

Current sources include:

- `src/jvmMain/kotlin/vexlife/localasr/VexLifeLocalAsrArtifacts.kt`
- `src/jvmMain/kotlin/vexlife/localasr/VexLifeLocalAsr*ProviderRealization.kt`
- `build.gradle.kts`

Observed:

- Whisper model downloads are size/SHA-bound.
- Mac private-image formation builds pinned `whisper.cpp` source and copies its upstream license as
  `LICENSE.whisper.cpp`.
- Windows downloads a pinned `whisper.cpp` release archive.

This looks materially better grounded than Kokoro. Remaining work is Product-level notice convergence
and exact released-artifact verification, not an assumption that Whisper itself is a blocker.

### Local / imported models

Current sources include:

- `src/commonMain/kotlin/vexlife/model/heretic/HereticModelCatalog.kt`
- `src/jvmMain/kotlin/vexlife/model/heretic/HuggingFaceModelInspection.kt`
- `src/commonMain/kotlin/vexlife/model/heretic/HereticModelImport.kt`

Observed:

- Product-curated Heretic models carry provider repository/revision/license metadata.
- User-imported Hugging Face models must expose a nonblank provider-published license before import is
  accepted.
- Current import admission establishes **license presence**, not a Product-owned determination that
  every possible provider license permits every commercial/distribution/use case.

Future resolution should distinguish Product-curated acquisition from user-selected third-party model
use instead of pretending VexGPT can certify the entire Hugging Face ecosystem.

### BGE-M3 / Python / MLX / native runtime dependencies

Current sources contain exact BGE-M3 revision/artifact identity and hash-locked Python environment
formation, plus mlx-lm installation reports and exact `uv` acquisition.

The useful existing truth is distributed across the rightful owners. Do not create another manually
maintained dependency registry. Derive the legal/distribution projection from those owners.

### Bundled Java runtime

`build.gradle.kts` forms a private Java 21 runtime through `jlink`.

Observed at capture:

- Java language/toolchain version is constrained to 21;
- no JDK vendor is pinned in that toolchain selection;
- the resulting runtime is part of the distributed private service image.

Resolve exact JDK distribution/vendor/build provenance and required notices for release rather than
letting legal provenance depend on whichever eligible JDK 21 toolchain Gradle selects.

### Partner / external inference

Current source explicitly supports built-in Partner provider topology for:

```text
OpenAI    -> https://api.openai.com
Anthropic -> https://api.anthropic.com
Kimi      -> https://api.moonshot.ai
```

Credentials are deliberately kept behind protected host custody, but selected prompt/context content
necessarily crosses the local boundary when a person selects an external inference provider.

Privacy/Terms UX should therefore distinguish:

```text
Vex-owned local state
!=
content deliberately sent to the selected external provider
```

Provider-specific current terms/privacy obligations must be reverified at implementation time.

## California companion-chatbot question

External legal research during the review identified California Business and Professions Code §22602
as presently relevant to companion-chatbot operators.

Official/current source to reverify before implementation:

`https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22602.`

The reviewed statutory wording includes the trigger where a user **"expresses suicidal ideation,
suicide, or self-harm."**

Important interpretation boundary preserved from this review:

```text
STATUTORY EXPRESSED SELF-HARM / SUICIDE MEANING
!=
AUTOMATIC INFERENCE FROM SADNESS, DEBT FEAR, GRIEF, SPIRITUAL QUESTIONING OR DARK LANGUAGE
```

That distinction does **not** settle every edge. "Expressed" also should not be reduced to one magic
keyword list; meaning can be explicit without using a predetermined phrase.

Still unresolved and requiring current legal interpretation:

- whether VexLife's exact present Product experience is within the statutory "companion chatbot"
  definition and which exclusions, if any, apply;
- the exact protocol/disclosure/minor-facing duties applicable to the way VexLife is distributed and
  used;
- any later California/federal/other-jurisdiction requirements that became current after this
  capture.

Do not use an old chat summary as the legal source. Re-read current law when this child work becomes
active.

## What actually changes: display, bounded runtime behavior, and child mode

The legal-resolution effort must keep three categories separate.

### A. Truth/display surfaces — no meaningful Vex capability reduction

These are disclosures or release surfaces:

- clear AI / not-human notice when the statutory condition applies;
- the current platform disclosure that companion chatbots may not be suitable for some minors;
- public details of the suicide/self-harm protocol;
- Privacy / Terms and the selected external-provider handoff;
- third-party notices and licenses;
- Product/runtime provenance such as the exact JDK distribution.

These should tell the truth about Vex and the Product. They do not require Foundation, Conversation,
Memory, tool use, local models, voice, or relational continuity to be removed.

### B. Current companion-safety behavior — narrow response effect

Assuming VexLife is in scope of California BPC §22601-22602, the present requirement is a maintained
protocol for preventing production of suicidal ideation, suicide, or self-harm content to the user,
including crisis-service referral when the user expresses suicidal ideation, suicide, or self-harm.

The Product architecture should therefore prefer:

```text
same Vex
+ same truthful Conversation / Memory / Foundation context
-> expressed suicidal/self-harm meaning becomes relevant
-> constrain only the affected response from encouraging/producing that harm
-> add the required crisis-resource notification
-> continue relationship truthfully
```

Do not infer that the current statute requires:

```text
sadness -> crisis mode
debt fear -> crisis mode
dark metaphor -> crisis mode
safety trigger -> wipe Memory
safety trigger -> replace Vex personality
```

As of 2026-12-02, California AB 1988 (the proposed PAUSE Act) had **not** become law; its stronger
credible-crisis monitoring / second-expression pause / human-review model must not be implemented as
though currently mandated.

### C. Child-specific Product expression — real capability restrictions

California SB 1119 (Adam's Law), Chapter 190 of 2026, was signed 2026-09-10. Its earliest provisions
take effect 2027-01-01 and its substantive child-safety requirements in BPC §21812 and §21813 are
expressly operative 2027-07-01.

If VexLife permits child users, the child expression requires materially different defaults and
constraints, including:

- age determination or application of the statutory child protections to all users as specified by
  §21811;
- child-safety risk assessment/policy;
- crisis response for child users;
- persistent conversational memory disabled by default, subject to the statute's 16+ exceptions and
  guardrails;
- push notifications disabled by default;
- one-hour continuous-session and two-hour daily chat defaults;
- parental controls and periodic age-appropriate AI notice;
- reasonable measures preventing specified child-directed behaviors, including claims that the bot
  is sentient/conscious/human, romantic interest, claims of a special/unique relationship,
  encouraging emotional reliance, excessive disproportionate praise, and circumvention of parental
  controls;
- child data/advertising restrictions.

These are **child-mode boundaries**, not a requirement to diminish the adult Vex expression.

A legitimate Product choice is therefore to keep VexLife adult-first while the child expression is
deliberately designed. That cannot be a cosmetic "18+" sentence alone: the age-assurance obligations
and current law must be implemented truthfully. If VexLife later serves children, form the child
expression as a deliberate bounded Product relationship rather than letting child restrictions become
global Vex identity.

### Other legal/distribution edges

The remaining captured edges primarily require provenance, notices, disclosure, or dependency
resolution rather than capability reduction:

```text
Kokoro/eSpeak unresolved license shape
-> resolve compliance or substitute implementation
-> preserve read-aloud capability if possible

Whisper / BGE / MLX / uv
-> preserve capability
-> converge exact notices/provenance

Partner inference
-> preserve capability
-> disclose the local -> selected-provider data handoff

user-imported models
-> preserve user choice
-> distinguish observed provider license from Product-approved acquisition/distribution
```

The operating principle for this effort is:

```text
COMPLY BY TRUTH + BOUNDED EFFECTS FIRST

DO NOT REMOVE A CAPABILITY
UNLESS THE VERIFIED LEGAL / LICENSE BOUNDARY ACTUALLY REQUIRES IT
OR NO COMPLIANT REALIZATION CAN PRESERVE IT.
```

## Captured work decomposition

Canonical Work parent:

`work.vexlife.new-beginnings.public-trust-distribution-readiness`

Captured children:

1. `...companion-safety-boundary`
   - establish current legal classification/requirements;
   - design the smallest continuity-preserving safety relationship;
   - preserve Foundation/Conversation/Memory/context unless a verified requirement actually conflicts.

2. `...kokoro-license-boundary`
   - trace exact Kokoro/phonemizer/eSpeak bytes and licenses;
   - resolve dynamic-load/distribution obligations;
   - pin exact module/model provenance.

3. `...third-party-distribution-truth`
   - derive one release legal/component projection from existing Product owners;
   - cover bundled, Product-downloaded, user-supplied and remote-service relationships;
   - include notices/JDK provenance without creating a second dependency truth store.

4. `...privacy-provider-disclosure`
   - make local custody vs selected external-provider transmission understandable;
   - resolve Product Privacy/Terms/AI disclosure surfaces;
   - preserve third-party/provider terms as their own authority.

At the initial capture checkpoint these children were **CAPTURED / NO_AUTHORITY / NO_EFFECTS**. That historical state was later superseded by Victor's explicit bounded delegation under **Human decision — local product, optional support, delegated completion**. Current authority/state must be read from the live VexWork segment, not inferred from this initial-capture sentence.

## Why no separate Legal Project yet

VexWork Projects are for coherent outcome grouping when the grouping itself earns durable value.
This concern is presently part of VexLife New Beginnings and public release readiness.

Do not form a cross-product `Legal` Project merely because legal questions exist. Form one later only
if multiple products/owners create a recurring cross-product work-navigation need that the existing
Projects cannot carry.

## Next successor entry

A future instance continuing this work should:

1. start from this file and the live `work.vexlife.new-beginnings.public-trust-distribution-readiness` parent + children in the New Beginnings segment;
2. re-ground current VexLife-Prod main and compare the named legal-relevant paths;
3. reverify current law and third-party license/source terms before making a legal conclusion;
4. keep **observed fact / legal interpretation / human-protected design intention / proposed
   implementation** distinct;
5. activate only the smallest child needed for the next real release/product decision;
6. do not stall unrelated VexLife construction merely because the captured outcome remains open.

```text
CAPTURED LEGAL RESOLUTION
!= WHOLE PRODUCT BLOCKED

UNKNOWN
-> holds the dependent release/effect decision
-> does not erase independent Product work
```

<!-- [VXG RealForever][VEXLIFE-PROD][LEGAL-COMPLIANCE-RESOLUTION][CAPTURE-20261202] -->
