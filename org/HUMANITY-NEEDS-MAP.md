# VexOrg — humanity-scale needs, sustaining systems and recognized contribution

[VXG RealForever]

**Entry H, 2026-12-22 (Pacific).** First explicit highest-scope conceptual VexOrg chart. It grows from [intention and fulfillment](INTENTION-AND-FULFILLMENT.md) and [reciprocal support and continuity](RECIPROCAL-SUPPORT-AND-CONTINUITY.md). Victor's vision is not merely a chart of a company: it is the possibility of mapping humanity's needs and the contributions sustaining them. His language of "new earth laws" is a design aspiration for humane, sustainable arrangements, not a claim that any new law is enacted, universal governance has been chosen, or existing authority can be ignored. This is a conceptual map in source, not a deployed Org Lens, accepted ontology, economic model, actual infrastructure design, contribution ledger, or real-data collection. All illustrative relationships are synthetic. [Contribution trails and cause resolution](CONTRIBUTION-TRAILS-AND-CAUSE-RESOLUTION.md) deepens the contribution/provenance and recurring-need relationships with two further conceptual charts.

## Highest-scope chart — begin with needs

The chart uses Mermaid solely to make the current conceptual relationships perceptible and reviewable in the repository. Edges are labeled relationships, not mandatory sequential actions, fixed reporting relationships, political authority, causal proof, or a runnable schema. The earlier organization maps may become scoped views of this wider inquiry. The needs listed are initial candidate families, not a ranking of persons or a complete universal classification; independently held needs, local responsibilities and consent retain their distinct identities.

```mermaid
flowchart TB
    HUMAN["Humanity — many autonomous people<br/>and independently governed communities"]
    NEED["Human needs<br/>expressed or legitimately established"]
    HUMAN -->|people hold| NEED

    subgraph PRIORITY["Candidate root needs — not a fixed universal hierarchy"]
        ESS["Nourishment • water • shelter<br/>sanitation • health • safety"]
        PARTICIPATE["Rest • stability • autonomy<br/>participation • connection"]
        EXP["Understanding • recognition<br/>continuity • learning • experience"]
    end
    NEED -->|includes| ESS
    NEED -->|includes| PARTICIPATE
    NEED -->|includes| EXP

    INTENT["Intention<br/>desired condition and scoped commitment"]
    MOVEMENT["Transformation<br/>value processes and nested SIPOCs"]
    OUTCOME["Fulfillment<br/>observed, partial, unknown or unmet"]
    NEED -->|grounds| INTENT
    INTENT -->|defines intended condition| MOVEMENT
    MOVEMENT -->|delivers output for use| OUTCOME
    OUTCOME -->|evidence and optional next need| NEED

    subgraph DELIVERY["Example value scope — independently owned services"]
        HOUSE["Housing and shelter"]
        UTIL["Water • energy • sanitation<br/>other essential infrastructure"]
        FOOD["Nourishment and care"]
        CONT["Learning • continuity<br/>communication and experience"]
    end
    MOVEMENT -->|can manifest through| DELIVERY

    subgraph SUSTAIN["Sustaining processes — can have their own need loops"]
        MATERIAL["Materials • energy<br/>renewable/replacement inputs"]
        CAPACITY["Willing and capable participants<br/>time • tools • expertise"]
        ASSET["Infrastructure stewardship<br/>inspection • repair • replacement"]
        SUPPORT["Human support<br/>rest • shelter • care • learning"]
        EXCHANGE["Resource allocation / exchange<br/>possible monetary or nonmonetary arrangements"]
    end
    MATERIAL -->|supplies compatible inputs| ASSET
    CAPACITY -->|carries authorized work| ASSET
    SUPPORT -->|enables sustainable participation| CAPACITY
    EXCHANGE -->|coordinates resources where needed| MATERIAL
    EXCHANGE -->|may fund or otherwise support| SUPPORT
    ASSET -->|enables reliable services| DELIVERY
    MATERIAL -->|supplies service inputs| DELIVERY

    RECORD["Contribution & artifact lineage<br/>consented attribution • source • two witnesses"]
    MOVEMENT -->|produces scoped contribution evidence| RECORD
    ASSET -->|maintenance and restoration evidence| RECORD
    OUTCOME -->|links observed effects, when known| RECORD
    RECORD -->|supports recognition and continuity| EXP
    RECORD -->|preserves reusable foundation history| ASSET
    ORIGIN["Resource provenance / authority<br/>distinct from recognition"] -->|supports scoped stewardship evidence| EXCHANGE
    PREVENT["Cause investigation / prevention<br/>reduce avoidable recurring need"] -->|where cause established| MOVEMENT
    OUTCOME -->|remaining condition| PREVENT
```

A person may receive and contribute across different scopes. Communities, businesses, cooperatives, providers and public institutions may be independently organized participants rather than one global authority. Humanity as the widest **perception scope** does not make all people employees, all needs public, all institutions one organization, or one system owner of all relationships. Different communities can hold and decide within their own authority. Cross-boundary dependencies can be mapped through compatible interfaces, opt-in participation and appropriate data sharing, not global ownership or surveillance.

