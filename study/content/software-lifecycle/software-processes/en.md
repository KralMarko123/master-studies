## [framework] Describe work so someone else can carry it out

A software process tells a team how to turn a need into running software and keep it useful. Specification establishes the services and constraints. Design and implementation give those services an executable structure. Validation checks the result against what users need. Evolution changes it as the world changes. A [[process-model|process model]] shows selected relationships among these activities. Different models can therefore describe the same project from different perspectives.

Describe a review of a proposed registration form. The analyst brings user requirements, the team checks a model with students, and the analyst records agreed changes. The requirement draft is a precondition, the review is an activity, and the revised specification is a work product. Assigning a reviewer and a decision owner makes the handoff clear. Communication, planning, modelling, construction and deployment are broad framework activities. Within one activity an action produces a substantial result, such as an architectural design. A task is a smaller unit of work with a checkable outcome.

Read the arrows on pages 10–12. A linear flow moves through the activities once. An iterative flow revisits selected activities, an evolutionary flow repeats the cycle to produce another version, and a parallel flow overlaps work that can proceed independently. For instance, prototype the registration form while another team verifies the existing records. Agree on the data contract before integrating those results.

## [models] Match the process to uncertainty and stakeholders

In a plan-driven project, progress is measured against an advance plan. Agile teams plan in smaller steps as knowledge improves. A large programme can use both: agree integration milestones across sites while giving each team room to refine its next increment. Waterfall separates requirements, design, implementation and unit tests, integration and system tests, and operation and maintenance. This creates clear handoffs for stable work. A late change can reopen several approved products.

A stakeholder may decide scope, use the product, support it, or lose an existing responsibility when it arrives. Map influence and interest separately. A sponsor with decision authority needs a different conversation from a frequent user who knows the everyday exceptions. For a replacement registration service, interview students and administrators as well as the people signing the contract. An early commitment based on only one perspective can make a well-executed plan deliver the wrong system.

Use the power–interest grid on page 23 to plan communication. Work closely with people who have both decision power and strong interest. Keep influential but less interested people satisfied, and keep interested people with little formal authority informed. Monitor the low-power, low-interest group as the project changes.

## [activities] Trace a requirement through design and acceptance

Requirements engineering begins with feasibility: can the proposed service be built within the available resources? Elicitation and analysis reveal competing needs. Specification makes the agreement precise, and requirements validation checks it with stakeholders. For registration, “a student can enrol” leaves open capacity limits and what happens when two students request the last seat. Resolving that uncertainty changes design and tests.

Architecture allocates responsibilities across components. Interface design defines their contracts, component design describes their internal behaviour, and database design determines how records and constraints are represented. Component tests can check the capacity calculation independently. A system test checks the complete reservation flow. [[acceptance|Acceptance testing]] uses realistic customer data and scenarios to check the service in context. A generated test can check a stated rule, but operational acceptance still needs evidence that the rule serves the users. The V model pairs earlier specifications and designs with later test levels. Its W variant adds early verification of intermediate work.

## [change] Use prototypes to learn before committing to a design

Change costs more than implementing the new behaviour. The team may also need to revisit requirements, interfaces and test evidence. Change avoidance anticipates misunderstandings while decisions are cheap. Change tolerance arranges the work so a revision affects a manageable part of the system.

Suppose students disagree about how a waiting list should appear. Agree on a question, build only the relevant interaction, observe users and record what the team learned. This [[prototype|prototype]] may omit error recovery, privacy controls and production-scale storage. Its success as an experiment does not establish production readiness. A throwaway prototype leaves the learning behind when the code is discarded. An evolutionary prototype is deliberately engineered to grow into the delivered system.

## [increments] Separate an increment from a release

Incremental development interleaves specification, development and validation. A team can build course search first and evaluate it with a customer representative before tackling registration. Incremental delivery goes further: students actually use the released search service. Each early delivery offers value and feedback. A replacement may need several increments before users can leave their old system.

Prioritise features, agree a stable target for the current increment, and revise later ones as evidence arrives. Shared facilities can be hard to identify when later requirements are uncertain. Repeated local changes can weaken the architecture, so allow time for refactoring. Decide how managers will see progress and whether a contract that requires a complete specification at the outset supports the proposed approach.

## [reuse-risk] Choose between integration and risk reduction

In reuse-oriented development the team investigates existing services, component packages or configurable commercial products. Candidate capabilities feed back into requirements. The team then designs around the chosen parts, integrates them, and validates the assembled system. A timetable component might meet the display requirement but use a different room identifier. Resolving that mismatch is part of the project even though nobody needs to build another timetable renderer.

The [[spiral|spiral model]] organises each cycle around its main uncertainty. Set objectives and constraints, compare alternatives and reduce important risks, develop and validate the chosen solution, then review the evidence and plan the next cycle. A feasibility prototype makes sense when integration is uncertain. A verified implementation may be appropriate once that uncertainty is resolved. The lecture connects this recurring assessment to AI systems, where teams identify context, measure behaviour, manage risk and maintain governance across iterations.

## [rup] Read the Rational Unified Process along two axes

The Rational Unified Process (RUP) describes time, disciplines and recommended practices separately. Inception establishes the business case. Elaboration clarifies the problem and architecture. Construction builds and tests the system. Transition puts it into use. An iteration inside elaboration may already produce executable software to answer an architectural question.

Business modelling, requirements, analysis and design, implementation, testing and deployment are disciplines whose intensity varies across those phases. Configuration and change management, project management, and the development environment support them. A role owns a task that produces a concrete artefact such as a risk list. To explain why RUP is iterative, follow one requirement: document it, model a component, test a small implementation, then revise the model and track the change as evidence arrives.
