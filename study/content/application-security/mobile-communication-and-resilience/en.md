## [transport] Establish trust in the server

TLS encrypts communication and gives the client a way to authenticate the server. For HTTPS, the client must validate the certificate chain and check that the certificate covers the requested hostname. Prefer platform networking libraries with ordinary validation. Keep trust decisions in Android Network Security Configuration or iOS App Transport Security settings, review domain-specific exceptions, and separate development settings from the signed release. A failed validation should cancel the connection.

[[pinning|Public-key pinning]] adds a constraint on the acceptable certificate keys for a service. It can make sense for a specific high-assurance threat. It also creates an availability dependency: an old installed app still needs to recognize the key after server rotation. Before adopting pinning, consider ownership of the endpoint, a backup pin, rollout order, recovery and tests with previously released clients. Ordinary certificate and hostname validation remain necessary.

## [entry-points] Separate navigation from authorization

A WebView combines web content with the privileges deliberately exposed by the app. Restrict navigation to the intended origins, expose only necessary native capabilities and use the external browser for unrelated sites. A [[verified-link|verified app link]] associates a web domain with an application approved by its owner. The association guides routing. The app still validates incoming parameters and the backend authorizes any sensitive action.

For delegated sign-in, use the system browser and the authorization-code flow with PKCE. The browser handles the sign-in, and the verifier binds the code exchange to the initiating client. Protect the refresh token in platform-backed storage and revoke it at logout where supported. For a consequential change, the backend can require fresh authentication or verify a signed challenge. The server checks the access token, audience, scope and rights to the specific record before it acts.

## [shipped-code] Account for SDKs, privacy and resilience

A third-party SDK runs with the app’s identity and can access data made available to its process. Keep an inventory of SDKs and their versions, justify each permission and review data actually transmitted. Store disclosures should describe collection by the app and its SDKs. Prefer narrowly scoped inputs such as a system photo picker when the feature needs one picture. Give users a way to understand and manage their data.

Code signing and store distribution help identify a publisher. Obfuscation can make an application harder to analyze. Device integrity and app attestation give the backend additional signals about a request. None of those controls establishes the user’s right to a resource. Place service credentials, pricing decisions and protected business rules on the server, and give the client only the access needed for its current task.

## [evidence] Write a finding that can be closed

MASVS states what should hold. MASWE describes categories of mobile weaknesses. MASTG provides verification guidance. Start a review with a concrete requirement, such as protecting data on the way to a named backend. Static review examines the release manifest, network settings and declared SDKs. Runtime evidence from the team’s own test build can confirm whether intended behavior matches configuration. Use synthetic accounts and remove sensitive data from evidence.

Record the build version, affected component, expected and observed behavior, control reference, likelihood and impact. Explain the fix and the condition that will demonstrate closure. For example, a release policy that allows unnecessary cleartext traffic should be narrowed and the corrected release checked for its intended trusted endpoints. Automated tools and AI can organize findings, but a reviewer must check their evidence. Treat assistant prompts and model inputs as data flows when verifying privacy and access controls.