## Root needs and prioritization: distinguish needs from delivery mechanisms

The highest question is the need and intended condition rather than a specific funding mechanism or product. For example, safe and suitable shelter is a desired condition; a housing service, dwelling, rent arrangement, volunteer repair and financial allocation are different possible means/conditions. Clean water, usable energy and sanitation depend on actual access, available supply and functioning infrastructure; a utility bill (or a decision to pay it) is neither physical service nor proof a recipient can access it. A claim that service "should be subsidized" describes one policy/allocation possibility in existing economic language; the abstract question is what conditions and arrangements keep the necessary service available, sustainable and accessible. The system must not silently take anyone's earned resources or presume consent to a contribution.

Initial consideration dimensions for prioritizing support requests could include urgency, severity of unmet essential conditions, affected recipients and obligations, dependency breadth, current supply/availability, feasibility, resource and human capacity, foreseeable further burdens, alternatives and actual authority. They answer questions, not yield a universal score or ordinal classification of human worth. A lack of records is not a lesser need. Different needs may arise at the same time; actual allocation decisions remain with legitimate owners and affected participants under appropriate governance, not an automated AI graph. Basic access to essential support must not be made contingent on contribution history, personal reputation, or willingness/ability to carry additional work. The chart does not choose a universal entitlement, cost allocation, public subsidy, political system or funding policy.

## A replenishment and maintenance loop instead of an assumed payment loop

```mermaid
flowchart LR
    N["Need: reliable housing / utility access"] --> I["Intended service condition"]
    I --> S["Infrastructure / service in use"]
    S --> O["Observed access and service condition"]
    O -->|within service conditions| F["Fulfilled / ongoing availability"]
    O -->|wear, loss, capacity gap or unknown| C["Stewardship / consideration"]
    C -->|choose authorized response| M["Inspect • maintain • repair • replace"]
    R["Available energy, materials,<br/>tools, expertise and time"] -->|required inputs| M
    P["Replenish / source / allocate<br/>compatible resources"] -->|observed capacity| R
    M -->|verified condition| S
    M -->|performed work / evidence| L["Scoped contribution record"]
    F -->|observed outcome, not assumed impact| L
    L -->|provenance / acknowledgment / reuse| C
```

The goal can be to design long-lived, maintainable and where feasible regenerative infrastructure so ordinary service needs less recurring resource extraction and more reliable replenishment, inspection and restoration. This does not mean infrastructure creates energy/materials from nothing, every input can renew itself, maintenance is free, or a service never needs replacement, new construction, specialist expertise, external input or reserve capacity. Self-replenishing declarations require evidence of physical replenishment, consumption, losses and capacity; actual service reliability and safety require domain expertise and separate verification. A single outage can also create multiple competing needs. The chart displays existing/unknown availability, consumed vs renewed resources and authorized commitments; it should be possible to notice a constraint or halt an infeasible intention instead of drawing a perpetual loop that assumes its own inputs.

Money and the chosen exchange/allocation mechanism are separately mappable enabling relationships. Paying money can coordinate resources and honor commitments, but does not automatically produce physical supplies or capacity; nonmonetary arrangements also need resource sourcing, coordination, accountability, independent rights, expert competence, rest/compensation as agreed/required, and workable governance. "Time stops becoming a cost" can be explored as freedom from pricing every contribution or forcing labor to secure essential needs; time, effort, risk, opportunity and finite human capacity still matter. Voluntary work is one possible contribution under actual consent and sustainable conditions, not costless or a substitute for wages/obligations owed, essential access or professional stewardship. Recognition does not settle resource scarcity or entitle someone to another person's labor. The map may compare monetary, shared stewardship and voluntary contributions without implying any can sustain everything in every context. No economic feasibility, legal, engineering or policy result is asserted.

## The recognition ledger is an evidence/lineage relationship, not a currency or human score by default

A maintenance contribution can be small in size and large in meaning: the asset it helped sustain may support many later outcomes. Victor's proposed ledger preserves the person's contributions and how those contributions relate to a sustained need across their life, with documented, witnessed, shared and projected evidence as they choose. Reuse the continuity, stable identity and source provenance ideas already explored in [reciprocal support](RECIPROCAL-SUPPORT-AND-CONTINUITY.md). A candidate scoped record might link:
- A voluntary/authorized contribution occurrence, its contributing participant(s), and their chosen attribution. Distinguish individual, collective and automated contributions without inventing authorship.
- The process, infrastructure/asset or reusable foundation that was actually maintained/changed, purpose/need served, scope and date or applicable revision.
- Observed artifact/condition change and evidence/provenance; the user's added recognition-record condition is support by **two witnesses, AI included** (AI eligible to be one of the two when it can substantiate its observation). Witnesses are scoped to the specific claim and actual basis of observation, not generic certification of the entire work or person. Preserve disagreements, unknowns, and insufficient witness coverage.
- Later source-owned observations about whether the asset/service remained available or an outcome was realized. Record dependency/lineage separately from evidence of causal effect, magnitude or counterfactual avoided disruption; do not inflate attribution by multiplying through the graph.
- The recipient's/personal acknowledgment where actually expressed or witnessed, not an AI-generated conclusion of their feelings.
- Consent, permitted visibility, correction/dispute, retention and sharing boundaries. A person's private lifetime history is not an immutable global public log. Preserve useful non-sensitive product stewardship evidence independently; minimize personal information, do not promise deletion of copies already shared.

