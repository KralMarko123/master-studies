## [request] Follow the request

A customer opens an order page. The browser sends an HTTP request containing a method, a path and headers. A session cookie can associate it with a prior login. The server decides whether this customer may see this order and sends a response. TLS protects data in transit and authenticates the server through its certificate. The application still decides who may read the order.

The browser separates origins by scheme, host and port. Cookie attributes, security headers and origin rules shape what a browser may send or display. These controls work alongside the server’s access checks. A mobile client that calls the same API needs the same server checks.

## [goals] Name the property at stake

An order history should be readable only by authorized people (confidentiality), preserve the approved prices (integrity), and remain accessible when needed (availability). Authenticity concerns whether the claimed identity is genuine. Privacy also asks whether collecting, retaining and sharing each field is justified.

Apply [[mediation|complete mediation]] to each order request. Start from a secure default such as denying access until ownership is established. If the ownership service fails, fail securely by withholding the order. Give the database account only the permissions it needs. Independent layers such as transport encryption, access checks and monitoring each cover a different failure.

## [model] Build a threat model of the shop

Draw the browser, shop service, database and payment provider. Label the data crossing each arrow. Mark a [[boundary|trust boundary]] wherever responsibility or assumptions change. An order total received from a customer crosses such a boundary. The shop can compute its own total from trusted prices before it records the order.

STRIDE prompts six questions about identity spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. For each relevant flow, name an asset, a plausible loss, its likelihood and impact, and a control. An audit trail helps resolve disputes about recorded orders. Pagination and deadlines protect availability. Turn the highest-priority controls into work items with an owner and a check, then revisit the diagram when the system changes.

## [review] From risk categories to review evidence

The OWASP web and mobile lists help a team notice broad risk categories. MASVS supplies mobile-specific control areas. A project still needs its own assets, boundaries and evidence. Agree on the systems, permissions and data covered by a review. Keep sensitive data out of the report and send findings through the agreed channel.

An AI assistant can suggest missing checks. A reviewer compares each suggestion with the real data flow and verifies the control. A new assistant feature also belongs on the diagram: documents entering its context may be untrusted, generated answers can contain private data, and any connected service needs limited permissions.
