## [agile-principles] Agile principles and project constraints

A team building a booking service may discover after its first release that customers need to change bookings more often than they create them. Delivering a small working increment lets customers reveal that priority while there is time to act. Short feedback cycles interleave specification, implementation and testing. The Manifesto gives priority to collaboration, working software, direct communication and adapting plans as the team learns. Regular reflection, technical quality, simple designs and a sustainable pace make repeated delivery possible.

Time, cost and scope constrain each other. In a [[timebox|timebox]] with fixed capacity, the customer can defer a less valuable feature to preserve quality and the delivery date. A plan-driven approach instead identifies stage outputs in advance. Most real projects combine both. A distributed team building a regulated system may need an interface specification and traceable decisions before implementation, then refine individual features with users. Customer availability, team experience and the documentation future maintainers will inherit all affect that choice.

## [xp] Extreme Programming from story to release

In Extreme Programming (XP), the customer describes a useful outcome as a story. Developers estimate the work and the customer chooses stories for a small release according to value and available capacity. The team splits each story into tasks, implements and integrates small changes, releases working software and evaluates feedback. In the lecture’s prescribing example, selecting a medicine and checking entered values become separate tasks within one user workflow.

Test-first development turns one expected behavior into an executable check before implementation. After making the test pass, the team can [[refactor|refactor]] and rerun the full suite to detect regressions. Customer acceptance tests capture meaningful outcomes, including boundary cases. An automated test can consistently check an incorrect expectation, so an expert must review the expected result even when an AI assistant drafts the test. Interface behavior and exceptional conditions can require additional checks.

Pair programming gives each change a second reader and rotating pairs spread knowledge of the code. Collective ownership lets another pair simplify duplicated logic when the tests protect its behavior. Frequent integration reveals incompatible changes early. Industrial XP extends these engineering practices with organizational readiness assessment, project justification and feedback on business value.

## [scrum] Scrum decisions during a Sprint

Scrum applies empirical process control through transparency, inspection and adaptation. The Product Owner orders the Product Backlog to pursue a Product Goal. During Sprint Planning the team establishes a Sprint Goal. Developers select work and plan how to deliver it in the Sprint Backlog. The Scrum Master helps the team apply Scrum, improve its effectiveness and remove impediments. Focus, openness, respect, commitment and courage support honest inspection of progress.

During a fixed-length Sprint, Developers use the fifteen-minute Daily Scrum to inspect progress toward the Sprint Goal and adapt their plan. A board can make blocked or unfinished work visible. A usable Increment must meet the shared [[done|Definition of Done]]. For example, a team can require review, integration and passing tests for all changes, including generated code. At the Sprint Review stakeholders and the team inspect the outcome and discuss what to do next. At the Retrospective the team inspects how it worked and chooses an improvement for the next Sprint. A change to the product and a change to the team’s working agreement therefore arise from different conversations.

## [scale-flow] Scaling teams and managing flow

Scaling up means coordinating multiple teams building one large system. Subsystems may be developed at different sites, depend on existing systems and face separate procurement or regulatory constraints. Agree on shared interfaces and architecture, document cross-team decisions and integrate frequently. A Scrum of Scrums can bring dependencies and integration problems to the teams that must resolve them. Scaling out means introducing agile practices across an organization, where management incentives, quality procedures, training and existing expectations affect adoption.

Crystal adapts its practices to project size and criticality. DSDM fixes time and resources while allowing functionality to vary. Kanban starts with the current workflow, makes policies explicit and limits [[wip|work in progress]]. If testing has reached its limit, finishing or unblocking tests frees capacity for the next item. Starting more development simply enlarges the queue. ALM tools can connect tasks, builds and integration outcomes, shortening the delay before the team sees a problem.

## [assessment] Assess the process and its results

Start with the outcome the process is supposed to achieve. A measure assigns a value to an observed property, such as elapsed time from a work item entering testing until acceptance. Measurement is the operation used to obtain the value. An indicator interprets one or more measures for a decision. Increasing waiting time accompanied by a growing test queue suggests investigating test capacity or the size of incoming changes.

The lecture groups standards covering lifecycle processes, quality management, assessment, auditing, risk and privacy. AI-enabled systems add work on data and model lifecycles. Capability and maturity models such as CMMI and SPICE structure reviews of process strengths and gaps. Product quality attributes, including safety and interaction capability, describe the system being delivered. Process mining can discover actual workflows from event records, compare them with intended practice and suggest changes. Statistical process control helps identify unusual variation. After an improvement, repeat the measurement under comparable conditions and inspect the effect on product quality as well as delivery speed.
