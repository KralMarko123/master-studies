## [policy] Choose an access policy

A student and a teacher may both be signed in. Their identities alone do not decide who may change a grade. Write the policy as a decision about a subject, action and resource. An access-control list records who may do what to one object. Role-based access control assigns actions to roles, such as allowing teachers to grade. Attribute-based rules can also consider a department or the time. Relationship-based rules can recognize that a particular teacher teaches the class associated with a grade.

Choose the simplest model that expresses the real rule. Adding a distinct role for every folder or student quickly becomes difficult to audit. Start with denial when no rule grants access, grant the smallest necessary permission, and require [[mediation|complete mediation]] for every operation. A hidden interface control can guide users, while the corresponding decision belongs on the server.

## [enforcement] Enforce permissions close to the data

Separate three questions. May the caller use this function? May they use it on this particular object? Which properties may they read or change? A role can admit a teacher to the grading function while a relationship limits them to their own classes. A request model listing editable properties keeps fields such as approval status under server control. Responses should also expose only the fields the reader may see.

In Spring Security, request rules control entry to routes. Method security can guard a shared service operation reached by more than one route. Scope a repository query to the verified owner or tenant so the result already respects the data boundary. Test the policy with a permission matrix covering the rightful owner, a peer, a different tenant and an administrator. A denied write must leave the stored record unchanged.

## [delegation] Delegated access and identity

OAuth lets a client request delegated rights from an authorization server. With the authorization-code flow and [[pkce|PKCE]], the client starts the flow with a challenge and later presents the corresponding verifier when exchanging its short-lived code. OpenID Connect adds identity information for the client. The ID token describes the sign-in. The access token is intended for a resource server, and the refresh token goes to the authorization server to obtain fresh access.

For a JWT access token, the API checks the trusted signature, expected issuer and audience, time limits, and required scope. Scope bounds the delegation, while the API still decides access to the specific record. In a browser application, a Backend for Frontend can hold tokens server-side and expose a hardened session cookie to the browser. This also calls for protection against cross-site request forgery. Keycloak is the authorization-server example in the lecture.

## [api-boundaries] Bound the work an API may perform

A legitimate caller can still request an expensive operation. Bound page sizes and request rates, validate types and sizes in input and third-party responses, and inventory endpoints so old versions can be retired. If a server fetches an external resource, limit it to approved destinations, validate redirect destinations and restrict outbound network access. These controls limit what the server can do on a caller’s behalf.

Treat an AI assistant that calls an API as a delegated client. Give it short-lived credentials for a specific audience and a narrow purpose. Apply ordinary ownership checks downstream and require human approval for high-impact actions. A generated endpoint deserves the same policy review as handwritten code. Check what its service and repository actually authorize before accepting it.
