## [evolution] Why software keeps changing

A team building a web service may be spread across time zones while its market, devices and tools change underneath it. To decide what to manage, first ask what counts as a satisfactory solution. In Lehman’s classification an S-program implements a precise specification. A sorting routine can be checked against the requirement that its output is an ordered permutation of its input. Once it is correct, a later change might improve speed or memory use while preserving the same result.

A P-program tackles a problem for which the best answer is impractical to compute or the model approximates reality. A chess engine can enforce every rule and still choose a weak move. We evaluate the quality of its strategy, and better search or evaluation improves the program. An [[e-system|E-program]] participates in the world it models. An inventory tool helps a company expand into more warehouses. That expansion creates a requirement to track transfers between sites. Even an implementation that met its original specification now needs work.

Lehman’s eight laws describe observed patterns in the evolution of E-type software. Continuing change and continuing growth explain why adaptation and new capabilities sustain usefulness. Increasing complexity and declining quality explain why teams must simplify and maintain existing behavior as the environment changes. Self-regulation describes recognizable statistical patterns in the evolution process. Conservation of organizational stability describes a relatively stable effective work rate over time. Conservation of familiarity limits how much change users and maintainers can absorb in one increment. The feedback-system law connects these effects through decisions by developers, users and managers at several levels.

## [process] The cost of skipping a process

With [[code-and-fix|code-and-fix]], a team starts building immediately and patches each problem as it appears. That can be enough for a disposable prototype. For a long-lived system the first demo gives little evidence about remaining work, architectural risks, support obligations or the reliability of a release date. Repeatedly asking an AI assistant to patch an unspecified design has the same weakness.

The diagrams on pages 16–19 divide effort into productive work, process work and thrashing. Thrashing includes redoing incompatible changes or repeatedly resolving decisions nobody recorded. If a team leaves integration and responsibilities unclear, coordination and rework can consume more effort near delivery. Agreeing early on scope, ownership and a testable handoff costs time up front, but leaves more capacity for productive work later. These diagrams illustrate a mechanism rather than measured percentages.

## [lifecycle] ALM, SDLC and DevOps in one release

[[alm|Application lifecycle management]] connects the reason to invest in an application with decisions about requirements, architecture, testing, releases, maintenance and retirement. Its stakeholders include business analysts, project managers, developers, testers and support staff. A service-desk report can prompt a new requirement, a funded change and a release whose effect is checked with users. Keeping those links makes the application manageable over successive projects.

The [[sdlc|software development life cycle]] organizes the engineering work of a change. In the lecture’s comparison this runs from planning and analysis through design, construction, testing and deployment. The term has also been used for maintaining systems and configuring purchased software. State which scope you mean. [[devops|DevOps]] connects developers and operators through shared responsibilities, feedback and automation. A build passing in a test environment marks an engineering milestone. Users realize its value when a working change reaches production and solves their problem.

For a warehouse transfer feature, ALM decides why the investment matters and who supports it after launch. The SDLC specifies how transfers are recorded and tests stock balances. DevOps practices integrate changes, release them reliably and feed production observations back to the team. These perspectives overlap throughout the work.

## [value] Processes, business rules and project success

A process orders activities toward an outcome. A [[business-rule|business rule]] constrains or directs those activities. Information supplies the facts needed to apply the rule. For example, purchasing staff receive an order, check it and approve it. A rule requires a second approval above a spending limit. The order amount and approvers’ roles are the information needed at the decision point. An implementation that delivers these facts too late still frustrates the business.

The usual project tests are meeting the schedule, staying within budget and reaching the goals. Time, cost and quality place competing demands on a team. Hitting a deadline and delivering every original feature can still leave users doing the same manual work. Define a business outcome, such as reducing incorrect transfers, estimate time and cost, and check the outcome after delivery. User feedback can justify revising scope as understanding improves.

## [management] Choosing practices and lifecycle boundaries

A shared scope and recorded decisions help distributed teams coordinate. A prototype lets stakeholders test an idea before the team commits to its design. Modular interfaces contain the effect of changes. Coding standards aid review, and automated checks make repeated verification affordable. Scrum, RUP and XP organize work differently, but each depends on practices people can carry out in their daily tools. For example, a required review becomes actionable when the work item and proposed change lead reviewers to the same acceptance criteria.

Choose the lifecycle by the object being managed. A product development life cycle (PDLC) includes marketing and support as well as building a product customers will buy. Systems development life cycle management spans hardware, software and operations across an IT system. A software testing life cycle (STLC) concentrates on planning tests, designing cases, executing them and analyzing results. ALM connects application decisions across governance, development and maintenance.

## [ai-evidence] Evaluating AI across the lifecycle

Interpret a productivity claim by identifying its unit of analysis. In the experiment cited in the lecture, participants with an AI assistant finished a specific JavaScript HTTP-server task 55.8% faster. The 2024 DORA research instead examined delivery performance across teams and reported an association between greater AI adoption and lower delivery stability and throughput. A controlled task and a survey answer different questions. Neither figure predicts how a particular team will perform.

The lecture also discusses insecure outputs in selected security-sensitive coding tasks and repository trends in copying, refactoring and early rework. A percentage from those selected tasks cannot be treated as the vulnerability rate of all generated code. A benchmark with a fixed specification resembles an S-program. A deployed service usually faces evolving requirements, and a model can experience [[drift|data or concept drift]] after launch.

Apply the evidence at three levels. ALM governance sets permitted uses, privacy and intellectual-property boundaries, and names the person responsible for release decisions. Engineering keeps changes small, tests them against requirements and checks model performance as inputs change. DevOps places tests, security analysis and human review before release and tracks production outcomes afterward. Compare delivery stability, maintainability and user outcomes alongside time saved on implementation.
