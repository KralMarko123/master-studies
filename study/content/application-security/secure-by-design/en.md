## [domain] Model what a quantity means

A shop multiplies a book price by the quantity. An ordinary integer permits a negative value, which could turn an order into a credit. Specify the permitted range when constructing a [[primitive|domain primitive]] called Quantity. Every accepted Quantity then represents a meaningful amount under this shop’s rules. The example illustrates integrity. Confidentiality, availability and traceability may matter differently for other assets.

A value object is identified by its value. An entity such as Order keeps its identity as its state changes. An aggregate groups objects behind a root responsible for shared rules. A bounded context sets the scope of their meaning: a customer in checkout may be a buyer, while a customer in billing may be a payer. Map those meanings explicitly at their boundary.

## [validation] Reject invalid values before expensive work

For a submitted product order, check the sender where required, then size, permitted characters, syntax and finally business meaning. A bounded text field is cheaper to check than a database lookup. Evaluate dependencies in order: parse the product identifier before checking that the product exists. Bound parser work and input size to preserve service availability.

An immutable value retains its validated state. Construct it through one controlled path and keep mutable internals private. The lecture’s read-once password object limits repeated access to a secret and avoids exposing it in ordinary string representations or serialization. Apply a separate protection for each place a sensitive value might otherwise escape.

## [state] Represent legal order transitions

An order should have an owner from the moment it exists. Require its essential fields together and expose operations such as pay and ship. A [[rule|state invariant]] might say that a shipment must have a recorded payment. Test the allowed transition from paid to shipped and the refused transition from new to shipped. For bounded values, include the limits and the values immediately outside them.

Distinguish a routine business rejection from a technical outage. A customer can act on an unavailable product, while a support team can use a correlation ID for an internal failure. Keep sensitive inputs out of errors. Timeouts, circuit breakers and separate resource pools help the rest of the application continue when a dependency fails.

## [boundaries] Change existing systems at their boundaries

Start with a legacy method whose arguments look alike. Giving a shipping address and a billing address explicit roles reduces accidental swaps. In a service architecture, validate data again when meaning changes, carry the caller’s identity, and make domain operations explicit. Correlation IDs connect diagnostics across services while access to audit records stays restricted.

A generated class with public setters may allow a caller to erase the owner or skip payment. Review the operations it exposes and test each permitted and forbidden transition. Model-produced data enters through the same validation path as a form. Keep the design under review as business rules evolve.
