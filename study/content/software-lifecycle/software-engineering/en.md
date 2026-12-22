## [profession] From writing a program to delivering a system

A spreadsheet built for its author and an admissions system used by an entire university are both software. The admissions system must also make sense to people who did not build it. Someone must configure it, protect student records, support its users and change it when admissions rules change. The professional product includes executable programs, configuration, requirements, design models and user documentation.

The lecture places software engineering in the transition from an industrial economy to one that depends on information and knowledge. A failure in shared infrastructure can affect institutions far beyond its developers. The software crisis that prompted the 1968 conference concerned teams’ difficulty delivering large systems reliably. Historical studies of overruns and defects illustrate why budgets, schedules and verification matter. Their figures describe particular studies rather than a forecast for every project.

Computer science investigates principles and computation. Software engineering applies a systematic, disciplined approach to building, operating and maintaining a usable product under budget, schedule and quality constraints. Systems engineering also considers hardware, people and the broader organization. Languages and frameworks change; reasoning about requirements, interfaces, evidence and trade-offs remains applicable.

## [quality] Recognize quality and explain software aging

Meeting a feature list is only part of acceptance. [[maintainability|Maintainability]] asks how readily the system can change. Dependability and security concern whether users can trust its operation and data handling. Efficiency concerns response time and resource use. Acceptability includes ease of use, understandability and compatibility with the users’ environment. A fast registration form that loses submissions fails an important quality requirement.

Software creates, transforms, stores and transmits information. Its design can be expensive, while making another copy generally costs little. A hardware component can physically wear out. An unchanged program does not wear in that way, although a defect may surface only when a particular input arrives. Following a change, new interactions can introduce faults and temporarily increase the failure rate.

Software can nevertheless age in two ways. If it stays still while platforms and user expectations move, it becomes less useful. If repeated patches erode its structure, understanding and testing a new change become harder. Growth can also increase resource needs. Both mechanisms explain why long-lived products require maintenance even when their original features worked.

## [process] Choose a lifecycle and identify its deliverables

A [[process|software process]] organizes specification, development, validation and evolution. Specification records what is required and which constraints apply. Development produces the design and implementation. Validation checks the system against users’ needs. Evolution changes the delivered system as those needs change. The lecture’s phase diagram names requirements, architecture, development, quality assurance and maintenance.

Picture a course registration service. A requirement might say that a student may enrol only when a seat is available. The requirements document records that rule and its exceptions. The design specifies where the capacity check belongs and how concurrent requests are coordinated. Code implements the design; acceptance tests and their results provide evidence that the rule holds. If policy later allows a waiting list, the rule, design and evidence must evolve together.

A process model simplifies the work from a viewpoint. A workflow shows sequence, a data-flow view follows information, and a role view identifies responsibility. A plan-driven waterfall emphasizes agreed stages and deliverables. Iterative development revisits work in increments so feedback can revise assumptions early; agile approaches emphasize frequent working increments and collaboration. Component-based development starts by assessing reusable components, then adapts requirements or design to their capabilities. Stable contractual interfaces and uncertain user needs can justify different balances of planning and feedback within one project.

## [methods] Distinguish a method, a tool and a responsibility

A method specifies how to describe a system, which notations to use, what rules the descriptions must satisfy and how the team should proceed. [[case|CASE]] tools support those activities. Upper-CASE can help maintain requirements or check design models. Lower-CASE can help programmers debug, run tests and track outcomes. A diagram editor aids a method; it does not determine whether a design solves the customer’s problem.

An AI assistant can draft acceptance criteria or propose a unit test at an engineer’s request. A software agent can carry out several steps, use tools and revise its work after a failed test. Generated output still needs independent inspection against requirements. The engineer remains accountable for the specification, verification and release decision.

## [economics] Budget for change and choose a business model

Engineering teams face heterogeneity, pressure to deliver and the need to earn trust. A service may have to integrate legacy clients and new devices while meeting a release date. More interfaces increase the range of behavior that must be tested. Reliability requirements affect how much evidence is needed before release.

