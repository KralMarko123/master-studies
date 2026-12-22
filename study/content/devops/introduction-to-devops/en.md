## [flow] From handoffs to shared ownership

A development team measures features delivered while operations measures service stability. A quarterly handoff concentrates many changes in a single release and delays learning which change caused a problem. DevOps brings these responsibilities together over the life of the service. CALMS names culture, automation, lean thinking, measurement and sharing. The Three Ways describe moving work toward users, returning feedback quickly, and learning through repeated experiments.

Agile shortens the development feedback cycle. DevOps extends it through deployment and operation, while ITIL supplies practices for managing services and incidents. The lecture's lifecycle runs through planning, coding, building, testing, releasing, deployment, operation and monitoring. Production observations inform the next backlog.

## [pipeline] Trace one change through delivery

Commit a small change to version control and integrate it frequently. CI builds it and runs fast unit checks first, followed by integration tests and fewer end-to-end tests. A feature flag can keep unfinished behavior hidden while its code is integrated. Promote the tested artifact through environments. Continuous delivery keeps it releasable with a human production decision. Continuous deployment automates that final decision for passing changes. Versioned infrastructure definitions and replacing instances from known images make the release reproducible.

For example, a checkout change is built once into an image tagged with its commit. The pipeline tests that image, deploys it to a test environment and promotes it to production under the team's release policy. If the release fails, the team can redeploy the previous known image. Version the pipeline and infrastructure definitions so the release can be reproduced.

## [reliability] Read speed together with reliability

Cloud services divide operational responsibility differently across infrastructure, platforms and managed software. Microservices allow independent releases but increase the number of interactions to observe. Metrics show trends, logs describe events and traces follow a request across services. Define a user-facing reliability target and its [[budget|error budget]]. When failures consume the budget, prioritize restoring reliability. In the lecture’s four-metric DORA model, pair deployment frequency and lead time with change failure rate and recovery time.

An availability SLO of 99.9% over 30 days allows approximately 43 minutes of downtime when measured continuously by time. If the service consumes most of that allowance early, the team may prioritize reliability work. A monolith can be simpler to deploy and diagnose, while independently deployable services need explicit communication, monitoring and failure handling.

## [improve] Choose the next improvement

Map elapsed time from request to production, including queues. Saving minutes of build time has little effect if a review waits days. Try smaller batches or a faster review loop and measure the result. A platform team can offer a supported deployment path while product teams retain responsibility for their services. Move security checks earlier, review costs by owner and learn from incidents through a blameless review with specific follow-up actions.
