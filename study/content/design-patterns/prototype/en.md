## [intent] Let the object make its copy

A drawing tool receives a Shape and needs a duplicate. Calling a constructor requires knowing the concrete class and every value needed to reproduce it. Private fields may be inaccessible. A [[prototype|prototype]] exposes a cloning operation, so the tool asks the existing shape to create another of its own kind. A concrete shape knows its type, state and construction rules.

This is useful when objects are selected at runtime, when their initial configuration is expensive, or when adding creator subclasses for every product would duplicate the class hierarchy. Cloning is worthwhile only if producing a valid copy actually costs less or removes a real dependency.

## [copy] Trace identity and state

The lecture’s circle starts red with radius ten. Its clone has the same field values and a distinct identity. Reassigning the clone’s color to blue leaves the original red. In the C++ records, virtual dispatch selects the concrete Clone operation, which passes the current object to its own copy constructor. That constructor determines what state reaches the new object.

A [[shallow-copy|shallow copy]] of a field holding a reference preserves that reference. If a shape has a mutable list of points, copying the list reference means that editing a point can affect both shapes. Decide which parts belong to the copy, which immutable data may be shared, and which fields need fresh initialization. Checking only the top-level identities misses shared nested state.

## [registry] Select a prototype by key

RecordFactory owns a registry of car, bike and person examples. The client supplies a record key, the registry locates a configured instance, and Clone creates a separate result. The client can release or modify that result while the stored example remains available for later requests. If the factory returned the stored instance directly, one client’s edits could silently change the defaults for all later clients.

An object pool solves another cost problem. It lends an already created instance, then accepts it back for reuse. A pool is attractive when initialization is expensive and relatively few objects are needed concurrently. Ask whether the caller needs a new independent copy of a chosen starting state or temporary exclusive use of a reusable resource.