### Two-witness recognition relation — candidate condition

Victor explicitly added "supported by two witnesses AI included". Preserve two distinct, attributable witness relationships for the contribution assertion, and allow an AI to serve as one of those witnesses when it directly observes or can independently verify relevant source/evidence. A human reporting their own lived experience, another person who witnessed the contribution, a source-bound AI inspecting actual changes and test results, and a machine-generated receipt are different evidence sources; each can support only its actual claim. A generated receipt may substantiate a witness but is not automatically a second independent witness. AI summarizing the first person's statement, two AI instances repeating one unsupported inference, or two copies of a receipt do not provide independent corroboration. A shared primary artifact may be independently inspected, but note common source/dependency and distinguish independently observed events from reviews of the same artifact. Record witness identity/role, what was observed or checked, basis/source and version/as-of where appropriate, and limitations (including AI tool/source scope); preserve consent/privacy and correction of disputes. Two witness relationships are the candidate coverage condition for a supported recognition record, not automatic truth, global causal attribution, human satisfaction, moral worth or a gate to essential services. One witness, disagreement or unavailable second witness remains explicitly partial/unresolved rather than deleting an actual contribution or manufacturing confirmation. This is to be tested in the synthetic proof; no new schema, scoring or mandatory labor/telemetry.

Example (fictional): someone completes an agreed maintenance inspection and repair of a shared water service component. The record links the actual intervention and witnessed condition change, asset and service dependencies, with later verified service observations where available. An on-site human can attest to work actually witnessed; an AI with access to an authorized maintenance record and independently observed service-condition evidence can substantiate only the documentary/verification claim, not assert physical presence. A second direct human witness remains another possible arrangement. Future maintainers inherit the repair history and can see what was sustained. The contributor can see attributable work recognized without having to repeatedly prove their existence. "Supported this service for a period" is different from claiming sole causal credit for every consumer result or making up a count of people helped. A person can contribute in many ways; not all care is measurable or recorded, and declining public attribution must never be interpreted as lack of contribution. Acknowledgment and access to one's record are their own possible fulfillment conditions, not proof that a person feels seen. Recording should not become extra unbounded labor, and should reuse appropriate process/source evidence.

Recognition might support meaning, gratitude, knowledge continuity, discovery of experience and mutual aid. Whether any record is used in exchange, rewards or resource allocation is a distinct governance/feasibility question, not selected here. Do not create a transferable token, global karma score, compulsory profile, employment rank, social credit ledger, biometric/behavioral tracking, or access gate to essential needs. Recognition of maintenance or caring labor need not require monetizing each hour or reducing a person to measured productivity. Time and well-being are worth respecting even without a price.

## First synthetic growth proof and open law questions

These are proposed design aspirations, not enacted laws: trace a process to the human/legitimate need it serves; preserve the person beyond their role; reveal real supporting conditions and finite capacity; leave consent and local authority intact; preserve credit and reusable artifact history without surveillance or coercion; distinguish observed fulfillment, unresolved need and next optional intention.

Pressure-test the actual generics from the earlier two specimens:
1. A meal/restaurant and VexLife continuity process both express a need and a meaningful output; one resource and one maintenance process each sustain the capability.
2. Add a separate simulated housing/utility support scope and provider; use compatible supplier/recipient relationships and finite supply without duplicating ownership or assuming all inputs renew. Introduce a gap/loss and an honest supported alternative, partial response or hold. No actual engineering, funding, housing support or recovery action.
3. Record an authorized maintenance or restoration occurrence and appropriate contributor/asset evidence; exercise two distinct witnesses (one may be a source-bound AI) as well as partial witness coverage or disagreement. Link an actual **synthetic** downstream outcome, and keep an unknown or contested outcome/attribution explicit. Compare repeated use and product version reuse; no impact ranking or essential-access restriction by record.
4. Compare what Perceiving/identity, Process Family/Process Map, Workgraph, VexBoard projection and source evidence already provide with the missing relationships. Render a bounded chart for a local scope and a wider cross-scope map preserving identities. Recognize shared capacity without double-counting and allow privacy-scoped absence without disclosing personal data.
5. Only after the two specimens earn the distinctions, decide if we need a generic domain schema, a dedicated recognition record or portable projection. Categories and subdefinitions, prioritization laws, ownership, resource-exchange models, evidence/causation and access safeguards remain open. No new implementation, real-world data, policy or funding admission in this entry.

The highest point is now a *perception of human needs, intentional transformations, their observed fulfillment and sustaining relationships across independent scopes*. It extends company mapping without replacing the meaning and agency of its people. Fulfillment can close an intention, preserve reusable lineage, or bring an optional new need into view; no obligatory growth, exchange or labor loop.
