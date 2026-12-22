## [roles] Translate a client request

A drawing editor expects each Shape to answer a bounding-box request. A reusable text component can report its position and extent through different operations. A TextShape adapter implements the expected Shape interface, asks the text component for its measurements and converts them into the required bounds. The editor can now draw text through the same contract as other shapes. The existing component is the [[adaptee|adaptee]], and the contract required by the editor is the target.

## [variation] Choose inheritance or delegation

A class adapter inherits the adapted implementation and can override parts of it, binding the adapter to that class. An object adapter holds a reference and can wrap different instances, including compatible subclasses. Either design must translate semantics as well as operation names. If coordinates use different origins, simply renaming a method gives the wrong answer.

A pluggable tree viewer can ask only for a node label and its children. Subclass hooks, a delegate object or supplied functions can map those two requests onto a new data model. Keeping the target narrow limits the code needed for each integration.

## [boundary] Recognize an adapter at a boundary

The printer example maps the client’s print operation to a legacy printer call. A two-way adapter supports clients on both sides, requiring a meaningful mapping in each direction. In ports-and-adapters architecture a port names a capability the application needs and an adapter connects it to an external service. Adapter addresses incompatible contracts. Facade groups subsystem operations for convenience, while Decorator keeps the component contract and adds work.
