## [components] Identify what the application ships

An application includes dependencies selected by its developers and transitive dependencies selected by other packages. Its build also depends on registries, tools, plugins and the identity of its publishers. An honest component with a known defect, a deliberately harmful package, a compromised build and a compromised maintainer each call for a different kind of evidence. For example, checking a component inventory for an affected version helps with a published advisory. That check alone cannot establish that every new package deserves trust.

Confirm the publisher and registry, review changes to the dependency graph and record immutable versions or digests. Pinning makes review repeatable, so it should be paired with a deliberate update process. An [[sbom|SBOM]] records the components shipped in a particular release. Software composition analysis matches those components against known issues. [[provenance|Build provenance]] connects an output to its source revision and build process. A signature identifies an authorized signer when verified against a trusted identity. Reproducing a build provides a further comparison between its inputs and output.

## [release] Protect the release path

A secret belongs in a managed secret store with a named owner and a rotation procedure. After a credential is exposed, revoke or rotate it and check where it was used. Removing the visible copy cannot invalidate copies already taken. Separate configuration by environment. Production should expose only necessary management functions, keep detailed errors internal, use a minimal container image and run under a restricted account.

The delivery pipeline can publish trusted artifacts, so give each job only the permissions and credentials it needs. Separate review of untrusted contributions from jobs that can release artifacts. Verify the identity and immutable revision of external actions, images and updates. At application boundaries, parse untrusted data into explicit types and check allowed values before use.

## [observability] Detect problems and fail safely

Record sign-ins and denials, privilege changes and important configuration changes in structured events. A [[correlation|correlation ID]] lets responders connect events from different services for one request. Record the action, result and necessary context while excluding passwords, tokens and excessive personal data. Restrict access and retention, then connect meaningful event patterns to an alert with a named responder. An alert that nobody receives is an incomplete control.

If a permission service is unavailable, fail closed for the protected operation. Bound memory use, retries and waiting time so one failure does not exhaust the rest of the service. Present a consistent problem response to the client with a reference for support. Keep internal exceptions in protected diagnostics.

## [pipeline] Choose checks a team can act on

Match the check to its input. Static analysis examines source code. Composition analysis examines dependencies. Secret scanning identifies exposed credentials. Container and infrastructure checks examine package images and deployment configuration. Runtime checks assess the behavior of a deployed test build. Each finding needs an owner, supporting evidence, impact, a proposed fix and a deadline or a justified exception with an expiry date.

Block release for a confirmed, high-impact issue that the team can act on. Keep lower-confidence signals available for triage. Track false positives and time to resolution. Assistants may summarize reports or suggest fixes, but package names, maintainers and proposed changes still need verification. Include third-party models and datasets in the inventory. Give automated review services narrow permissions and keep publication under accountable control.