The lecture illustrates development and testing costs with a rough 60/40 split. Actual allocation depends on the process and system. In a long-lived custom system, evolution can cost more than initial development. A late correction may require migrating existing data, changing interfaces and retesting customers’ installations. This is the mechanism behind the lecture’s rising cost-of-change diagram.

Distinguish cost to the producer from price to the buyer. Revenue can come from an initial license, maintenance, training, integration, subscriptions, usage charges, advertising or support services. Open-source licensing gives rights under stated terms and can coexist with paid support. A cloud supplier can sell an application (SaaS), a development platform (PaaS) or infrastructure (IaaS). Each offers the customer a different level of responsibility for operating the stack.

## [requirements] Find the owner of a requirement

For a bespoke system, a known client commissions the work. Interviews uncover local processes, contracts define scope, change requests handle departures and user acceptance testing checks agreed outcomes. For a market product, the supplier owns the specification. A product owner weighs evidence from research, beta users and adoption metrics; demand for a proposed feature is initially a hypothesis. The first team risks misunderstanding a particular client. The second can build a technically excellent feature for which there is little demand.

One purchaser may represent many conflicting interests. In a hospital, doctors want quick access, administrators need billing records, and security staff want sessions to expire. Document each viewpoint, negotiate the trade-off and name who can decide. Regulation can impose requirements even though the regulator does not buy the system. [[traceability|Traceability]] connects a requirement to its design, implementation and verification evidence, allowing reviewers to follow the impact of a change.

## [systems] Adapt the process to the application

A standalone editor runs locally. An online shop handles interactive transactions. An embedded controller operates hardware under timing constraints. Payroll can process records in batches. Entertainment emphasizes user experience; a simulation models interacting entities. A sensor network collects data, while a system of systems coordinates independently evolving systems. A product containing a learned model raises issues such as data quality and variable outputs. Using an AI assistant to develop an ordinary product is a separate engineering choice.

Across these cases, teams still manage requirements, choose a process, assess dependability and performance, and reuse suitable components. Web systems often compose existing services and deliver increments as usage reveals new needs. The browser constrains the interface, and remote services introduce distributed failure modes. Cloud delivery changes deployment and payment, while the need to validate the whole system persists.

## [ethics] Reason about competing professional duties

Confidentiality, competence, intellectual property and responsible computer use shape everyday decisions. The joint ACM/IEEE software engineering code organizes responsibilities around the public, client and employer, product, judgment, management, profession, colleagues and self. Public interest matters when duties conflict. Managers have responsibility for the conditions under which engineers can produce and report reliable work.

Suppose a team is asked to release a safety-critical system before a required test has passed. Identify the people exposed to harm, document the missing evidence and communicate it to the responsible decision-makers. An honest account of the uncertainty allows them to make an informed decision. Respecting confidentiality also means disclosing sensitive details only through appropriate channels.

## [failures] Read an accident as an engineering lesson

The Therac-25 case illustrates the danger of relying on software after removing an independent physical safeguard. The Panama radiotherapy example shows how accepted input and a plausible printout can conceal an incorrect interpretation. Both point to the importance of testing realistic workflows and checking safety assumptions across the entire system.

The Mars Climate Orbiter teams interpreted interface data in different units. A shared numeric type did not guarantee shared meaning. The Ariane 5 case illustrates how an inherited numeric conversion can fail when a new operating environment exceeds its range. In the Patriot case, long continuous operation exposed an assumption about time and the urgency of reporting operating limits clearly. Different failures call for different tests: unit consistency across interfaces, boundary conditions, and behavior over the actual operating duration.

When revising, connect each case to a requirement, a missed verification opportunity and a professional responsibility. For further reading, the lecture points to introductory chapters by Sommerville and by Pressman and Maxim. Page references in this lesson use the PDF viewer’s page count.
