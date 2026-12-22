## [origin] Origin, site and cookies

Two HTTPS services on separate subdomains of example.com are different origins because their hosts differ. They can still belong to the same site, a grouping based on scheme and registrable domain. The [[origin|same-origin policy]] restricts a page’s ability to read another origin’s data. A browser can still send some cross-origin requests, which matters when a cookie accompanies a request automatically.

The Secure attribute restricts cookie transmission to secure connections. HttpOnly keeps the value out of ordinary script access. SameSite constrains the circumstances in which the browser attaches the cookie across sites. A host-only cookie limits its host scope. Each attribute answers a different question about exposure.

## [render] Render a review as text

A product review can arrive from a request, a database or browser-side state. In each case, review where it becomes visible. For plain text, use the template engine’s escaped text output or the DOM textContent property. A URL needs its own scheme and destination checks. If editorial markup is required, constrain it with a maintained HTML sanitizer. Encoding is specific to the output context.

A [[csp|Content Security Policy]] gives the browser additional instructions about executable content. A strict policy can authorize intended scripts using a fresh per-response nonce, and report-only deployment helps discover compatibility issues. Trusted Types can require approved transformations at selected DOM sinks in supporting browsers. Keep safe rendering as the first layer. Generated summaries and Markdown converted to HTML need the same review as human input.

## [intent] Confirm intent for state changes

A browser that already has a session may attach that credential to a request. Its presence identifies the session, but a sensitive state change also needs evidence that the request came through the intended application flow. Preserve the framework’s CSRF protection for cookie-based forms. It can issue a token and verify it on state-changing requests. Keep GET operations read-only and add appropriate SameSite and origin checks.

Clickjacking concerns how a genuine interface is presented to a person. A framing policy such as CSP frame-ancestors restricts which sites may embed the application. This addresses a visual interaction risk. CSRF tokens protect the request flow, and permission checks still decide whether a specific action is allowed.

## [sharing] Approve cross-origin reading deliberately

CORS lets a server tell a browser which other origins may read selected responses. For some requests the browser first sends a preflight asking about the intended method and headers. A credentialed interface should explicitly approve the origins that need access. A successful CORS decision still leaves authentication and resource authorization to the API.

A file download needs a separate server-side decision. Prefer an application-owned file identifier mapped to an allowed resource and verify access before delivery. Browser response policies do not establish which server files are safe to return. In review, identify which component enforces each guarantee and record the expected result of a legitimate permitted and denied operation.
